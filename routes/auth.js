const express = require("express");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const authMiddleware = require("../middleware/auth");

let bcrypt = null;
try {
  bcrypt = require("bcryptjs");
} catch {
  try {
    bcrypt = require("bcrypt");
  } catch {
    bcrypt = null;
  }
}

const router = express.Router();

const OTP_EXPIRY_MS = 5 * 60 * 1000; // 5 minutes
const OTP_RESEND_COOLDOWN_MS = 30 * 1000; // 30 seconds
const MAX_OTP_ATTEMPTS = 5;
const MAX_TRUSTED_DEVICES = 10;

// Normalize mobile number to E.164 format (defaults 10-digit numbers to +91)
function normalizePhone(rawPhone) {
  if (typeof rawPhone !== "string") return "";
  let cleaned = rawPhone.replace(/[\s\-().]/g, "").trim();
  if (!cleaned) return "";

  if (cleaned.startsWith("00")) {
    cleaned = `+${cleaned.slice(2)}`;
  }

  if (cleaned.startsWith("+")) {
    const digits = cleaned.slice(1).replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) return "";
    return `+${digits}`;
  }

  const digitsOnly = cleaned.replace(/\D/g, "");
  if (digitsOnly.length === 11 && digitsOnly.startsWith("0")) {
    return `+91${digitsOnly.slice(1)}`;
  }
  if (digitsOnly.length === 10) {
    return `+91${digitsOnly}`;
  }
  if (digitsOnly.length >= 11 && digitsOnly.length <= 15) {
    return `+${digitsOnly}`;
  }

  return "";
}

function maskPhone(phone) {
  if (!phone || phone.length < 6) return phone || "";
  const visibleStart = phone.slice(0, 3);
  const visibleEnd = phone.slice(-4);
  return `${visibleStart} ••••••${visibleEnd}`;
}

function hashOtp(otp) {
  return crypto
    .createHmac("sha256", process.env.JWT_SECRET || "connect-otp-secret")
    .update(String(otp))
    .digest("hex");
}

