const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const mongoose = require("mongoose");
const User = require("../models/User");
const Conversation = require("../models/Conversation");
const Message = require("../models/Message");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

const UPLOADS_DIR = path.join(__dirname, "..", "public", "uploads");
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "audio/webm",
  "audio/ogg",
  "audio/mp4",
  "audio/mpeg",
  "audio/wav",
  "audio/x-m4a",
  "application/pdf",
  "text/plain",
  "text/csv",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/zip",
  "application/x-zip-compressed"
]);

function getCurrentUserId(req) {
  return (req.user?._id || req.user?.id || req.userId)?.toString();
}

function visibilityFilter(userId) {
  return {
    $or: [
      { visibleTo: { $exists: false } },
      { visibleTo: { $size: 0 } },
      { visibleTo: userId }
    ]
  };
}

function formatMessagePreview(message, isGroup, currentUserId) {
  if (!message) return null;

  const senderId = message.sender?._id?.toString() || message.sender?.toString();
  const isOwn = senderId === currentUserId;

  let text = message.text || "";
  if (message.isDeleted) {
    text = "This message was deleted";
  } else if (!text && message.attachment?.url) {
    if (message.attachment.isAudio || message.attachment.mimeType?.startsWith("audio/")) {
      text = "🎤 Voice message";
    } else if (message.attachment.isImage) {
      text = `📷 Photo: ${message.attachment.fileName}`;
    } else {
      text = `📎 File: ${message.attachment.fileName}`;
    }
  }

  const lockTag =
    isGroup && Array.isArray(message.visibleTo) && message.visibleTo.length > 0
      ? "🔒 "
      : "";

  const prefix =
    isGroup && !isOwn && message.sender?.name ? `${message.sender.name}: ` : "";

  return {
    text: `${lockTag}${prefix}${text}`,
    isOwn,
    createdAt: message.createdAt
  };
}

function serializeGroup(group, extraFields = {}) {
  return {
    _id: group._id,
    groupName: group.groupName,
    groupAdmin: group.groupAdmin ? group.groupAdmin.toString() : null,
    participants: (group.participants || []).map((p) => ({
      _id: p._id,
      name: p.name,
      bio: p.bio || "",
      avatarColor: p.avatarColor || "purple",
      lastSeen: p.lastSeen || null
    })),
    updatedAt: group.updatedAt,
    ...extraFields
  };
}

// GET /api/chat/users
router.get("/users", authMiddleware, async (req, res) => {
  try {
    const currentUserId = getCurrentUserId(req);
    const currentUser = await User.findById(currentUserId).select(
      "pinnedContacts pinnedGroups"
    );

    const pinnedContactSet = new Set(
      (currentUser?.pinnedContacts || []).map((id) => id.toString())
    );
    const pinnedGroupSet = new Set(
      (currentUser?.pinnedGroups || []).map((id) => id.toString())
    );

    const otherUsers = await User.find({ _id: { $ne: currentUserId } })
      .select("name email bio avatarColor lastSeen")
      .sort({ name: 1 });

    const directConversations = await Conversation.find({
      isGroup: false,
      participants: currentUserId
    });

    const directConvByPeerId = new Map();
    directConversations.forEach((conv) => {
      const peerId = conv.participants
        .map((id) => id.toString())
        .find((id) => id !== currentUserId);
      if (peerId) {
        directConvByPeerId.set(peerId, conv);
      }
    });

    const usersWithMeta = await Promise.all(
      otherUsers.map(async (user) => {
        const peerId = user._id.toString();
        const conv = directConvByPeerId.get(peerId);

        let unreadCount = 0;
        let lastMessage = null;

        if (conv) {
          unreadCount = await Message.countDocuments({
            conversation: conv._id,
            sender: { $ne: currentUserId },
            readBy: { $ne: currentUserId },
            deletedFor: { $ne: currentUserId }
          });

          const latestMsg = await Message.findOne({
            conversation: conv._id,
            deletedFor: { $ne: currentUserId }
          })
            .sort({ createdAt: -1 })
            .populate("sender", "name");

          lastMessage = formatMessagePreview(latestMsg, false, currentUserId);
        }

        return {
          _id: user._id,
          name: user.name,
          email: user.email,
          bio: user.bio || "",
          avatarColor: user.avatarColor || "purple",
          lastSeen: user.lastSeen || null,
          isPinned: pinnedContactSet.has(peerId),
          unreadCount,
          lastMessage,
          lastActivityAt: lastMessage?.createdAt || conv?.updatedAt || null
        };
      })
    );

    const groupConversations = await Conversation.find({
      isGroup: true,
      participants: currentUserId
    })
      .populate("participants", "name bio avatarColor lastSeen")
      .sort({ updatedAt: -1 });

    const groupsWithMeta = await Promise.all(
      groupConversations.map(async (group) => {
        const gid = group._id.toString();

        const unreadCount = await Message.countDocuments({
          conversation: group._id,
          sender: { $ne: currentUserId },
          readBy: { $ne: currentUserId },
          deletedFor: { $ne: currentUserId },
          ...visibilityFilter(currentUserId)
        });

        const latestMsg = await Message.findOne({
          conversation: group._id,
          deletedFor: { $ne: currentUserId },
          ...visibilityFilter(currentUserId)
        })
          .sort({ createdAt: -1 })
          .populate("sender", "name");

        const lastMessage = formatMessagePreview(latestMsg, true, currentUserId);

        return serializeGroup(group, {
          isPinned: pinnedGroupSet.has(gid),
          unreadCount,
          lastMessage,
          lastActivityAt: lastMessage?.createdAt || group.updatedAt
        });
      })
    );

    res.json({
      users: usersWithMeta,
      groups: groupsWithMeta,
      pinnedContacts: Array.from(pinnedContactSet),
      pinnedGroups: Array.from(pinnedGroupSet)
    });
  } catch (error) {
    console.error("Load chats error:", error.message);
    res.status(500).json({ message: "Unable to load contacts and groups." });
  }
});

