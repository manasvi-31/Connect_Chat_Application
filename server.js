

require("dotenv").config();

const express = require("express");
const http = require("http");
const path = require("path");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { Server } = require("socket.io");

const User = require("./models/User");
const Conversation = require("./models/Conversation");
const Message = require("./models/Message");
const authRoutes = require("./routes/auth");
const chatRoutes = require("./routes/chat");
const authMiddleware = require("./middleware/auth");

const app = express();
app.set("trust proxy", 1);
const server = http.createServer(app);
const io = new Server(server);

app.set("io", io);

// Middleware
app.use(express.json({ limit: "8mb" }));
app.use(express.urlencoded({ extended: true, limit: "8mb" }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Health check for Render deployment
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Page routes
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "register.html"));
});

app.get("/", authMiddleware, (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);

// Parse cookie header for Socket.IO handshake
function parseCookies(cookieHeader = "") {
  const cookies = {};
  cookieHeader.split(";").forEach((part) => {
    const [key, ...val] = part.trim().split("=");
    if (key) {
      cookies[key] = decodeURIComponent(val.join("="));
    }
  });
  return cookies;
}

// Check whether userId is permitted to view a message
function canUserViewMessage(message, userId) {
  if (!message.visibleTo || message.visibleTo.length === 0) {
    return true;
  }
  return message.visibleTo.some(
    (id) => (id?._id?.toString() || id.toString()) === userId
  );
}

// Emit an event either to restricted recipients or the full conversation room
function emitToMessageAudience(conversationId, visibleTo, eventName, payload) {
  if (Array.isArray(visibleTo) && visibleTo.length > 0) {
    visibleTo.forEach((uid) => {
      const targetId = uid?._id?.toString() || uid.toString();
      io.to(`user:${targetId}`).emit(eventName, payload);
    });
  } else {
    io.to(`conversation:${conversationId}`).emit(eventName, payload);
  }
}

// Socket.IO authentication middleware
io.use((socket, next) => {
  try {
    const cookies = parseCookies(socket.handshake.headers.cookie || "");
    const token = cookies.token;

    if (!token) {
      return next(new Error("Authentication required"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.userId.toString();
    next();
  } catch (error) {
    next(new Error("Invalid or expired session"));
  }
});

// Track active socket connections per user: Map<userId, Set<socketId>>
const onlineUsers = new Map();

io.on("connection", async (socket) => {
  const userId = socket.userId;
  console.log("User connected:", userId);

  socket.join(`user:${userId}`);

  if (!onlineUsers.has(userId)) {
    onlineUsers.set(userId, new Set());
  }
  onlineUsers.get(userId).add(socket.id);

  socket.emit("online_users", Array.from(onlineUsers.keys()));

  try {
    const usersWithLastSeen = await User.find({
      lastSeen: { $ne: null }
    }).select("_id lastSeen");

    const lastSeenMap = {};
    usersWithLastSeen.forEach((u) => {
      lastSeenMap[u._id.toString()] = u.lastSeen.toISOString();
    });
    socket.emit("users_last_seen", lastSeenMap);
  } catch (error) {
    console.error("Failed to fetch lastSeen map:", error.message);
  }

  if (onlineUsers.get(userId).size === 1) {
    io.emit("user_status_changed", {
      userId,
      status: "online"
    });
  }

  // Mark queued messages visible to this user as "delivered"
  try {
    const userConversations = await Conversation.find({
      participants: userId
    }).select("_id");

    const convIds = userConversations.map((c) => c._id);

    const undelivered = await Message.find({
      conversation: { $in: convIds },
      sender: { $ne: userId },
      status: "sent",
      $or: [
        { visibleTo: { $exists: false } },
        { visibleTo: { $size: 0 } },
        { visibleTo: userId }
      ]
    }).select("_id conversation visibleTo");

    if (undelivered.length > 0) {
      const undeliveredIds = undelivered.map((m) => m._id);
      await Message.updateMany(
        { _id: { $in: undeliveredIds } },
        { $set: { status: "delivered" } }
      );

      undelivered.forEach((m) => {
        const cid = m.conversation.toString();
        emitToMessageAudience(cid, m.visibleTo, "messages_delivered", {
          conversationId: cid,
          messageIds: [m._id.toString()]
        });
      });
    }
  } catch (error) {
    console.error("Delivery sync error:", error.message);
  }

  // Join a conversation room
  socket.on("join_conversation", async (data, callback) => {
    try {
      const { conversationId } = data || {};
      if (!mongoose.isValidObjectId(conversationId)) {
        throw new Error("Invalid conversation ID");
      }

      const conversation = await Conversation.findOne({
        _id: conversationId,
        participants: userId
      });

      if (!conversation) {
        throw new Error("Unauthorized");
      }

      socket.join(`conversation:${conversationId}`);

      if (typeof callback === "function") {
        callback({ success: true });
      }
    } catch (error) {
      if (typeof callback === "function") {
        callback({ success: false, message: error.message });
      }
    }
  });

  // Mark visible conversation messages as read
  socket.on("mark_messages_read", async (data) => {
    try {
      const { conversationId } = data || {};
      if (!mongoose.isValidObjectId(conversationId)) return;

      const conversation = await Conversation.findOne({
        _id: conversationId,
        participants: userId
      });
      if (!conversation) return;

      await Message.updateMany(
        {
          conversation: conversationId,
          sender: { $ne: userId },
          readBy: { $ne: userId },
          $or: [
            { visibleTo: { $exists: false } },
            { visibleTo: { $size: 0 } },
            { visibleTo: userId }
          ]
        },
        {
          $addToSet: { readBy: userId },
          $set: { status: "read" }
        }
      );

      io.to(`conversation:${conversationId}`).emit("messages_read", {
        conversationId: conversationId.toString(),
        readerId: userId
      });
    } catch (error) {
      console.error("Mark read error:", error.message);
    }
  });

  // Typing indicators
  socket.on("typing", async (data) => {
    try {
      const { conversationId } = data || {};
      if (!mongoose.isValidObjectId(conversationId)) return;

      const sender = await User.findById(userId).select("name");
      socket.to(`conversation:${conversationId}`).emit("user_typing", {
        conversationId: conversationId.toString(),
        userId,
        userName: sender?.name || "Someone"
      });
    } catch (error) {
      // Ignore transient typing errors
    }
  });

  socket.on("stop_typing", (data) => {
    const { conversationId } = data || {};
    if (!mongoose.isValidObjectId(conversationId)) return;

    socket.to(`conversation:${conversationId}`).emit("user_stop_typing", {
      conversationId: conversationId.toString(),
      userId
    });
  });

  // Send message (text, reply, attachment/audio, and optional selective group visibility)
  socket.on("send_message", async (data, callback) => {
    try {
      const { conversationId, text, replyTo, attachment, visibleTo } = data || {};

      if (!mongoose.isValidObjectId(conversationId)) {
        throw new Error("Invalid conversation ID");
      }

      const cleanText = typeof text === "string" ? text.trim() : "";
      if (!cleanText && (!attachment || !attachment.url)) {
        throw new Error("Message cannot be empty");
      }

      if (cleanText.length > 2000) {
        throw new Error("Message cannot exceed 2000 characters");
      }

      const conversation = await Conversation.findOne({
        _id: conversationId,
        participants: userId
      });

      if (!conversation) {
        throw new Error("Unauthorized");
      }

      const participantIds = conversation.participants.map((id) => id.toString());
      const participantSet = new Set(participantIds);

      let cleanVisibleTo = [];
      if (conversation.isGroup && Array.isArray(visibleTo) && visibleTo.length > 0) {
        const validSubset = new Set([userId]);
        visibleTo.forEach((rawId) => {
          const strId = rawId?.toString();
          if (mongoose.isValidObjectId(strId) && participantSet.has(strId)) {
            validSubset.add(strId);
          }
        });

        if (validSubset.size < participantSet.size) {
          cleanVisibleTo = Array.from(validSubset);
        }
      }

      let replySnapshot = {
        messageId: null,
        senderName: "",
        text: ""
      };

      if (replyTo && mongoose.isValidObjectId(replyTo.messageId)) {
        const original = await Message.findOne({
          _id: replyTo.messageId,
          conversation: conversationId
        }).populate("sender", "name");

        if (original && !original.isDeleted && canUserViewMessage(original, userId)) {
          let quoteText = original.text;
          if (!quoteText && original.attachment?.url) {
            if (original.attachment.isAudio || original.attachment.mimeType?.startsWith("audio/")) {
              quoteText = "🎤 Voice message";
            } else if (original.attachment.isImage) {
              quoteText = `📷 Photo: ${original.attachment.fileName}`;
            } else {
              quoteText = `📎 File: ${original.attachment.fileName}`;
            }
          }

          replySnapshot = {
            messageId: original._id,
            senderName: original.sender?.name || "User",
            text: quoteText.slice(0, 200)
          };

          if (
            conversation.isGroup &&
            Array.isArray(original.visibleTo) &&
            original.visibleTo.length > 0 &&
            cleanVisibleTo.length === 0
          ) {
            cleanVisibleTo = original.visibleTo
              .map((id) => id.toString())
              .filter((id) => participantSet.has(id));
            if (!cleanVisibleTo.includes(userId)) {
              cleanVisibleTo.push(userId);
            }
          }
        }
      }

      const targetRecipientIds =
        cleanVisibleTo.length > 0 ? cleanVisibleTo : participantIds;

      const anyRecipientOnline = targetRecipientIds.some(
        (pid) => pid !== userId && onlineUsers.has(pid)
      );

      const cleanAttachment =
        attachment && attachment.url
          ? {
              url: String(attachment.url),
              fileName: String(attachment.fileName || "attachment").slice(0, 120),
              mimeType: String(attachment.mimeType || "application/octet-stream"),
              size: Number(attachment.size) || 0,
              isImage: Boolean(attachment.isImage),
              isAudio: Boolean(attachment.isAudio)
            }
          : null;

      const newMessage = await Message.create({
        conversation: conversationId,
        sender: userId,
        text: cleanText,
        attachment: cleanAttachment,
        status: anyRecipientOnline ? "delivered" : "sent",
        readBy: [userId],
        replyTo: replySnapshot,
        visibleTo: cleanVisibleTo
      });

      await Conversation.findByIdAndUpdate(conversationId, {
        updatedAt: new Date()
      });

      await newMessage.populate("sender", "name");
      if (cleanVisibleTo.length > 0) {
        await newMessage.populate("visibleTo", "name");
      }

      emitToMessageAudience(
        conversationId.toString(),
        cleanVisibleTo,
        "receive_message",
        newMessage
      );

      targetRecipientIds.forEach((participantId) => {
        io.to(`user:${participantId}`).emit("new_message_notification", {
          conversationId: conversationId.toString(),
          isGroup: Boolean(conversation.isGroup),
          participants: participantIds,
          message: newMessage
        });
      });

      if (typeof callback === "function") {
        callback({
          success: true,
          message: newMessage
        });
      }
    } catch (error) {
      console.error("Send message error:", error.message);

      if (typeof callback === "function") {
        callback({
          success: false,
          message: error.message
        });
      }
    }
  });

  // Toggle emoji reaction
  socket.on("toggle_reaction", async (data, callback) => {
    try {
      const { conversationId, messageId, emoji } = data || {};

      if (
        !mongoose.isValidObjectId(conversationId) ||
        !mongoose.isValidObjectId(messageId)
      ) {
        throw new Error("Invalid ID");
      }

      if (typeof emoji !== "string" || !emoji.trim() || emoji.trim().length > 16) {
        throw new Error("Invalid emoji");
      }

      const conversation = await Conversation.findOne({
        _id: conversationId,
        participants: userId
      });

      if (!conversation) {
        throw new Error("Unauthorized");
      }

      const message = await Message.findOne({
        _id: messageId,
        conversation: conversationId
      });

      if (!message || message.isDeleted || !canUserViewMessage(message, userId)) {
        throw new Error("Message unavailable");
      }

      const cleanEmoji = emoji.trim();
      const existingIndex = message.reactions.findIndex(
        (r) => r.user.toString() === userId && r.emoji === cleanEmoji
      );

      if (existingIndex > -1) {
        message.reactions.splice(existingIndex, 1);
      } else {
        message.reactions.push({ user: userId, emoji: cleanEmoji });
      }

      await message.save();

      const serializedReactions = message.reactions.map((r) => ({
        user: r.user.toString(),
        emoji: r.emoji
      }));

      emitToMessageAudience(
        conversationId.toString(),
        message.visibleTo,
        "message_reacted",
        {
          conversationId: conversationId.toString(),
          messageId: messageId.toString(),
          reactions: serializedReactions
        }
      );

      if (typeof callback === "function") {
        callback({ success: true, reactions: serializedReactions });
      }
    } catch (error) {
      console.error("Reaction error:", error.message);
      if (typeof callback === "function") {
        callback({ success: false, message: error.message });
      }
    }
  });

  // Edit own message text
  socket.on("edit_message", async (data, callback) => {
    try {
      const { conversationId, messageId, text } = data || {};

      if (
        !mongoose.isValidObjectId(conversationId) ||
        !mongoose.isValidObjectId(messageId)
      ) {
        throw new Error("Invalid ID");
      }

      if (typeof text !== "string" || !text.trim()) {
        throw new Error("Message cannot be empty");
      }

      if (text.trim().length > 2000) {
        throw new Error("Message cannot exceed 2000 characters");
      }

      const message = await Message.findOne({
        _id: messageId,
        conversation: conversationId,
        sender: userId
      });

      if (!message) {
        throw new Error("You can only edit your own messages");
      }

      if (message.isDeleted) {
        throw new Error("Deleted messages cannot be edited");
      }

      message.text = text.trim();
      message.isEdited = true;
      await message.save();

      emitToMessageAudience(
        conversationId.toString(),
        message.visibleTo,
        "message_edited",
        {
          conversationId: conversationId.toString(),
          messageId: messageId.toString(),
          text: message.text,
          isEdited: true
        }
      );

      if (typeof callback === "function") {
        callback({ success: true });
      }
    } catch (error) {
      console.error("Edit message error:", error.message);
      if (typeof callback === "function") {
        callback({ success: false, message: error.message });
      }
    }
  });

  // Delete own message
  socket.on("delete_message", async (data, callback) => {
    try {
      const { conversationId, messageId } = data || {};

      if (
        !mongoose.isValidObjectId(conversationId) ||
        !mongoose.isValidObjectId(messageId)
      ) {
        throw new Error("Invalid ID");
      }

      const message = await Message.findOne({
        _id: messageId,
        conversation: conversationId,
        sender: userId
      });

      if (!message) {
        throw new Error("You can only delete your own messages");
      }

      message.text = "This message was deleted";
      message.attachment = null;
      message.isDeleted = true;
      message.isEdited = false;
      message.reactions = [];
      await message.save();

      emitToMessageAudience(
        conversationId.toString(),
        message.visibleTo,
        "message_deleted",
        {
          conversationId: conversationId.toString(),
          messageId: messageId.toString()
        }
      );

      if (typeof callback === "function") {
        callback({ success: true });
      }
    } catch (error) {
      console.error("Delete message error:", error.message);
      if (typeof callback === "function") {
        callback({ success: false, message: error.message });
      }
    }
  });

  // ==========================================
  // WEBRTC 1-ON-1 VOICE & VIDEO CALL SIGNALING
  // ==========================================
  socket.on("call_offer", async (data, callback) => {
    try {
      const { toUserId, conversationId, callType, offer } = data || {};
      if (!mongoose.isValidObjectId(toUserId) || !offer) {
        throw new Error("Invalid call request");
      }

      if (!onlineUsers.has(toUserId.toString())) {
        if (typeof callback === "function") {
          callback({ success: false, reason: "offline", message: "User is currently offline." });
        }
        return;
      }

      const caller = await User.findById(userId).select("name avatarColor");

      io.to(`user:${toUserId}`).emit("incoming_call", {
        fromUser: {
          _id: userId,
          name: caller?.name || "User",
          avatarColor: caller?.avatarColor || "purple"
        },
        conversationId: conversationId || null,
        callType: callType === "video" ? "video" : "voice",
        offer
      });

      if (typeof callback === "function") {
        callback({ success: true });
      }
    } catch (error) {
      if (typeof callback === "function") {
        callback({ success: false, message: error.message });
      }
    }
  });

  socket.on("call_answer", (data) => {
    const { toUserId, answer } = data || {};
    if (!mongoose.isValidObjectId(toUserId) || !answer) return;

    io.to(`user:${toUserId}`).emit("call_answered", {
      fromUserId: userId,
      answer
    });
  });

  socket.on("call_ice_candidate", (data) => {
    const { toUserId, candidate } = data || {};
    if (!mongoose.isValidObjectId(toUserId) || !candidate) return;

    io.to(`user:${toUserId}`).emit("call_ice_candidate", {
      fromUserId: userId,
      candidate
    });
  });

  socket.on("call_reject", (data) => {
    const { toUserId, reason } = data || {};
    if (!mongoose.isValidObjectId(toUserId)) return;

    io.to(`user:${toUserId}`).emit("call_rejected", {
      fromUserId: userId,
      reason: reason || "Call declined"
    });
  });

  socket.on("call_end", (data) => {
    const { toUserId } = data || {};
    if (!mongoose.isValidObjectId(toUserId)) return;

    io.to(`user:${toUserId}`).emit("call_ended", {
      fromUserId: userId
    });
  });

  // Handle disconnect
  socket.on("disconnect", async () => {
    console.log("User disconnected:", userId);

    const sockets = onlineUsers.get(userId);
    if (!sockets) return;

    sockets.delete(socket.id);

    if (sockets.size === 0) {
      onlineUsers.delete(userId);

      const lastSeen = new Date();

      try {
        await User.findByIdAndUpdate(userId, { lastSeen });
      } catch (error) {
        console.error("Failed to update lastSeen:", error.message);
      }

      io.emit("user_status_changed", {
        userId,
        status: "offline",
        lastSeen: lastSeen.toISOString()
      });
    }
  });
});

// Connect to MongoDB and start the server
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected successfully");

    try {
      await Conversation.collection.dropIndex("conversationKey_1");
      console.log("Dropped legacy index: conversationKey_1");
    } catch (err) {
      if (err.code !== 27 && err.codeName !== "IndexNotFound") {
        console.warn("Index cleanup note:", err.message);
      }
    }

    const PORT = process.env.PORT || 3000;

    server.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });