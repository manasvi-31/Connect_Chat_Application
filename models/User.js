const mongoose = require("mongoose");

const trustedDeviceSchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      required: true
    },
    deviceName: {
      type: String,
      default: "Web Browser"
    },
    lastUsedAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 40
    },
    phone: {
      type: String,
      required: true,
      unique: true,
      sparse: true,
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: undefined
    },
    password: {
      type: String,
      required: true
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 100,
      default: ""
    },
    avatarColor: {
      type: String,
      enum: ["orange", "purple", "pink", "blue", "green"],
      default: "orange"
    },
    lastSeen: {
      type: Date,
      default: null
    },
    pinnedContacts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],
    pinnedGroups: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Conversation"
      }
    ],
    trustedDevices: {
      type: [trustedDeviceSchema],
      default: []
    },
    deviceOtp: {
      codeHash: { type: String, default: "" },
      expiresAt: { type: Date, default: null },
      attempts: { type: Number, default: 0 },
      lastSentAt: { type: Date, default: null },
      pendingDeviceId: { type: String, default: "" },
      pendingDeviceName: { type: String, default: "" }
    }
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

// Automatically drop legacy unique email index if it still exists in MongoDB
const dropLegacyEmailIndex = () => {
  User.collection.dropIndex("email_1").catch(() => {});
};

if (mongoose.connection.readyState === 1) {
  dropLegacyEmailIndex();
} else {
  mongoose.connection.once("open", dropLegacyEmailIndex);
}

module.exports = User;