// POST /api/chat/conversations
router.post("/conversations", authMiddleware, async (req, res) => {
  try {
    const currentUserId = getCurrentUserId(req);
    const { recipientId } = req.body || {};

    if (!mongoose.isValidObjectId(recipientId) || recipientId === currentUserId) {
      return res.status(400).json({ message: "Invalid recipient." });
    }

    const recipient = await User.findById(recipientId);
    if (!recipient) {
      return res.status(404).json({ message: "Recipient not found." });
    }

    let conversation = await Conversation.findOne({
      isGroup: false,
      participants: { $all: [currentUserId, recipientId], $size: 2 }
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [currentUserId, recipientId],
        isGroup: false
      });
    }

    res.json({ conversation });
  } catch (error) {
    console.error("Create conversation error:", error.message);
    res.status(500).json({ message: "Unable to open conversation." });
  }
});

// GET /api/chat/conversations/:conversationId/messages
router.get("/conversations/:conversationId/messages", authMiddleware, async (req, res) => {
  try {
    const currentUserId = getCurrentUserId(req);
    const { conversationId } = req.params;

    if (!mongoose.isValidObjectId(conversationId)) {
      return res.status(400).json({ message: "Invalid conversation ID." });
    }

    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: currentUserId
    });

    if (!conversation) {
      return res.status(403).json({ message: "Access denied to this conversation." });
    }

    const messages = await Message.find({
      conversation: conversationId,
      deletedFor: { $ne: currentUserId },
      ...visibilityFilter(currentUserId)
    })
      .sort({ createdAt: 1 })
      .populate("sender", "name")
      .populate("visibleTo", "name");

    res.json({ messages });
  } catch (error) {
    console.error("Load messages error:", error.message);
    res.status(500).json({ message: "Unable to load messages." });
  }
});

// DELETE /api/chat/conversations/:conversationId/messages
router.delete("/conversations/:conversationId/messages", authMiddleware, async (req, res) => {
  try {
    const currentUserId = getCurrentUserId(req);
    const { conversationId } = req.params;

    if (!mongoose.isValidObjectId(conversationId)) {
      return res.status(400).json({ message: "Invalid conversation ID." });
    }

    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: currentUserId
    });

    if (!conversation) {
      return res.status(403).json({ message: "Access denied to this conversation." });
    }

    await Message.updateMany(
      { conversation: conversationId },
      { $addToSet: { deletedFor: currentUserId } }
    );

    const participantIds = conversation.participants.map((id) => id.toString());
    const io = req.app.get("io");

    if (io) {
      io.to(`user:${currentUserId}`).emit("chat_cleared", {
        conversationId: conversationId.toString()
      });

      io.to(`user:${currentUserId}`).emit("chat_cleared_notification", {
        conversationId: conversationId.toString(),
        isGroup: Boolean(conversation.isGroup),
        participants: participantIds
      });
    }

    res.json({ success: true });
  } catch (error) {
    console.error("Clear chat error:", error.message);
    res.status(500).json({ message: "Unable to clear conversation history." });
  }
});