function verifyOtpHash(plainOtp, storedHash) {
  if (!plainOtp || !storedHash) return false;
  const candidate = Buffer.from(hashOtp(plainOtp), "hex");
  const expected = Buffer.from(storedHash, "hex");
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

async function hashPassword(plainPassword) {
  if (bcrypt) {
    return bcrypt.hash(plainPassword, 10);
  }
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(plainPassword, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

async function comparePassword(plainPassword, storedPassword) {
  if (!plainPassword || !storedPassword) return false;

  if (storedPassword.startsWith("scrypt:")) {
    const [, salt, originalHash] = storedPassword.split(":");
    const derived = crypto.scryptSync(plainPassword, salt, 64).toString("hex");
    return crypto.timingSafeEqual(
      Buffer.from(derived, "hex"),
      Buffer.from(originalHash, "hex")
    );
  }

  if (bcrypt) {
    return bcrypt.compare(plainPassword, storedPassword);
  }

  return plainPassword === storedPassword;
}

function parseDeviceName(req, bodyDeviceName) {
  if (typeof bodyDeviceName === "string" && bodyDeviceName.trim()) {
    return bodyDeviceName.trim().slice(0, 80);
  }
  const ua = req.headers["user-agent"] || "";
  let browser = "Browser";
  if (ua.includes("Edg/")) browser = "Microsoft Edge";
  else if (ua.includes("Chrome/")) browser = "Google Chrome";
  else if (ua.includes("Firefox/")) browser = "Mozilla Firefox";
  else if (ua.includes("Safari/") && !ua.includes("Chrome/")) browser = "Safari";

  let os = "Device";
  if (ua.includes("Windows")) os = "Windows";
  else if (ua.includes("Android")) os = "Android";
  else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";
  else if (ua.includes("Mac OS")) os = "macOS";
  else if (ua.includes("Linux")) os = "Linux";

  return `${browser} on ${os}`;
}

function resolveDeviceId(req) {
  const fromBody = req.body?.deviceId;
  const fromCookie = req.cookies?.connect_device_id;
  const raw =
    typeof fromBody === "string" && fromBody.trim()
      ? fromBody.trim()
      : typeof fromCookie === "string" && fromCookie.trim()
      ? fromCookie.trim()
      : "";

  return raw.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
}

function setSessionCookies(res, userId, deviceId) {
  if (!process.env.JWT_SECRET) {
    throw new Error("Server configuration error: JWT_SECRET is missing in .env");
  }

  const token = jwt.sign(
    { userId: userId.toString() },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  if (deviceId) {
    res.cookie("connect_device_id", deviceId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 365 * 24 * 60 * 60 * 1000
    });
  }
}

function serializeUser(user) {
  return {
    _id: user._id,
    name: user.name,
    phone: user.phone || "",
    email: user.email || "",
    bio: user.bio || "",
    avatarColor: user.avatarColor || "orange",
    trustedDevices: (user.trustedDevices || []).map((d) => ({
      deviceId: d.deviceId,
      deviceName: d.deviceName,
      lastUsedAt: d.lastUsedAt
    }))
  };
}

// Dispatch SMS OTP via Fast2SMS or Twilio if configured; otherwise log for local dev
async function sendSmsOtp(phone, otp) {
  const message = `Your Connect new-device verification OTP is ${otp}. Valid for 5 minutes. Do not share this code.`;

  // Option A: Fast2SMS (India)
  if (process.env.FAST2SMS_API_KEY) {
    const tenDigit = phone.replace(/^\+91/, "").replace(/\D/g, "");
    const response = await fetch("https://www.fast2sms.com/dev/bulkV2", {
      method: "POST",
      headers: {
        authorization: process.env.FAST2SMS_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        route: "q",
        message,
        numbers: tenDigit
      })
    });
    const data = await response.json();
    if (!response.ok || data.return === false) {
      throw new Error(data.message || "Fast2SMS failed to send OTP.");
    }
    return { deliveredVia: "fast2sms" };
  }

  // Option B: Twilio SMS
  if (
    process.env.TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN &&
    process.env.TWILIO_PHONE_NUMBER
  ) {
    const authHeader = Buffer.from(
      `${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`
    ).toString("base64");

    const params = new URLSearchParams({
      To: phone,
      From: process.env.TWILIO_PHONE_NUMBER,
      Body: message
    });

    const response = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${authHeader}`,
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: params.toString()
      }
    );

    if (!response.ok) {
      const errBody = await response.text();
      throw new Error(`Twilio SMS failed: ${errBody}`);
    }
    return { deliveredVia: "twilio" };
  }

  // Local / Console fallback when no paid SMS gateway is configured
  console.log(`\n[Connect New-Device OTP] Mobile: ${phone} | Code: ${otp}\n`);
  return { deliveredVia: "console", devOtp: otp };
}

function getCurrentUserId(req) {
  return (req.user?._id || req.user?.id || req.userId)?.toString();
}

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { name, phone, email, password, deviceName } = req.body || {};

    if (!name || name.trim().length < 2 || name.trim().length > 40) {
      return res.status(400).json({ message: "Name must be 2 to 40 characters." });
    }

    const normalizedPhone = normalizePhone(phone);
    if (!normalizedPhone) {
      return res.status(400).json({
        message: "Please enter a valid 10-digit mobile number (or include country code)."
      });
    }

    if (!password || password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    // Ensure any legacy unique email index from older versions is removed
    await User.collection.dropIndex("email_1").catch(() => {});

    const existingUser = await User.findOne({ phone: normalizedPhone });
    if (existingUser) {
      return res.status(409).json({
        message: "An account with this mobile number already exists."
      });
    }

    const deviceId = resolveDeviceId(req) || crypto.randomUUID();
    const parsedDeviceName = parseDeviceName(req, deviceName);
    const hashedPassword = await hashPassword(password);
    const cleanEmail =
      typeof email === "string" && email.trim()
        ? email.trim().toLowerCase()
        : undefined;

    const newUser = await User.create({
      name: name.trim(),
      phone: normalizedPhone,
      ...(cleanEmail ? { email: cleanEmail } : {}),
      password: hashedPassword,
      trustedDevices: [
        {
          deviceId,
          deviceName: parsedDeviceName,
          lastUsedAt: new Date()
        }
      ]
    });

    setSessionCookies(res, newUser._id, deviceId);

    res.status(201).json({
      message: "Account created successfully.",
      deviceId,
      user: serializeUser(newUser)
    });
  } catch (error) {
    console.error("Register error:", error);
    if (error.code === 11000) {
      const dupField = Object.keys(error.keyPattern || {})[0] || "";
      if (dupField === "phone") {
        return res.status(409).json({
          message: "An account with this mobile number already exists."
        });
      }
      return res.status(409).json({
        message: `Database index conflict on "${dupField}". Please restart the server and try again.`
      });
    }
    if (error.name === "ValidationError") {
      const firstMsg = Object.values(error.errors)[0]?.message || error.message;
      return res.status(400).json({ message: firstMsg });
    }
    res.status(500).json({
      message: error.message || "Unable to create account."
    });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { phone, password, deviceName } = req.body || {};

    const normalizedPhone = normalizePhone(phone);
    if (!normalizedPhone || !password) {
      return res.status(400).json({
        message: "Please enter your mobile number and password."
      });
    }

    const user = await User.findOne({ phone: normalizedPhone });
    if (!user) {
      return res.status(401).json({ message: "Invalid mobile number or password." });
    }

    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid mobile number or password." });
    }

    const incomingDeviceId = resolveDeviceId(req);
    const parsedDeviceName = parseDeviceName(req, deviceName);

    const trustedEntry = incomingDeviceId
      ? (user.trustedDevices || []).find((d) => d.deviceId === incomingDeviceId)
      : null;

    // Known / Trusted Device -> Login immediately
    if (trustedEntry) {
      trustedEntry.lastUsedAt = new Date();
      trustedEntry.deviceName = parsedDeviceName;
      await user.save();

      setSessionCookies(res, user._id, incomingDeviceId);

      return res.json({
        requiresOtp: false,
        deviceId: incomingDeviceId,
        user: serializeUser(user)
      });
    }

    // New / Unrecognized Device -> Generate & send 6-digit OTP
    const newDeviceId = incomingDeviceId || crypto.randomUUID();
    const otp = String(crypto.randomInt(100000, 1000000));

    user.deviceOtp = {
      codeHash: hashOtp(otp),
      expiresAt: new Date(Date.now() + OTP_EXPIRY_MS),
      attempts: 0,
      lastSentAt: new Date(),
      pendingDeviceId: newDeviceId,
      pendingDeviceName: parsedDeviceName
    };

    await user.save();

    const smsResult = await sendSmsOtp(user.phone, otp);

    if (!process.env.JWT_SECRET) {
      throw new Error("Server configuration error: JWT_SECRET is missing in .env");
    }

    const tempToken = jwt.sign(
      {
        userId: user._id.toString(),
        pendingDeviceId: newDeviceId,
        purpose: "device_otp"
      },
      process.env.JWT_SECRET,
      { expiresIn: "10m" }
    );

    return res.json({
      requiresOtp: true,
      tempToken,
      deviceId: newDeviceId,
      maskedPhone: maskPhone(user.phone),
      devOtp: smsResult.devOtp || null,
      message: `New device detected. A 6-digit OTP was sent to ${maskPhone(user.phone)}.`
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: error.message || "Unable to process login." });
  }
});

// POST /api/auth/verify-device-otp
router.post("/verify-device-otp", async (req, res) => {
  try {
    const { tempToken, otp, trustDevice } = req.body || {};

    if (!tempToken || !otp) {
      return res.status(400).json({ message: "Verification code is required." });
    }

    let decoded;
    try {
      decoded = jwt.verify(tempToken, process.env.JWT_SECRET);
    } catch {
      return res.status(401).json({
        message: "Verification session expired. Please sign in again."
      });
    }

    if (decoded.purpose !== "device_otp" || !decoded.userId) {
      return res.status(401).json({ message: "Invalid verification token." });
    }

    const user = await User.findById(decoded.userId);
    if (!user || !user.deviceOtp || !user.deviceOtp.codeHash) {
      return res.status(400).json({
        message: "No pending OTP request found. Please sign in again."
      });
    }

    if (user.deviceOtp.pendingDeviceId !== decoded.pendingDeviceId) {
      return res.status(401).json({ message: "Device mismatch. Please sign in again." });
    }

    if (!user.deviceOtp.expiresAt || new Date() > new Date(user.deviceOtp.expiresAt)) {
      user.deviceOtp = {
        codeHash: "",
        expiresAt: null,
        attempts: 0,
        lastSentAt: null,
        pendingDeviceId: "",
        pendingDeviceName: ""
      };
      await user.save();
      return res.status(400).json({
        message: "OTP has expired. Please request a new code or sign in again."
      });
    }

    if ((user.deviceOtp.attempts || 0) >= MAX_OTP_ATTEMPTS) {
      return res.status(429).json({
        message: "Too many incorrect OTP attempts. Please sign in again."
      });
    }

    const cleanOtp = String(otp).replace(/\D/g, "");
    if (!verifyOtpHash(cleanOtp, user.deviceOtp.codeHash)) {
      user.deviceOtp.attempts = (user.deviceOtp.attempts || 0) + 1;
      await user.save();
      const remaining = Math.max(0, MAX_OTP_ATTEMPTS - user.deviceOtp.attempts);
      return res.status(401).json({
        message: `Incorrect OTP. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining.`
      });
    }

    const verifiedDeviceId = user.deviceOtp.pendingDeviceId;
    const verifiedDeviceName = user.deviceOtp.pendingDeviceName || "Web Browser";

    // Clear OTP state
    user.deviceOtp = {
      codeHash: "",
      expiresAt: null,
      attempts: 0,
      lastSentAt: null,
      pendingDeviceId: "",
      pendingDeviceName: ""
    };

    // Save to trustedDevices if user opted in (default: true)
    if (trustDevice !== false && verifiedDeviceId) {
      user.trustedDevices = (user.trustedDevices || []).filter(
        (d) => d.deviceId !== verifiedDeviceId
      );
      user.trustedDevices.unshift({
        deviceId: verifiedDeviceId,
        deviceName: verifiedDeviceName,
        lastUsedAt: new Date()
      });
      if (user.trustedDevices.length > MAX_TRUSTED_DEVICES) {
        user.trustedDevices = user.trustedDevices.slice(0, MAX_TRUSTED_DEVICES);
      }
    }

    await user.save();

    setSessionCookies(res, user._id, trustDevice !== false ? verifiedDeviceId : "");

    res.json({
      message: "Device verified successfully.",
      deviceId: verifiedDeviceId,
      user: serializeUser(user)
    });
  } catch (error) {
    console.error("Verify OTP error:", error);
    res.status(500).json({ message: error.message || "Unable to verify OTP." });
  }
});

// POST /api/auth/resend-device-otp
router.post("/resend-device-otp", async (req, res) => {
  try {
    const { tempToken } = req.body || {};
    if (!tempToken) {
      return res.status(400).json({ message: "Missing verification session." });
    }

    let decoded;
    try {
      decoded = jwt.verify(tempToken, process.env.JWT_SECRET);
    } catch {
      return res.status(401).json({
        message: "Verification session expired. Please sign in again."
      });
    }

    const user = await User.findById(decoded.userId);
    if (!user || !user.deviceOtp?.pendingDeviceId) {
      return res.status(400).json({ message: "Please sign in again to request a code." });
    }

    if (user.deviceOtp.lastSentAt) {
      const elapsed = Date.now() - new Date(user.deviceOtp.lastSentAt).getTime();
      if (elapsed < OTP_RESEND_COOLDOWN_MS) {
        const waitSec = Math.ceil((OTP_RESEND_COOLDOWN_MS - elapsed) / 1000);
        return res.status(429).json({
          message: `Please wait ${waitSec}s before requesting another OTP.`
        });
      }
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    user.deviceOtp.codeHash = hashOtp(otp);
    user.deviceOtp.expiresAt = new Date(Date.now() + OTP_EXPIRY_MS);
    user.deviceOtp.attempts = 0;
    user.deviceOtp.lastSentAt = new Date();
    await user.save();

    const smsResult = await sendSmsOtp(user.phone, otp);

    res.json({
      message: `A new 6-digit OTP was sent to ${maskPhone(user.phone)}.`,
      devOtp: smsResult.devOtp || null
    });
  } catch (error) {
    console.error("Resend OTP error:", error);
    res.status(500).json({ message: error.message || "Unable to resend OTP." });
  }
});

// GET /api/auth/me
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const currentUserId = getCurrentUserId(req);
    const user = await User.findById(currentUserId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }
    res.json({ user: serializeUser(user) });
  } catch (error) {
    console.error("Fetch me error:", error);
    res.status(500).json({ message: "Unable to load profile." });
  }
});

// PUT /api/auth/profile
router.put("/profile", authMiddleware, async (req, res) => {
  try {
    const currentUserId = getCurrentUserId(req);
    const { name, phone, bio, avatarColor, currentPassword, newPassword } = req.body || {};

    const user = await User.findById(currentUserId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    if (typeof name === "string" && name.trim()) {
      if (name.trim().length < 2 || name.trim().length > 40) {
        return res.status(400).json({ message: "Name must be 2 to 40 characters." });
      }
      user.name = name.trim();
    }

    if (typeof phone === "string" && phone.trim()) {
      const normalized = normalizePhone(phone);
      if (!normalized) {
        return res.status(400).json({ message: "Invalid mobile number format." });
      }
      const duplicate = await User.findOne({
        phone: normalized,
        _id: { $ne: currentUserId }
      });
      if (duplicate) {
        return res.status(409).json({ message: "This mobile number is already in use." });
      }
      user.phone = normalized;
    }

    if (typeof bio === "string") {
      user.bio = bio.trim().slice(0, 100);
    }

    const allowedColors = new Set(["orange", "purple", "pink", "blue", "green"]);
    if (allowedColors.has(avatarColor)) {
      user.avatarColor = avatarColor;
    }

    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({
          message: "Please enter your current password to set a new password."
        });
      }
      const validCurrent = await comparePassword(currentPassword, user.password);
      if (!validCurrent) {
        return res.status(401).json({ message: "Current password is incorrect." });
      }
      if (newPassword.length < 6) {
        return res.status(400).json({ message: "New password must be at least 6 characters." });
      }
      user.password = await hashPassword(newPassword);
    }

    await user.save();

    const serialized = serializeUser(user);
    const io = req.app.get("io");
    if (io) {
      io.emit("user_profile_updated", { user: serialized });
    }

    res.json({ user: serialized });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ message: error.message || "Unable to update profile." });
  }
});

// DELETE /api/auth/devices/:deviceId - Remove a trusted device
router.delete("/devices/:deviceId", authMiddleware, async (req, res) => {
  try {
    const currentUserId = getCurrentUserId(req);
    const { deviceId } = req.params;

    const user = await User.findById(currentUserId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    user.trustedDevices = (user.trustedDevices || []).filter(
      (d) => d.deviceId !== deviceId
    );
    await user.save();

    res.json({ user: serializeUser(user) });
  } catch (error) {
    console.error("Remove device error:", error);
    res.status(500).json({ message: "Unable to remove trusted device." });
  }
});

// POST /api/auth/logout
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully." });
});

module.exports = router;