// POST /api/chat/users/:targetUserId/pin
router.post("/users/:targetUserId/pin", authMiddleware, async (req, res) => {
  try {
    const currentUserId = getCurrentUserId(req);
    const { targetUserId } = req.params;

    if (!mongoose.isValidObjectId(targetUserId)) {
      return res.status(400).json({ message: "Invalid user ID." });
    }

    const user = await User.findById(currentUserId);
    const index = user.pinnedContacts.findIndex(
      (id) => id.toString() === targetUserId
    );

    let isPinned = false;
    if (index > -1) {
      user.pinnedContacts.splice(index, 1);
    } else {
      user.pinnedContacts.push(targetUserId);
      isPinned = true;
    }

    await user.save();
    res.json({ isPinned });
  } catch (error) {
    console.error("Pin contact error:", error.message);
    res.status(500).json({ message: "Unable to update pinned contact." });
  }
});

// POST /api/chat/groups/:groupId/pin
router.post("/groups/:groupId/pin", authMiddleware, async (req, res) => {
  try {
    const currentUserId = getCurrentUserId(req);
    const { groupId } = req.params;

    if (!mongoose.isValidObjectId(groupId)) {
      return res.status(400).json({ message: "Invalid group ID." });
    }

    const user = await User.findById(currentUserId);
    const index = user.pinnedGroups.findIndex(
      (id) => id.toString() === groupId
    );

    let isPinned = false;
    if (index > -1) {
      user.pinnedGroups.splice(index, 1);
    } else {
      user.pinnedGroups.push(groupId);
      isPinned = true;
    }

    await user.save();
    res.json({ isPinned });
  } catch (error) {
    console.error("Pin group error:", error.message);
    res.status(500).json({ message: "Unable to update pinned group." });
  }
});

// POST /api/chat/groups
router.post("/groups", authMiddleware, async (req, res) => {
  try {
    const currentUserId = getCurrentUserId(req);
    const { groupName, participantIds } = req.body || {};

    if (!groupName || groupName.trim().length < 2 || groupName.trim().length > 60) {
      return res.status(400).json({ message: "Group name must be 2 to 60 characters." });
    }

    if (!Array.isArray(participantIds)) {
      return res.status(400).json({ message: "Members list is required." });
    }

    const uniqueOtherIds = Array.from(
      new Set(
        participantIds.filter(
          (id) => mongoose.isValidObjectId(id) && id.toString() !== currentUserId
        )
      )
    );

    if (uniqueOtherIds.length < 2) {
      return res.status(400).json({ message: "Please select at least 2 members." });
    }

    const allParticipantIds = [currentUserId, ...uniqueOtherIds];

    const group = await Conversation.create({
      participants: allParticipantIds,
      isGroup: true,
      groupName: groupName.trim(),
      groupAdmin: currentUserId
    });

    await group.populate("participants", "name bio avatarColor lastSeen");
    const serialized = serializeGroup(group);

    const io = req.app.get("io");
    if (io) {
      allParticipantIds.forEach((pid) => {
        io.to(`user:${pid}`).emit("group_created", { group: serialized });
      });
    }

    res.status(201).json({ group: serialized });
  } catch (error) {
    console.error("Create group error:", error.message);
    res.status(500).json({ message: "Unable to create group chat." });
  }
});

// POST /api/chat/groups/:groupId/members
router.post("/groups/:groupId/members", authMiddleware, async (req, res) => {
  try {
    const currentUserId = getCurrentUserId(req);
    const { groupId } = req.params;
    const { memberIds } = req.body || {};

    if (!mongoose.isValidObjectId(groupId) || !Array.isArray(memberIds)) {
      return res.status(400).json({ message: "Invalid request." });
    }

    const group = await Conversation.findOne({ _id: groupId, isGroup: true });
    if (!group) {
      return res.status(404).json({ message: "Group not found." });
    }

    if (group.groupAdmin?.toString() !== currentUserId) {
      return res.status(403).json({ message: "Only the group admin can add members." });
    }

    const existingSet = new Set(group.participants.map((id) => id.toString()));
    memberIds.forEach((id) => {
      if (mongoose.isValidObjectId(id) && !existingSet.has(id.toString())) {
        group.participants.push(id);
        existingSet.add(id.toString());
      }
    });

    await group.save();
    await group.populate("participants", "name bio avatarColor lastSeen");
    const serialized = serializeGroup(group);

    const io = req.app.get("io");
    if (io) {
      group.participants.forEach((p) => {
        io.to(`user:${p._id.toString()}`).emit("group_updated", {
          group: serialized
        });
      });
    }

    res.json({ group: serialized });
  } catch (error) {
    console.error("Add group member error:", error.message);
    res.status(500).json({ message: "Unable to add member." });
  }
});

// DELETE /api/chat/groups/:groupId/members/:memberId
router.delete("/groups/:groupId/members/:memberId", authMiddleware, async (req, res) => {
  try {
    const currentUserId = getCurrentUserId(req);
    const { groupId, memberId } = req.params;

    if (!mongoose.isValidObjectId(groupId) || !mongoose.isValidObjectId(memberId)) {
      return res.status(400).json({ message: "Invalid ID." });
    }

    const group = await Conversation.findOne({ _id: groupId, isGroup: true });
    if (!group) {
      return res.status(404).json({ message: "Group not found." });
    }

    const isSelfLeave = memberId === currentUserId;
    const isAdmin = group.groupAdmin?.toString() === currentUserId;

    if (!isSelfLeave && !isAdmin) {
      return res.status(403).json({ message: "Only the group admin can remove members." });
    }

    group.participants = group.participants.filter(
      (id) => id.toString() !== memberId
    );

    const io = req.app.get("io");
    if (io) {
      io.to(`user:${memberId}`).emit("group_removed", {
        conversationId: groupId
      });
    }

    if (group.participants.length === 0) {
      await Message.deleteMany({ conversation: groupId });
      await Conversation.findByIdAndDelete(groupId);
      return res.json({ success: true, group: null });
    }

    if (group.groupAdmin?.toString() === memberId) {
      group.groupAdmin = group.participants[0];
    }

    await group.save();
    await group.populate("participants", "name bio avatarColor lastSeen");
    const serialized = serializeGroup(group);

    if (io) {
      group.participants.forEach((p) => {
        io.to(`user:${p._id.toString()}`).emit("group_updated", {
          group: serialized
        });
      });
    }

    res.json({ success: true, group: serialized });
  } catch (error) {
    console.error("Remove group member error:", error.message);
    res.status(500).json({ message: "Unable to update group members." });
  }
});

// POST /api/chat/upload - Upload image, voice note, or file attachment (max 5 MB)
router.post("/upload", authMiddleware, async (req, res) => {
  try {
    const { fileName, mimeType, dataBase64 } = req.body || {};

    if (!fileName || typeof dataBase64 !== "string" || !dataBase64.includes(",")) {
      return res.status(400).json({ message: "Invalid file payload." });
    }

    const rawMime = String(mimeType || "application/octet-stream").toLowerCase();
    const cleanMime = rawMime.split(";")[0].trim();

    if (!ALLOWED_MIME_TYPES.has(cleanMime)) {
      return res.status(400).json({ message: "Unsupported file type." });
    }

    const base64Content = dataBase64.split(",")[1];
    const buffer = Buffer.from(base64Content, "base64");

    if (buffer.length === 0 || buffer.length > 5 * 1024 * 1024) {
      return res.status(400).json({ message: "File must be under 5 MB." });
    }

    const safeExt = path.extname(fileName).replace(/[^a-zA-Z0-9.]/g, "").slice(0, 10);
    const storedFileName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${safeExt}`;
    const filePath = path.join(UPLOADS_DIR, storedFileName);

    await fs.promises.writeFile(filePath, buffer);

    res.status(201).json({
      attachment: {
        url: `/uploads/${storedFileName}`,
        fileName: String(fileName).slice(0, 120),
        mimeType: cleanMime,
        size: buffer.length,
        isImage: cleanMime.startsWith("image/"),
        isAudio: cleanMime.startsWith("audio/")
      }
    });
  } catch (error) {
    console.error("File upload error:", error.message);
    res.status(500).json({ message: "Unable to upload file." });
  }
});

module.exports = router;