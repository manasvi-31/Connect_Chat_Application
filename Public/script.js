// CONNECT TO SOCKET.IO SERVER
const socket = io();

// GET HTML ELEMENTS
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const fileInput = document.getElementById("fileInput");
const attachFileButton = document.getElementById("attachFileButton");
const recordAudioButton = document.getElementById("recordAudioButton");
const attachmentPreviewBar = document.getElementById("attachmentPreviewBar");
const attachmentPreviewContent = document.getElementById("attachmentPreviewContent");
const removeAttachmentButton = document.getElementById("removeAttachmentButton");
const emojiToggleButton = document.getElementById("emojiToggleButton");
const emojiPicker = document.getElementById("emojiPicker");
const composeContextBar = document.getElementById("composeContextBar");
const composeContextLabel = document.getElementById("composeContextLabel");
const composeContextText = document.getElementById("composeContextText");
const cancelContextButton = document.getElementById("cancelContextButton");
const messages = document.getElementById("messages");
const contactList = document.getElementById("contactList");
const searchInput = document.getElementById("searchInput");
const chatName = document.getElementById("chatName");
const chatAvatar = document.getElementById("chatAvatar");
const chatStatus = document.getElementById("chatStatus");
const sidebarProfileCard = document.getElementById("sidebarProfileCard");
const currentUserName = document.getElementById("currentUserName");
const currentUserAvatar = document.getElementById("currentUserAvatar");
const currentUserBio = document.getElementById("currentUserBio");
const soundToggleButton = document.getElementById("soundToggleButton");
const logoutButton = document.getElementById("logoutButton");

// AUDIO RECORDING ELEMENTS
const audioRecordingBar = document.getElementById("audioRecordingBar");
const recordingTimerText = document.getElementById("recordingTimerText");
const cancelRecordingBtn = document.getElementById("cancelRecordingBtn");
const sendRecordingBtn = document.getElementById("sendRecordingBtn");

// VOICE & VIDEO CALLING ELEMENTS
const voiceCallButton = document.getElementById("voiceCallButton");
const videoCallButton = document.getElementById("videoCallButton");
const incomingCallModal = document.getElementById("incomingCallModal");
const incomingCallerAvatar = document.getElementById("incomingCallerAvatar");
const incomingCallerName = document.getElementById("incomingCallerName");
const incomingCallTypeLabel = document.getElementById("incomingCallTypeLabel");
const declineCallBtn = document.getElementById("declineCallBtn");
const acceptCallBtn = document.getElementById("acceptCallBtn");

const activeCallModal = document.getElementById("activeCallModal");
const remoteVideo = document.getElementById("remoteVideo");
const localVideo = document.getElementById("localVideo");
const voiceCallOverlayInfo = document.getElementById("voiceCallOverlayInfo");
const activeCallPeerAvatar = document.getElementById("activeCallPeerAvatar");
const activeCallPeerName = document.getElementById("activeCallPeerName");
const activeCallStatusText = document.getElementById("activeCallStatusText");
const toggleMicBtn = document.getElementById("toggleMicBtn");
const toggleCameraBtn = document.getElementById("toggleCameraBtn");
const endCallBtn = document.getElementById("endCallBtn");

// SELECTIVE GROUP VISIBILITY ELEMENTS
const audienceBar = document.getElementById("audienceBar");
const audienceToggleBtn = document.getElementById("audienceToggleBtn");
const audienceKeepSelected = document.getElementById("audienceKeepSelected");
const audienceResetBtn = document.getElementById("audienceResetBtn");
const audienceModal = document.getElementById("audienceModal");
const closeAudienceModal = document.getElementById("closeAudienceModal");
const audienceSelectAllBtn = document.getElementById("audienceSelectAllBtn");
const audienceClearBtn = document.getElementById("audienceClearBtn");
const audienceMemberChecklist = document.getElementById("audienceMemberChecklist");
const audienceSelectionSummary = document.getElementById("audienceSelectionSummary");
const cancelAudienceBtn = document.getElementById("cancelAudienceBtn");
const applyAudienceBtn = document.getElementById("applyAudienceBtn");

// PROFILE & TRUSTED DEVICES MODAL ELEMENTS
const profileModal = document.getElementById("profileModal");
const closeProfileModal = document.getElementById("closeProfileModal");
const cancelProfileBtn = document.getElementById("cancelProfileBtn");
const profileForm = document.getElementById("profileForm");
const profileAvatarPreview = document.getElementById("profileAvatarPreview");
const profilePhoneDisplay = document.getElementById("profilePhoneDisplay");
const trustedDevicesList = document.getElementById("trustedDevicesList");
const avatarColorSwatches = document.getElementById("avatarColorSwatches");
const profileNameInput = document.getElementById("profileNameInput");
const profileBioInput = document.getElementById("profileBioInput");
const currentPasswordInput = document.getElementById("currentPasswordInput");
const newPasswordInput = document.getElementById("newPasswordInput");
const profileModalMessage = document.getElementById("profileModalMessage");
const saveProfileBtn = document.getElementById("saveProfileBtn");

// GROUP & LIGHTBOX ELEMENTS
const openCreateGroupBtn = document.getElementById("openCreateGroupBtn");
const createGroupModal = document.getElementById("createGroupModal");
const closeCreateGroupModal = document.getElementById("closeCreateGroupModal");
const cancelCreateGroupBtn = document.getElementById("cancelCreateGroupBtn");
const createGroupForm = document.getElementById("createGroupForm");
const groupNameInput = document.getElementById("groupNameInput");
const groupMemberChecklist = document.getElementById("groupMemberChecklist");
const createGroupError = document.getElementById("createGroupError");

const groupInfoButton = document.getElementById("groupInfoButton");
const groupInfoModal = document.getElementById("groupInfoModal");
const closeGroupInfoModal = document.getElementById("closeGroupInfoModal");
const doneGroupInfoBtn = document.getElementById("doneGroupInfoBtn");
const groupInfoTitle = document.getElementById("groupInfoTitle");
const groupMembersList = document.getElementById("groupMembersList");
const groupAddMembersSection = document.getElementById("groupAddMembersSection");
const addMemberSelect = document.getElementById("addMemberSelect");
const addMemberConfirmBtn = document.getElementById("addMemberConfirmBtn");
const leaveGroupButton = document.getElementById("leaveGroupButton");

const imageLightboxModal = document.getElementById("imageLightboxModal");
const closeLightboxBtn = document.getElementById("closeLightboxBtn");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxFileName = document.getElementById("lightboxFileName");
const lightboxDownloadLink = document.getElementById("lightboxDownloadLink");

// IN-CHAT SEARCH & CLEAR ELEMENTS
const inChatSearchToggle = document.getElementById("inChatSearchToggle");
const clearChatButton = document.getElementById("clearChatButton");
const inChatSearchBar = document.getElementById("inChatSearchBar");
const inChatSearchInput = document.getElementById("inChatSearchInput");
const searchMatchCounter = document.getElementById("searchMatchCounter");
const prevSearchMatchBtn = document.getElementById("prevSearchMatchBtn");
const nextSearchMatchBtn = document.getElementById("nextSearchMatchBtn");
const closeInChatSearchBtn = document.getElementById("closeInChatSearchBtn");

// EMOJI CONSTANTS
const QUICK_REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];
const PICKER_EMOJIS = [
  "😀", "😂", "🥹", "😍", "🥰", "😎", "🤔", "😴",
  "😭", "😤", "🥳", "🤗", "👍", "👎", "👏", "🙌",
  "🙏", "🤝", "❤️", "🧡", "💛", "💚", "💙", "💜",
  "🔥", "✨", "🎉", "💯", "✅", "⚡", "☕", "🚀"
];

// APPLICATION STATE
let currentUserId = null;
let currentUserProfile = null;
let selectedAvatarColor = "orange";
let currentConversationId = null;
let selectedChatKey = null;
let selectedChatType = null;
let selectedContactId = null;
let contacts = [];
let groups = [];
const onlineUserIds = new Set();
const userLastSeen = new Map();
const pinnedChatKeys = new Set();
const displayedMessageIds = new Set();
const messageCache = new Map();
const unreadCounts = new Map();
const lastMessages = new Map();

// SELECTIVE AUDIENCE STATE
const selectedAudienceIds = new Set();

// COMPOSE, ATTACHMENT, SEARCH & DATE STATE
let replyingTo = null;
let editingMessageId = null;
let pendingAttachment = null;
let lastRenderedDateKey = null;
let soundEnabled = true;
let searchMatches = [];
let activeMatchIndex = -1;

// TYPING INDICATOR STATE
let isTyping = false;
let typingTimeout = null;
let remoteTypingLabel = null;

// AUDIO RECORDING STATE
let mediaRecorder = null;
let audioChunks = [];
let recordingStream = null;
let recordingTimerInterval = null;
let recordingSeconds = 0;

// WEBRTC CALLING STATE
const RTC_CONFIG = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" }
  ]
};
let peerConnection = null;
let localMediaStream = null;
let activeCallPeerId = null;
let activeCallType = null;
let pendingIncomingCall = null;
let iceCandidateQueue = [];
let callTimerInterval = null;
let callDurationSeconds = 0;
let ringtoneInterval = null;
let isMicMuted = false;
let isCameraOff = false;

// HELPER: MAP AVATAR COLOR KEY TO CSS CLASS
function getAvatarClass(color) {
  const map = {
    orange: "avatar-orange",
    purple: "avatar-purple",
    pink: "avatar-pink",
    blue: "avatar-blue",
    green: "avatar-green"
  };
  return map[color] || "avatar-purple";
}

// HELPER: RENDER CURRENT USER SIDEBAR CARD
function renderCurrentUserSidebar() {
  if (!currentUserProfile) return;

  if (currentUserName) {
    currentUserName.textContent = currentUserProfile.name;
  }

  if (currentUserAvatar && currentUserProfile.name) {
    currentUserAvatar.textContent = currentUserProfile.name.charAt(0).toUpperCase();
    currentUserAvatar.className = `avatar ${getAvatarClass(currentUserProfile.avatarColor)}`;
  }

  if (currentUserBio) {
    const bioText = currentUserProfile.bio || "Online";
    currentUserBio.replaceChildren();
    const dot = document.createElement("span");
    dot.classList.add("online-dot");
    currentUserBio.appendChild(dot);
    currentUserBio.appendChild(document.createTextNode(` ${bioText}`));
  }
}

// HELPER: PLAY SUBTLE NOTIFICATION CHIME
function playNotificationSound() {
  if (!soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch (error) {
    // Ignore autoplay restrictions before user interaction
  }
}

function startRingtone() {
  stopRingtone();
  if (!soundEnabled) return;
  playNotificationSound();
  ringtoneInterval = setInterval(playNotificationSound, 2200);
}

function stopRingtone() {
  if (ringtoneInterval) {
    clearInterval(ringtoneInterval);
    ringtoneInterval = null;
  }
}

// HELPER: FORMAT TIMER MM:SS
function formatDurationMMSS(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

// HELPER: UPDATE BROWSER TAB TITLE WITH UNREAD COUNT
function updateTabTitle() {
  let totalUnread = 0;
  unreadCounts.forEach(count => {
    totalUnread += count;
  });

  document.title = totalUnread > 0
    ? `(${totalUnread}) Connect - Real-Time Chat`
    : "Connect - Real-Time Chat";
}

// HELPER: FORMAT FILE SIZE
function formatFileSize(bytes) {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// HELPER: FORMAT MESSAGE TIME
function formatTime(dateValue) {
  const date = new Date(dateValue || Date.now());
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

// HELPER: DATE KEY & DIVIDER LABEL
function getDateKey(dateValue) {
  const d = new Date(dateValue || Date.now());
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function formatDateDivider(dateValue) {
  const date = new Date(dateValue || Date.now());
  const now = new Date();

  const isSameDay = (d1, d2) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  if (isSameDay(date, now)) return "Today";

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (isSameDay(date, yesterday)) return "Yesterday";

  const options = date.getFullYear() === now.getFullYear()
    ? { month: "short", day: "numeric" }
    : { month: "short", day: "numeric", year: "numeric" };

  return date.toLocaleDateString([], options);
}

// HELPER: FORMAT LAST SEEN TIMESTAMP
function formatLastSeen(dateValue) {
  if (!dateValue) return "Offline";

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "Offline";

  const now = new Date();
  const diffSeconds = Math.floor((now - date) / 1000);

  if (diffSeconds < 60) return "Last seen just now";

  const isSameDay = (d1, d2) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  if (isSameDay(date, now)) {
    return `Last seen today at ${formatTime(date)}`;
  }

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (isSameDay(date, yesterday)) {
    return `Last seen yesterday at ${formatTime(date)}`;
  }

  const dateOptions =
    date.getFullYear() === now.getFullYear()
      ? { month: "short", day: "numeric" }
      : { month: "short", day: "numeric", year: "numeric" };

  return `Last seen ${date.toLocaleDateString([], dateOptions)} at ${formatTime(date)}`;
}

// HELPER: GET ID
function getId(item) {
  return item?._id?.toString() || item?.id?.toString();
}

// ==========================================
// AUDIO MESSAGE (VOICE NOTE) RECORDING LOGIC
// ==========================================
function stopRecordingTracks() {
  if (recordingTimerInterval) {
    clearInterval(recordingTimerInterval);
    recordingTimerInterval = null;
  }
  if (recordingStream) {
    recordingStream.getTracks().forEach(track => track.stop());
    recordingStream = null;
  }
  mediaRecorder = null;
  audioChunks = [];
  recordingSeconds = 0;
  recordingTimerText.textContent = "00:00";
  audioRecordingBar.classList.add("hidden");
  sendRecordingBtn.disabled = false;
  sendRecordingBtn.textContent = "Send Voice ➤";
}

async function startVoiceRecording() {
  if (!currentConversationId || editingMessageId) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert("Audio recording is not supported in this browser.");
    return;
  }

  try {
    recordingStream = await navigator.mediaDevices.getUserMedia({ audio: true });

    let mimeType = "";
    if (typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported) {
      if (MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) {
        mimeType = "audio/webm;codecs=opus";
      } else if (MediaRecorder.isTypeSupported("audio/webm")) {
        mimeType = "audio/webm";
      } else if (MediaRecorder.isTypeSupported("audio/ogg;codecs=opus")) {
        mimeType = "audio/ogg;codecs=opus";
      } else if (MediaRecorder.isTypeSupported("audio/mp4")) {
        mimeType = "audio/mp4";
      }
    }

    audioChunks = [];
    mediaRecorder = mimeType
      ? new MediaRecorder(recordingStream, { mimeType })
      : new MediaRecorder(recordingStream);

    mediaRecorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        audioChunks.push(event.data);
      }
    };

    mediaRecorder.start();
    recordingSeconds = 0;
    recordingTimerText.textContent = "00:00";
    audioRecordingBar.classList.remove("hidden");
    emojiPicker.classList.add("hidden");

    recordingTimerInterval = setInterval(() => {
      recordingSeconds += 1;
      recordingTimerText.textContent = formatDurationMMSS(recordingSeconds);
      if (recordingSeconds >= 180) {
        sendRecordedAudio();
      }
    }, 1000);
  } catch (error) {
    console.error("Microphone error:", error);
    alert("Could not access microphone. Please allow microphone permission.");
    stopRecordingTracks();
  }
}

function sendRecordedAudio() {
  if (!mediaRecorder || mediaRecorder.state === "inactive") return;

  sendRecordingBtn.disabled = true;
  sendRecordingBtn.textContent = "Sending...";

  const actualMime = mediaRecorder.mimeType || "audio/webm";
  const ext = actualMime.includes("ogg")
    ? ".ogg"
    : actualMime.includes("mp4")
    ? ".m4a"
    : ".webm";

  mediaRecorder.onstop = () => {
    const audioBlob = new Blob(audioChunks, { type: actualMime });
    const reader = new FileReader();

    reader.onload = async () => {
      try {
        const response = await fetch("/api/chat/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileName: `voice-message-${Date.now()}${ext}`,
            mimeType: actualMime,
            dataBase64: reader.result
          })
        });

        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Voice message upload failed.");
        }

        const replyPayload = replyingTo ? { messageId: replyingTo.messageId } : null;
        const visibleToPayload =
          selectedChatType === "group" && selectedAudienceIds.size > 0
            ? Array.from(selectedAudienceIds)
            : [];

        socket.emit(
          "send_message",
          {
            conversationId: currentConversationId,
            text: "",
            replyTo: replyPayload,
            attachment: result.attachment,
            visibleTo: visibleToPayload
          },
          (sendRes) => {
            if (!sendRes || !sendRes.success) {
              alert(sendRes?.message || "Could not send voice message.");
              return;
            }

            clearComposeContext();
            if (selectedChatType === "group" && !audienceKeepSelected?.checked) {
              selectedAudienceIds.clear();
              updateAudienceBarUI();
            }
            if (sendRes.message) {
              displayMessage(sendRes.message);
            }
          }
        );
      } catch (err) {
        console.error("Voice upload error:", err);
        alert(err.message);
      } finally {
        stopRecordingTracks();
      }
    };

    reader.readAsDataURL(audioBlob);
  };

  mediaRecorder.stop();
}

recordAudioButton.addEventListener("click", startVoiceRecording);
cancelRecordingBtn.addEventListener("click", () => {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.onstop = null;
    mediaRecorder.stop();
  }
  stopRecordingTracks();
});
sendRecordingBtn.addEventListener("click", sendRecordedAudio);

// ==========================================
// WEBRTC 1-ON-1 VOICE & VIDEO CALLING LOGIC
// ==========================================
function startCallTimer() {
  stopCallTimer();
  callDurationSeconds = 0;
  activeCallStatusText.textContent = "00:00";
  callTimerInterval = setInterval(() => {
    callDurationSeconds += 1;
    activeCallStatusText.textContent = formatDurationMMSS(callDurationSeconds);
  }, 1000);
}

function stopCallTimer() {
  if (callTimerInterval) {
    clearInterval(callTimerInterval);
    callTimerInterval = null;
  }
}

function cleanupCallResources() {
  stopRingtone();
  stopCallTimer();

  if (peerConnection) {
    peerConnection.onicecandidate = null;
    peerConnection.ontrack = null;
    peerConnection.onconnectionstatechange = null;
    peerConnection.close();
    peerConnection = null;
  }

  if (localMediaStream) {
    localMediaStream.getTracks().forEach(track => track.stop());
    localMediaStream = null;
  }

  remoteVideo.srcObject = null;
  localVideo.srcObject = null;
  localVideo.classList.add("hidden");
  incomingCallModal.classList.add("hidden");
  activeCallModal.classList.add("hidden");

  activeCallPeerId = null;
  activeCallType = null;
  pendingIncomingCall = null;
  iceCandidateQueue = [];
  isMicMuted = false;
  isCameraOff = false;
  toggleMicBtn.textContent = "🎤 Mute";
  toggleMicBtn.classList.remove("active-muted");
  toggleCameraBtn.textContent = "📹 Camera Off";
  toggleCameraBtn.classList.remove("active-muted");
}

function setupActiveCallUI(peerUser, callType, statusLabel) {
  activeCallPeerName.textContent = peerUser?.name || "User";
  activeCallPeerAvatar.textContent = (peerUser?.name || "U").charAt(0).toUpperCase();
  activeCallPeerAvatar.className = `avatar avatar-lg ${getAvatarClass(peerUser?.avatarColor)}`;
  activeCallStatusText.textContent = statusLabel;

  if (callType === "video") {
    remoteVideo.classList.remove("audio-only-hidden");
    localVideo.classList.remove("hidden");
    voiceCallOverlayInfo.classList.add("hidden");
    toggleCameraBtn.classList.remove("hidden");
  } else {
    remoteVideo.classList.add("audio-only-hidden");
    localVideo.classList.add("hidden");
    voiceCallOverlayInfo.classList.remove("hidden");
    toggleCameraBtn.classList.add("hidden");
  }

  activeCallModal.classList.remove("hidden");
}

function createPeerConnection(targetUserId) {
  const pc = new RTCPeerConnection(RTC_CONFIG);

  pc.onicecandidate = (event) => {
    if (event.candidate && targetUserId) {
      socket.emit("call_ice_candidate", {
        toUserId: targetUserId,
        candidate: event.candidate
      });
    }
  };

  pc.ontrack = (event) => {
    if (event.streams && event.streams[0]) {
      remoteVideo.srcObject = event.streams[0];
    }
  };

  pc.onconnectionstatechange = () => {
    if (pc.connectionState === "connected") {
      startCallTimer();
    } else if (
      pc.connectionState === "disconnected" ||
      pc.connectionState === "failed" ||
      pc.connectionState === "closed"
    ) {
      cleanupCallResources();
    }
  };

  return pc;
}

async function flushQueuedIceCandidates() {
  if (!peerConnection || !peerConnection.remoteDescription) return;
  while (iceCandidateQueue.length > 0) {
    const candidate = iceCandidateQueue.shift();
    try {
      await peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
    } catch (err) {
      console.error("ICE candidate error:", err);
    }
  }
}

async function startOutgoingCall(callType) {
  if (selectedChatType !== "user" || !selectedContactId) return;
  if (peerConnection || pendingIncomingCall) {
    alert("You are already in a call.");
    return;
  }

  if (!onlineUserIds.has(selectedContactId)) {
    alert("This contact is currently offline.");
    return;
  }

  const peer = contacts.find(c => getId(c) === selectedContactId);

  try {
    localMediaStream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: callType === "video"
    });

    activeCallPeerId = selectedContactId;
    activeCallType = callType;
    localVideo.srcObject = localMediaStream;
    setupActiveCallUI(peer, callType, "Ringing...");

    peerConnection = createPeerConnection(selectedContactId);
    localMediaStream.getTracks().forEach(track => {
      peerConnection.addTrack(track, localMediaStream);
    });

    const offer = await peerConnection.createOffer();
    await peerConnection.setLocalDescription(offer);

    socket.emit(
      "call_offer",
      {
        toUserId: selectedContactId,
        conversationId: currentConversationId,
        callType,
        offer
      },
      (response) => {
        if (!response || !response.success) {
          alert(response?.message || "Unable to place call.");
          cleanupCallResources();
        }
      }
    );
  } catch (error) {
    console.error("Start call error:", error);
    alert("Unable to access microphone/camera. Please check browser permissions.");
    cleanupCallResources();
  }
}

async function acceptIncomingCall() {
  if (!pendingIncomingCall) return;

  const { fromUser, callType, offer } = pendingIncomingCall;
  stopRingtone();
  incomingCallModal.classList.add("hidden");

  try {
    localMediaStream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: callType === "video"
    });

    activeCallPeerId = getId(fromUser);
    activeCallType = callType;
    pendingIncomingCall = null;
    localVideo.srcObject = localMediaStream;
    setupActiveCallUI(fromUser, callType, "Connecting...");

    peerConnection = createPeerConnection(activeCallPeerId);
    localMediaStream.getTracks().forEach(track => {
      peerConnection.addTrack(track, localMediaStream);
    });

    await peerConnection.setRemoteDescription(new RTCSessionDescription(offer));
    await flushQueuedIceCandidates();

    const answer = await peerConnection.createAnswer();
    await peerConnection.setLocalDescription(answer);

    socket.emit("call_answer", {
      toUserId: activeCallPeerId,
      answer
    });
  } catch (error) {
    console.error("Accept call error:", error);
    alert("Could not access microphone/camera to answer the call.");
    socket.emit("call_reject", {
      toUserId: getId(fromUser),
      reason: "Media permission failed"
    });
    cleanupCallResources();
  }
}

function declineIncomingCall() {
  if (!pendingIncomingCall) return;
  const callerId = getId(pendingIncomingCall.fromUser);
  socket.emit("call_reject", {
    toUserId: callerId,
    reason: "Call declined"
  });
  cleanupCallResources();
}

function endCurrentCall() {
  if (activeCallPeerId) {
    socket.emit("call_end", { toUserId: activeCallPeerId });
  }
  cleanupCallResources();
}

voiceCallButton.addEventListener("click", () => startOutgoingCall("voice"));
videoCallButton.addEventListener("click", () => startOutgoingCall("video"));
acceptCallBtn.addEventListener("click", acceptIncomingCall);
declineCallBtn.addEventListener("click", declineIncomingCall);
endCallBtn.addEventListener("click", endCurrentCall);

toggleMicBtn.addEventListener("click", () => {
  if (!localMediaStream) return;
  isMicMuted = !isMicMuted;
  localMediaStream.getAudioTracks().forEach(track => {
    track.enabled = !isMicMuted;
  });
  toggleMicBtn.textContent = isMicMuted ? "🔇 Unmute" : "🎤 Mute";
  toggleMicBtn.classList.toggle("active-muted", isMicMuted);
});

toggleCameraBtn.addEventListener("click", () => {
  if (!localMediaStream) return;
  isCameraOff = !isCameraOff;
  localMediaStream.getVideoTracks().forEach(track => {
    track.enabled = !isCameraOff;
  });
  toggleCameraBtn.textContent = isCameraOff ? "📷 Camera On" : "📹 Camera Off";
  toggleCameraBtn.classList.toggle("active-muted", isCameraOff);
});

// Socket.IO WebRTC Call Listeners
socket.on("incoming_call", ({ fromUser, conversationId, callType, offer }) => {
  if (peerConnection || pendingIncomingCall) {
    socket.emit("call_reject", {
      toUserId: getId(fromUser),
      reason: "User is busy on another call"
    });
    return;
  }

  pendingIncomingCall = { fromUser, conversationId, callType, offer };
  incomingCallerName.textContent = fromUser?.name || "Unknown Caller";
  incomingCallerAvatar.textContent = (fromUser?.name || "U").charAt(0).toUpperCase();
  incomingCallerAvatar.className = `avatar avatar-lg call-ring-pulse ${getAvatarClass(fromUser?.avatarColor)}`;
  incomingCallTypeLabel.textContent =
    callType === "video" ? "Incoming Video Call..." : "Incoming Voice Call...";

  incomingCallModal.classList.remove("hidden");
  startRingtone();
});

socket.on("call_answered", async ({ answer }) => {
  if (!peerConnection || !answer) return;
  try {
    await peerConnection.setRemoteDescription(new RTCSessionDescription(answer));
    await flushQueuedIceCandidates();
    startCallTimer();
  } catch (error) {
    console.error("Error setting remote answer:", error);
  }
});

socket.on("call_ice_candidate", async ({ candidate }) => {
  if (!candidate) return;
  if (peerConnection && peerConnection.remoteDescription) {
    try {
      await peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
    } catch (error) {
      console.error("Add ICE candidate error:", error);
    }
  } else {
    iceCandidateQueue.push(candidate);
  }
});

socket.on("call_rejected", ({ reason }) => {
  alert(reason || "Call was declined.");
  cleanupCallResources();
});

socket.on("call_ended", () => {
  cleanupCallResources();
});

// ==========================================
// SELECTIVE GROUP AUDIENCE HELPERS
// ==========================================
function getOtherGroupMembers() {
  if (selectedChatType !== "group" || !currentConversationId) return [];
  const activeGroup = groups.find(g => getId(g) === currentConversationId);
  if (!activeGroup) return [];
  return (activeGroup.participants || []).filter(p => getId(p) !== currentUserId);
}

function updateAudienceBarUI() {
  if (selectedChatType !== "group" || !currentConversationId) {
    audienceBar.classList.add("hidden");
    return;
  }

  audienceBar.classList.remove("hidden");
  const otherMembers = getOtherGroupMembers();

  const validOtherIds = new Set(otherMembers.map(m => getId(m)));
  Array.from(selectedAudienceIds).forEach(id => {
    if (!validOtherIds.has(id)) selectedAudienceIds.delete(id);
  });

  if (selectedAudienceIds.size === 0 || selectedAudienceIds.size >= otherMembers.length) {
    selectedAudienceIds.clear();
    audienceToggleBtn.textContent = "👁 Visible to: Everyone";
    audienceToggleBtn.classList.remove("restricted");
    audienceResetBtn.classList.add("hidden");
  } else {
    const selectedNames = otherMembers
      .filter(m => selectedAudienceIds.has(getId(m)))
      .map(m => m.name);

    const summary =
      selectedNames.length <= 2
        ? selectedNames.join(", ")
        : `${selectedNames.length} of ${otherMembers.length} members`;

    audienceToggleBtn.textContent = `🔒 Visible to: ${summary}`;
    audienceToggleBtn.classList.add("restricted");
    audienceResetBtn.classList.remove("hidden");
  }
}

function updateAudienceModalSummary() {
  const otherMembers = getOtherGroupMembers();
  const checkedCount = audienceMemberChecklist.querySelectorAll(
    'input[type="checkbox"]:checked'
  ).length;

  if (checkedCount === 0 || checkedCount === otherMembers.length) {
    audienceSelectionSummary.textContent =
      "Message will be visible to everyone in this group.";
  } else {
    audienceSelectionSummary.textContent = `Private to ${checkedCount} selected member${checkedCount > 1 ? "s" : ""} (+ You).`;
  }
}

function openAudienceModal() {
  if (selectedChatType !== "group" || !currentConversationId) return;
  const otherMembers = getOtherGroupMembers();
  audienceMemberChecklist.replaceChildren();

  const selectAllByDefault = selectedAudienceIds.size === 0;

  otherMembers.forEach(member => {
    const uid = getId(member);
    const label = document.createElement("label");
    label.classList.add("member-checkbox-item");

    const left = document.createElement("div");
    left.classList.add("member-checkbox-left");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = uid;
    checkbox.checked = selectAllByDefault || selectedAudienceIds.has(uid);
    checkbox.addEventListener("change", updateAudienceModalSummary);

    const nameSpan = document.createElement("span");
    nameSpan.textContent = member.name;

    left.appendChild(checkbox);
    left.appendChild(nameSpan);

    const dot = document.createElement("span");
    dot.classList.add("status-dot");
    if (!onlineUserIds.has(uid)) dot.classList.add("offline");

    label.appendChild(left);
    label.appendChild(dot);
    audienceMemberChecklist.appendChild(label);
  });

  updateAudienceModalSummary();
  audienceModal.classList.remove("hidden");
}

function closeAudienceModalFn() {
  audienceModal.classList.add("hidden");
}

audienceToggleBtn.addEventListener("click", openAudienceModal);
closeAudienceModal.addEventListener("click", closeAudienceModalFn);
cancelAudienceBtn.addEventListener("click", closeAudienceModalFn);

audienceResetBtn.addEventListener("click", () => {
  selectedAudienceIds.clear();
  updateAudienceBarUI();
});

audienceSelectAllBtn.addEventListener("click", () => {
  audienceMemberChecklist.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.checked = true;
  });
  updateAudienceModalSummary();
});

audienceClearBtn.addEventListener("click", () => {
  audienceMemberChecklist.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.checked = false;
  });
  updateAudienceModalSummary();
});

applyAudienceBtn.addEventListener("click", () => {
  const otherMembers = getOtherGroupMembers();
  const checkedBoxes = Array.from(
    audienceMemberChecklist.querySelectorAll('input[type="checkbox"]:checked')
  );

  selectedAudienceIds.clear();

  if (checkedBoxes.length > 0 && checkedBoxes.length < otherMembers.length) {
    checkedBoxes.forEach(cb => selectedAudienceIds.add(cb.value));
  }

  updateAudienceBarUI();
  closeAudienceModalFn();
  messageInput.focus();
});

// HELPER: APPLY DELIVERY / READ RECEIPT ICON & CLASS
function applyReceiptStatus(statusElement, status) {
  if (!statusElement) return;

  statusElement.classList.remove("status-sent", "status-delivered", "status-read");

  if (status === "read") {
    statusElement.textContent = "✓✓";
    statusElement.title = "Read";
    statusElement.classList.add("status-read");
  } else if (status === "delivered") {
    statusElement.textContent = "✓✓";
    statusElement.title = "Delivered";
    statusElement.classList.add("status-delivered");
  } else {
    statusElement.textContent = "✓";
    statusElement.title = "Sent";
    statusElement.classList.add("status-sent");
  }
}

// HELPER: UPDATE CHAT HEADER STATUS
function updateChatHeaderStatus() {
  if (!selectedChatKey) {
    chatStatus.textContent = "Select a chat to start messaging";
    return;
  }

  if (remoteTypingLabel) {
    chatStatus.innerHTML = `<span class="typing-indicator">${remoteTypingLabel}</span>`;
    return;
  }

  if (selectedChatType === "group") {
    const activeGroup = groups.find(g => getId(g) === currentConversationId);
    const count = activeGroup?.participants?.length || 0;
    const onlineCount = (activeGroup?.participants || []).filter(p =>
      onlineUserIds.has(getId(p))
    ).length;
    chatStatus.innerHTML = `<span class="online-dot"></span> ${count} members · ${onlineCount} online`;
    return;
  }

  const contact = contacts.find(u => getId(u) === selectedContactId);
  const isOnline = onlineUserIds.has(selectedContactId);
  chatStatus.replaceChildren();

  const dot = document.createElement("span");
  dot.classList.add(isOnline ? "online-dot" : "offline-dot");
  chatStatus.appendChild(dot);

  const presenceText = isOnline
    ? " Online"
    : ` ${formatLastSeen(userLastSeen.get(selectedContactId))}`;
  const bioSuffix = contact?.bio ? ` · ${contact.bio}` : "";
  chatStatus.appendChild(document.createTextNode(`${presenceText}${bioSuffix}`));
}

// HELPER: STOP LOCAL TYPING EMISSION
function emitStopTyping() {
  if (typingTimeout) {
    clearTimeout(typingTimeout);
    typingTimeout = null;
  }

  if (isTyping && currentConversationId && socket.connected) {
    socket.emit("stop_typing", { conversationId: currentConversationId });
  }

  isTyping = false;
}

// HELPER: CLEAR REPLY / EDIT MODE
function clearComposeContext() {
  replyingTo = null;
  editingMessageId = null;
  composeContextBar.classList.add("hidden");
  composeContextLabel.textContent = "";
  composeContextText.textContent = "";
  sendButton.textContent = "Send ➤";
}

function clearPendingAttachment() {
  pendingAttachment = null;
  fileInput.value = "";
  attachmentPreviewContent.replaceChildren();
  attachmentPreviewBar.classList.add("hidden");
}

function showPendingAttachment(attachment) {
  pendingAttachment = attachment;
  attachmentPreviewContent.replaceChildren();

  if (attachment.isImage) {
    const img = document.createElement("img");
    img.src = attachment.url;
    img.alt = attachment.fileName;
    img.classList.add("attachment-thumb");
    attachmentPreviewContent.appendChild(img);
  } else {
    const icon = document.createElement("span");
    icon.classList.add("attachment-file-badge");
    icon.textContent = attachment.isAudio ? "🎤" : "📄";
    attachmentPreviewContent.appendChild(icon);
  }

  const details = document.createElement("div");
  details.classList.add("attachment-preview-details");

  const nameSpan = document.createElement("strong");
  nameSpan.textContent = attachment.fileName;

  const sizeSpan = document.createElement("span");
  sizeSpan.textContent = formatFileSize(attachment.size);

  details.appendChild(nameSpan);
  details.appendChild(sizeSpan);
  attachmentPreviewContent.appendChild(details);

  attachmentPreviewBar.classList.remove("hidden");
}

function startReplyToMessage(messageData) {
  if (!messageData || messageData.isDeleted) return;
  editingMessageId = null;

  const senderId = getId(messageData.sender) || messageData.sender?.toString();
  const senderName = senderId === currentUserId
    ? "You"
    : (messageData.sender?.name || chatName.textContent || "User");

  let previewText = messageData.text;
  if (!previewText && messageData.attachment) {
    if (messageData.attachment.isAudio || messageData.attachment.mimeType?.startsWith("audio/")) {
      previewText = "🎤 Voice message";
    } else if (messageData.attachment.isImage) {
      previewText = `📷 Photo: ${messageData.attachment.fileName}`;
    } else {
      previewText = `📎 File: ${messageData.attachment.fileName}`;
    }
  }

  if (
    selectedChatType === "group" &&
    Array.isArray(messageData.visibleTo) &&
    messageData.visibleTo.length > 0
  ) {
    selectedAudienceIds.clear();
    messageData.visibleTo.forEach(u => {
      const uid = getId(u) || u.toString();
      if (uid !== currentUserId) {
        selectedAudienceIds.add(uid);
      }
    });
    updateAudienceBarUI();
  }

  replyingTo = {
    messageId: messageData._id.toString(),
    senderName,
    text: previewText
  };

  composeContextLabel.textContent = `Replying to ${senderName}`;
  composeContextText.textContent = previewText;
  composeContextBar.classList.remove("hidden");
  sendButton.textContent = "Send ➤";
  messageInput.focus();
}

function startEditMessage(messageData) {
  if (!messageData || messageData.isDeleted || !messageData.text) return;
  replyingTo = null;
  clearPendingAttachment();
  editingMessageId = messageData._id.toString();

  composeContextLabel.textContent = "Editing message";
  composeContextText.textContent = messageData.text;
  composeContextBar.classList.remove("hidden");

  messageInput.value = messageData.text;
  sendButton.textContent = "Save ✓";
  messageInput.focus();
}

// IN-CHAT SEARCH HELPERS
function renderTextWithHighlight(element, fullText, query) {
  element.replaceChildren();
  if (!query) {
    element.textContent = fullText;
    return [];
  }

  const lowerText = fullText.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const createdMarks = [];
  let cursor = 0;

  while (cursor < fullText.length) {
    const matchIndex = lowerText.indexOf(lowerQuery, cursor);
    if (matchIndex === -1) {
      element.appendChild(document.createTextNode(fullText.slice(cursor)));
      break;
    }

    if (matchIndex > cursor) {
      element.appendChild(document.createTextNode(fullText.slice(cursor, matchIndex)));
    }

    const mark = document.createElement("mark");
    mark.classList.add("search-match");
    mark.textContent = fullText.slice(matchIndex, matchIndex + query.length);
    element.appendChild(mark);
    createdMarks.push(mark);

    cursor = matchIndex + query.length;
  }

  return createdMarks;
}

function updateActiveSearchMatch(newIndex) {
  searchMatches.forEach(m => m.classList.remove("active-match"));

  if (searchMatches.length === 0) {
    activeMatchIndex = -1;
    searchMatchCounter.textContent = "0 of 0";
    return;
  }

  activeMatchIndex =
    ((newIndex % searchMatches.length) + searchMatches.length) % searchMatches.length;

  const activeEl = searchMatches[activeMatchIndex];
  activeEl.classList.add("active-match");
  activeEl.scrollIntoView({ behavior: "smooth", block: "center" });
  searchMatchCounter.textContent = `${activeMatchIndex + 1} of ${searchMatches.length}`;
}

function runInChatSearch() {
  const query = inChatSearchInput.value.trim();
  searchMatches = [];
  activeMatchIndex = -1;

  messages.querySelectorAll(".message").forEach((msgEl) => {
    const msgId = msgEl.dataset.messageId;
    const cached = msgId ? messageCache.get(msgId) : null;
    const textEl = msgEl.querySelector(".message-text");
    if (!textEl) return;

    const rawText = cached
      ? (cached.isDeleted ? "🚫 This message was deleted" : cached.text || "")
      : textEl.textContent;

    if (!query || cached?.isDeleted || !rawText) {
      textEl.textContent = rawText;
      return;
    }

    const marks = renderTextWithHighlight(textEl, rawText, query);
    searchMatches.push(...marks);
  });

  if (searchMatches.length > 0) {
    updateActiveSearchMatch(searchMatches.length - 1);
  } else {
    searchMatchCounter.textContent = "0 of 0";
  }
}

function closeInChatSearch() {
  inChatSearchBar.classList.add("hidden");
  inChatSearchInput.value = "";
  searchMatches = [];
  activeMatchIndex = -1;
  searchMatchCounter.textContent = "0 of 0";

  messages.querySelectorAll(".message").forEach((msgEl) => {
    const msgId = msgEl.dataset.messageId;
    const cached = msgId ? messageCache.get(msgId) : null;
    const textEl = msgEl.querySelector(".message-text");
    if (!textEl || !cached) return;
    textEl.textContent = cached.isDeleted
      ? "🚫 This message was deleted"
      : (cached.text || "");
  });
}

// IMAGE LIGHTBOX
function openImageLightbox(url, fileName) {
  lightboxImage.src = url;
  lightboxFileName.textContent = fileName || "Image";
  lightboxDownloadLink.href = url;
  lightboxDownloadLink.download = fileName || "image";
  imageLightboxModal.classList.remove("hidden");
}

function closeImageLightbox() {
  imageLightboxModal.classList.add("hidden");
  lightboxImage.src = "";
}

// BUILD EMOJI PICKER
function initEmojiPicker() {
  emojiPicker.replaceChildren();
  PICKER_EMOJIS.forEach(emoji => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.classList.add("emoji-item-btn");
    btn.textContent = emoji;
    btn.addEventListener("click", () => {
      if (messageInput.disabled) return;
      const start = messageInput.selectionStart ?? messageInput.value.length;
      const end = messageInput.selectionEnd ?? messageInput.value.length;
      messageInput.value =
        messageInput.value.slice(0, start) + emoji + messageInput.value.slice(end);
      messageInput.focus();
      const cursor = start + emoji.length;
      messageInput.setSelectionRange(cursor, cursor);
      messageInput.dispatchEvent(new Event("input"));
    });
    emojiPicker.appendChild(btn);
  });
}

// PROFILE & TRUSTED DEVICES MODAL LOGIC
function renderTrustedDevices() {
  if (!trustedDevicesList) return;
  trustedDevicesList.replaceChildren();

  const devices = currentUserProfile?.trustedDevices || [];
  const currentLocalDeviceId = localStorage.getItem("connect_device_id");

  if (devices.length === 0) {
    const empty = document.createElement("p");
    empty.className = "profile-email-note";
    empty.textContent = "No trusted devices saved yet.";
    trustedDevicesList.appendChild(empty);
    return;
  }

  devices.forEach((device) => {
    const row = document.createElement("div");
    row.className = "trusted-device-row";

    const info = document.createElement("div");
    info.className = "trusted-device-info";

    const title = document.createElement("strong");
    const isThisDevice = device.deviceId === currentLocalDeviceId;
    title.textContent = isThisDevice
      ? `${device.deviceName} (This device)`
      : device.deviceName;

    const sub = document.createElement("span");
    const usedDate = device.lastUsedAt
      ? new Date(device.lastUsedAt).toLocaleDateString([], {
          month: "short",
          day: "numeric",
          year: "numeric"
        })
      : "Recently";
    sub.textContent = `Last verified: ${usedDate}`;

    info.appendChild(title);
    info.appendChild(sub);
    row.appendChild(info);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-member-btn";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", async () => {
      if (!confirm(`Remove "${device.deviceName}" from trusted devices? Next login on it will require an OTP.`)) {
        return;
      }
      try {
        const res = await fetch(`/api/auth/devices/${encodeURIComponent(device.deviceId)}`, {
          method: "DELETE"
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Unable to remove device.");
        currentUserProfile = data.user;
        renderTrustedDevices();
      } catch (err) {
        alert(err.message);
      }
    });

    row.appendChild(removeBtn);
    trustedDevicesList.appendChild(row);
  });
}

function updateProfileModalPreview() {
  const previewName = profileNameInput.value.trim() || "U";
  profileAvatarPreview.textContent = previewName.charAt(0).toUpperCase();
  profileAvatarPreview.className = `avatar avatar-lg ${getAvatarClass(selectedAvatarColor)}`;

  avatarColorSwatches.querySelectorAll(".color-swatch-btn").forEach(btn => {
    btn.classList.toggle("selected", btn.dataset.color === selectedAvatarColor);
  });
}

function openProfileModal() {
  if (!currentUserProfile) return;
  profileModalMessage.textContent = "";
  profileModalMessage.className = "modal-error-text";

  profileNameInput.value = currentUserProfile.name || "";
  profileBioInput.value = currentUserProfile.bio || "";
  if (profilePhoneDisplay) {
    profilePhoneDisplay.textContent = currentUserProfile.phone || "Not set";
  }
  currentPasswordInput.value = "";
  newPasswordInput.value = "";
  selectedAvatarColor = currentUserProfile.avatarColor || "orange";

  renderTrustedDevices();
  updateProfileModalPreview();
  profileModal.classList.remove("hidden");
  profileNameInput.focus();
}

function closeProfileModalFn() {
  profileModal.classList.add("hidden");
}

sidebarProfileCard.addEventListener("click", openProfileModal);
closeProfileModal.addEventListener("click", closeProfileModalFn);
cancelProfileBtn.addEventListener("click", closeProfileModalFn);

profileNameInput.addEventListener("input", updateProfileModalPreview);

avatarColorSwatches.addEventListener("click", (e) => {
  const swatch = e.target.closest(".color-swatch-btn");
  if (!swatch) return;
  selectedAvatarColor = swatch.dataset.color;
  updateProfileModalPreview();
});

profileForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  profileModalMessage.textContent = "";
  profileModalMessage.className = "modal-error-text";

  const name = profileNameInput.value.trim();
  const bio = profileBioInput.value.trim();
  const currentPassword = currentPasswordInput.value;
  const newPassword = newPasswordInput.value;

  if (name.length < 2) {
    profileModalMessage.textContent = "Display name must be at least 2 characters.";
    return;
  }

  saveProfileBtn.disabled = true;
  saveProfileBtn.textContent = "Saving...";

  try {
    const response = await fetch("/api/auth/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        bio,
        avatarColor: selectedAvatarColor,
        currentPassword,
        newPassword
      })
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || "Unable to update profile.");
    }

    currentUserProfile = result.user;
    renderCurrentUserSidebar();

    profileModalMessage.className = "modal-success-text";
    profileModalMessage.textContent = "Profile updated successfully!";
    currentPasswordInput.value = "";
    newPasswordInput.value = "";

    setTimeout(() => {
      closeProfileModalFn();
    }, 750);
  } catch (error) {
    profileModalMessage.textContent = error.message;
  } finally {
    saveProfileBtn.disabled = false;
    saveProfileBtn.textContent = "Save Changes";
  }
});

// LOAD LOGGED-IN USER
async function loadCurrentUser() {
  try {
    const response = await fetch("/api/auth/me");

    if (!response.ok) {
      window.location.href = "/login";
      return false;
    }

    const result = await response.json();
    currentUserProfile = result.user;
    currentUserId = getId(result.user);
    selectedAvatarColor = result.user.avatarColor || "orange";

    renderCurrentUserSidebar();
    return true;
  } catch (error) {
    console.error("Unable to load user:", error);
    window.location.href = "/login";
    return false;
  }
}

// LOAD CONTACTS & GROUPS FROM DATABASE
async function loadChats() {
  try {
    const response = await fetch("/api/chat/users");

    if (!response.ok) {
      throw new Error("Unable to load chats");
    }

    const result = await response.json();
    contacts = result.users || [];
    groups = result.groups || [];

    pinnedChatKeys.clear();
    (result.pinnedContacts || []).forEach(id =>
      pinnedChatKeys.add(`user:${id.toString()}`)
    );
    (result.pinnedGroups || []).forEach(id =>
      pinnedChatKeys.add(`group:${id.toString()}`)
    );

    contacts.forEach(user => {
      const id = getId(user);
      if (!id) return;
      const key = `user:${id}`;

      if (user.isPinned) pinnedChatKeys.add(key);
      if (user.lastSeen) userLastSeen.set(id, user.lastSeen);

      if (typeof user.unreadCount === "number" && user.unreadCount > 0) {
        unreadCounts.set(key, user.unreadCount);
      } else {
        unreadCounts.delete(key);
      }

      if (user.lastMessage) {
        lastMessages.set(key, {
          text: user.lastMessage.text,
          isOwn: Boolean(user.lastMessage.isOwn),
          createdAt: user.lastMessage.createdAt || user.lastActivityAt
        });
      }
    });

    groups.forEach(group => {
      const id = getId(group);
      if (!id) return;
      const key = `group:${id}`;

      if (group.isPinned) pinnedChatKeys.add(key);

      if (typeof group.unreadCount === "number" && group.unreadCount > 0) {
        unreadCounts.set(key, group.unreadCount);
      } else {
        unreadCounts.delete(key);
      }

      if (group.lastMessage) {
        lastMessages.set(key, {
          text: group.lastMessage.text,
          isOwn: Boolean(group.lastMessage.isOwn),
          createdAt: group.lastMessage.createdAt || group.lastActivityAt
        });
      }
    });

    updateTabTitle();
    renderChatList();
    updateChatHeaderStatus();
  } catch (error) {
    console.error("Chat list loading error:", error);
    contactList.textContent = "Unable to load chats.";
  }
}

// TOGGLE PIN / UNPIN FOR CONTACT OR GROUP
async function togglePinChat(chatType, targetId) {
  try {
    const endpoint =
      chatType === "group"
        ? `/api/chat/groups/${targetId}/pin`
        : `/api/chat/users/${targetId}/pin`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || "Unable to update pin");
    }

    const key = `${chatType}:${targetId}`;
    if (result.isPinned) {
      pinnedChatKeys.add(key);
    } else {
      pinnedChatKeys.delete(key);
    }

    renderChatList();
  } catch (error) {
    console.error("Pin error:", error);
  }
}

// RENDER COMBINED CONTACTS + GROUPS SIDEBAR
function renderChatList() {
  contactList.replaceChildren();

  const searchValue = searchInput.value.toLowerCase();

  const combinedItems = [
    ...groups.map(group => {
      const id = getId(group);
      return {
        type: "group",
        id,
        key: `group:${id}`,
        title: group.groupName,
        isOnline: (group.participants || []).some(p =>
          onlineUserIds.has(getId(p))
        ),
        memberCount: group.participants?.length || 0,
        avatarColor: "green",
        bio: "",
        raw: group
      };
    }),
    ...contacts.map(user => {
      const id = getId(user);
      return {
        type: "user",
        id,
        key: `user:${id}`,
        title: user.name,
        isOnline: onlineUserIds.has(id),
        memberCount: 0,
        avatarColor: user.avatarColor || "purple",
        bio: user.bio || "",
        raw: user
      };
    })
  ];

  const filteredItems = combinedItems
    .filter(item => item.title.toLowerCase().includes(searchValue))
    .sort((a, b) => {
      const pinA = pinnedChatKeys.has(a.key) ? 1 : 0;
      const pinB = pinnedChatKeys.has(b.key) ? 1 : 0;
      if (pinA !== pinB) return pinB - pinA;

      const timeA = lastMessages.get(a.key)?.createdAt
        ? new Date(lastMessages.get(a.key).createdAt).getTime()
        : 0;
      const timeB = lastMessages.get(b.key)?.createdAt
        ? new Date(lastMessages.get(b.key).createdAt).getTime()
        : 0;
      if (timeA !== timeB) return timeB - timeA;

      return a.title.localeCompare(b.title);
    });

  if (filteredItems.length === 0) {
    contactList.textContent = "No chats found.";
    return;
  }

  filteredItems.forEach(item => {
    const isPinned = pinnedChatKeys.has(item.key);
    const unreadCount = unreadCounts.get(item.key) || 0;
    const lastMsg = lastMessages.get(item.key);

    const row = document.createElement("div");
    row.classList.add("contact");
    if (item.key === selectedChatKey) row.classList.add("active");
    if (isPinned) row.classList.add("pinned-contact");

    row.dataset.chatType = item.type;
    row.dataset.targetId = item.id;

    const avatar = document.createElement("div");
    avatar.classList.add("avatar", getAvatarClass(item.avatarColor));
    avatar.textContent =
      item.type === "group" ? "👥" : item.title.charAt(0).toUpperCase();

    const info = document.createElement("div");
    info.classList.add("contact-info");

    const nameRow = document.createElement("div");
    nameRow.classList.add("contact-name-row");

    const name = document.createElement("h3");
    name.textContent = item.title;
    nameRow.appendChild(name);

    if (isPinned) {
      const pinTag = document.createElement("span");
      pinTag.classList.add("pinned-indicator");
      pinTag.title = "Pinned chat";
      pinTag.textContent = "📌";
      nameRow.appendChild(pinTag);
    }

    const preview = document.createElement("p");
    if (lastMsg) {
      preview.textContent = `${lastMsg.isOwn ? "You: " : ""}${lastMsg.text}`;
      if (unreadCount > 0) {
        preview.classList.add("unread-preview");
      }
    } else if (item.type === "group") {
      preview.textContent = `${item.memberCount} members`;
    } else if (item.bio) {
      preview.textContent = item.bio;
    } else if (item.isOnline) {
      preview.textContent = "Online";
    } else {
      preview.textContent = formatLastSeen(userLastSeen.get(item.id));
    }

    info.appendChild(nameRow);
    info.appendChild(preview);

    const meta = document.createElement("div");
    meta.classList.add("contact-meta");

    const metaTopRow = document.createElement("div");
    metaTopRow.classList.add("contact-meta-top");

    const pinBtn = document.createElement("button");
    pinBtn.type = "button";
    pinBtn.classList.add("pin-contact-btn");
    if (isPinned) pinBtn.classList.add("active-pin");
    pinBtn.title = isPinned ? "Unpin chat" : "Pin chat";
    pinBtn.textContent = "📌";
    pinBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePinChat(item.type, item.id);
    });

    const statusDot = document.createElement("span");
    statusDot.classList.add("status-dot");
    if (!item.isOnline) {
      statusDot.classList.add("offline");
    }

    metaTopRow.appendChild(pinBtn);
    metaTopRow.appendChild(statusDot);
    meta.appendChild(metaTopRow);

    if (unreadCount > 0) {
      const badge = document.createElement("span");
      badge.classList.add("unread-badge");
      badge.textContent = unreadCount > 99 ? "99+" : unreadCount;
      meta.appendChild(badge);
    }

    row.appendChild(avatar);
    row.appendChild(info);
    row.appendChild(meta);

    contactList.appendChild(row);
  });
}

// OPEN CONVERSATION (1-ON-1 OR GROUP)
async function openChatItem(chatType, targetId) {
  try {
    emitStopTyping();
    stopRecordingTracks();
    clearComposeContext();
    clearPendingAttachment();
    closeInChatSearch();
    selectedAudienceIds.clear();
    emojiPicker.classList.add("hidden");
    remoteTypingLabel = null;

    selectedChatType = chatType;
    selectedChatKey = `${chatType}:${targetId}`;
    displayedMessageIds.clear();
    messageCache.clear();
    lastRenderedDateKey = null;
    unreadCounts.delete(selectedChatKey);
    updateTabTitle();

    messages.replaceChildren();
    messageInput.value = "";
    messageInput.disabled = true;
    sendButton.disabled = true;
    emojiToggleButton.disabled = true;
    attachFileButton.disabled = true;
    recordAudioButton.disabled = true;

    if (chatType === "group") {
      const group = groups.find(g => getId(g) === targetId);
      if (!group) return;

      selectedContactId = null;
      currentConversationId = targetId;

      chatName.textContent = group.groupName;
      chatAvatar.textContent = "👥";
      chatAvatar.className = "avatar avatar-green";
      voiceCallButton.classList.add("hidden");
      videoCallButton.classList.add("hidden");
      groupInfoButton.classList.remove("hidden");
      inChatSearchToggle.classList.remove("hidden");
      clearChatButton.classList.remove("hidden");
      updateAudienceBarUI();
    } else {
      const selectedUser = contacts.find(u => getId(u) === targetId);
      if (!selectedUser) return;

      selectedContactId = targetId;
      currentConversationId = null;

      chatName.textContent = selectedUser.name;
      chatAvatar.textContent = selectedUser.name.charAt(0).toUpperCase();
      chatAvatar.className = `avatar ${getAvatarClass(selectedUser.avatarColor)}`;
      voiceCallButton.classList.remove("hidden");
      videoCallButton.classList.remove("hidden");
      groupInfoButton.classList.add("hidden");
      inChatSearchToggle.classList.remove("hidden");
      clearChatButton.classList.remove("hidden");
      audienceBar.classList.add("hidden");

      const response = await fetch("/api/chat/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipientId: targetId })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to open conversation");
      }

      currentConversationId = result.conversation._id;
    }

    renderChatList();
    updateChatHeaderStatus();

    await loadMessages(currentConversationId, selectedChatKey);
    messageInput.disabled = false;
    sendButton.disabled = false;
    emojiToggleButton.disabled = false;
    attachFileButton.disabled = false;
    recordAudioButton.disabled = false;
    messageInput.focus();

    if (socket.connected) {
      socket.emit(
        "join_conversation",
        { conversationId: currentConversationId },
        (joinResult) => {
          if (!joinResult || !joinResult.success) return;
          socket.emit("mark_messages_read", {
            conversationId: currentConversationId
          });
        }
      );
    }
  } catch (error) {
    console.error("Open chat error:", error);
    alert(error.message);
  }
}

// LOAD MESSAGE HISTORY
async function loadMessages(conversationId, chatKey) {
  try {
    const response = await fetch(
      `/api/chat/conversations/${conversationId}/messages`
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to load messages");
    }

    messages.replaceChildren();
    displayedMessageIds.clear();
    messageCache.clear();
    lastRenderedDateKey = null;

    const loadedMessages = result.messages || [];

    loadedMessages.forEach(message => {
      displayMessage(message);
    });

    if (chatKey) {
      if (loadedMessages.length > 0) {
        const latest = loadedMessages[loadedMessages.length - 1];
        const latestSenderId =
          latest.sender?._id?.toString() || latest.sender?.toString();
        const isOwn = latestSenderId === currentUserId;

        let previewText = latest.text || "";
        if (latest.isDeleted) {
          previewText = "This message was deleted";
        } else if (!previewText && latest.attachment) {
          if (latest.attachment.isAudio || latest.attachment.mimeType?.startsWith("audio/")) {
            previewText = "🎤 Voice message";
          } else if (latest.attachment.isImage) {
            previewText = `📷 Photo: ${latest.attachment.fileName}`;
          } else {
            previewText = `📎 File: ${latest.attachment.fileName}`;
          }
        }

        const lockTag =
          selectedChatType === "group" &&
          Array.isArray(latest.visibleTo) &&
          latest.visibleTo.length > 0
            ? "🔒 "
            : "";

        const senderPrefix =
          selectedChatType === "group" && !isOwn && latest.sender?.name
            ? `${latest.sender.name}: `
            : "";

        lastMessages.set(chatKey, {
          text: `${lockTag}${senderPrefix}${previewText}`,
          isOwn,
          createdAt: latest.createdAt
        });
      } else {
        lastMessages.delete(chatKey);
      }
      renderChatList();
    }
  } catch (error) {
    console.error("Message history error:", error);
    alert("Unable to load previous messages.");
  }
}

// RENDER REACTION PILLS
function renderReactionsBar(reactionsContainer, messageId, reactions) {
  reactionsContainer.replaceChildren();
  if (!Array.isArray(reactions) || reactions.length === 0) return;

  const grouped = new Map();
  reactions.forEach((r) => {
    const emoji = r.emoji;
    const reactorId = r.user?._id?.toString() || r.user?.toString();
    if (!grouped.has(emoji)) {
      grouped.set(emoji, { count: 0, reactedByMe: false });
    }
    const entry = grouped.get(emoji);
    entry.count += 1;
    if (reactorId === currentUserId) {
      entry.reactedByMe = true;
    }
  });

  grouped.forEach(({ count, reactedByMe }, emoji) => {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.classList.add("reaction-pill");
    if (reactedByMe) {
      pill.classList.add("reacted-by-me");
    }
    pill.textContent = count > 1 ? `${emoji} ${count}` : emoji;
    pill.addEventListener("click", () => {
      if (!currentConversationId || !socket.connected) return;
      socket.emit("toggle_reaction", {
        conversationId: currentConversationId,
        messageId,
        emoji
      });
    });
    reactionsContainer.appendChild(pill);
  });
}

// DISPLAY A MESSAGE
function displayMessage(messageData) {
  const messageId = messageData._id?.toString();
  if (messageId) {
    if (displayedMessageIds.has(messageId)) {
      return;
    }
    displayedMessageIds.add(messageId);
    messageCache.set(messageId, messageData);
  }

  const dateKey = getDateKey(messageData.createdAt);
  if (dateKey !== lastRenderedDateKey) {
    const divider = document.createElement("div");
    divider.classList.add("date-label");
    const labelSpan = document.createElement("span");
    labelSpan.textContent = formatDateDivider(messageData.createdAt);
    divider.appendChild(labelSpan);
    messages.appendChild(divider);
    lastRenderedDateKey = dateKey;
  }

  const senderId = messageData.sender?._id?.toString()
    || messageData.sender?.toString();

  const isSentByMe = senderId === currentUserId;
  const messageType = isSentByMe ? "sent" : "received";

  const messageElement = document.createElement("div");
  messageElement.classList.add("message", messageType);
  if (messageId) {
    messageElement.dataset.messageId = messageId;
  }

  const rowWrapper = document.createElement("div");
  rowWrapper.classList.add("message-row");

  const bubble = document.createElement("div");
  bubble.classList.add("message-bubble");
  if (messageData.isDeleted) {
    bubble.classList.add("deleted-bubble");
  }

  // Selective Group Visibility Badge
  if (
    selectedChatType === "group" &&
    Array.isArray(messageData.visibleTo) &&
    messageData.visibleTo.length > 0 &&
    !messageData.isDeleted
  ) {
    const activeGroup = groups.find(g => getId(g) === currentConversationId);
    const participantNameMap = new Map(
      (activeGroup?.participants || []).map(p => [getId(p), p.name])
    );

    const visibleNames = messageData.visibleTo.map(u => {
      const uid = getId(u) || u.toString();
      if (uid === currentUserId) return "You";
      return u?.name || participantNameMap.get(uid) || "Member";
    });

    const otherVisibleNames = visibleNames.filter(n => n !== "You");
    const lockBadge = document.createElement("div");
    lockBadge.classList.add("private-audience-badge");
    lockBadge.title = `Visible only to: ${visibleNames.join(", ")}`;
    lockBadge.textContent =
      otherVisibleNames.length <= 2
        ? `🔒 Private to ${otherVisibleNames.join(", ")}`
        : `🔒 Private to ${otherVisibleNames.length} members`;

    bubble.appendChild(lockBadge);
  }

  if (selectedChatType === "group" && !isSentByMe && !messageData.isDeleted) {
    const groupSenderLabel = document.createElement("span");
    groupSenderLabel.classList.add("group-sender-name");
    groupSenderLabel.textContent = messageData.sender?.name || "Member";
    bubble.appendChild(groupSenderLabel);
  }

  if (messageData.replyTo && messageData.replyTo.text && !messageData.isDeleted) {
    const quoteBox = document.createElement("div");
    quoteBox.classList.add("quoted-message");

    const quoteAuthor = document.createElement("span");
    quoteAuthor.classList.add("quoted-author");
    quoteAuthor.textContent = messageData.replyTo.senderName || "Message";

    const quoteText = document.createElement("p");
    quoteText.classList.add("quoted-text");
    quoteText.textContent = messageData.replyTo.text;

    quoteBox.appendChild(quoteAuthor);
    quoteBox.appendChild(quoteText);

    if (messageData.replyTo.messageId) {
      quoteBox.addEventListener("click", () => {
        const target = messages.querySelector(
          `.message[data-message-id="${messageData.replyTo.messageId}"]`
        );
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.add("highlight-message");
          setTimeout(() => target.classList.remove("highlight-message"), 1400);
        }
      });
    }

    bubble.appendChild(quoteBox);
  }

  if (messageData.attachment && messageData.attachment.url && !messageData.isDeleted) {
    const att = messageData.attachment;
    const isAudioAttachment = Boolean(att.isAudio) || att.mimeType?.startsWith("audio/");

    if (att.isImage) {
      const imgWrap = document.createElement("div");
      imgWrap.classList.add("message-image-wrapper");

      const img = document.createElement("img");
      img.src = att.url;
      img.alt = att.fileName || "Shared image";
      img.classList.add("message-image");
      img.addEventListener("click", () => {
        openImageLightbox(att.url, att.fileName);
      });

      imgWrap.appendChild(img);
      bubble.appendChild(imgWrap);
    } else if (isAudioAttachment) {
      const audioWrap = document.createElement("div");
      audioWrap.classList.add("message-audio-wrapper");

      const audioLabel = document.createElement("span");
      audioLabel.classList.add("message-audio-label");
      audioLabel.textContent = "🎤 Voice Message";

      const audioEl = document.createElement("audio");
      audioEl.controls = true;
      audioEl.preload = "metadata";
      audioEl.src = att.url;
      audioEl.classList.add("message-audio-player");

      audioWrap.appendChild(audioLabel);
      audioWrap.appendChild(audioEl);
      bubble.appendChild(audioWrap);
    } else {
      const fileCard = document.createElement("a");
      fileCard.href = att.url;
      fileCard.download = att.fileName || "file";
      fileCard.target = "_blank";
      fileCard.rel = "noopener noreferrer";
      fileCard.classList.add("message-file-card");

      const fileIcon = document.createElement("span");
      fileIcon.classList.add("file-card-icon");
      fileIcon.textContent = "📄";

      const fileInfo = document.createElement("div");
      fileInfo.classList.add("file-card-info");

      const fileNameEl = document.createElement("strong");
      fileNameEl.textContent = att.fileName || "Attachment";

      const fileSizeEl = document.createElement("span");
      fileSizeEl.textContent = `${formatFileSize(att.size)} · Click to download`;

      fileInfo.appendChild(fileNameEl);
      fileInfo.appendChild(fileSizeEl);

      fileCard.appendChild(fileIcon);
      fileCard.appendChild(fileInfo);
      bubble.appendChild(fileCard);
    }
  }

  const textNode = document.createElement("div");
  textNode.classList.add("message-text");
  if (messageData.isDeleted) {
    textNode.textContent = "🚫 This message was deleted";
  } else if (messageData.text) {
    textNode.textContent = messageData.text;
  }
  if (messageData.isDeleted || messageData.text) {
    bubble.appendChild(textNode);
  }

  const actionsBar = document.createElement("div");
  actionsBar.classList.add("message-actions");

  if (!messageData.isDeleted && messageId) {
    const reactTrigger = document.createElement("button");
    reactTrigger.type = "button";
    reactTrigger.classList.add("msg-action-btn");
    reactTrigger.title = "React";
    reactTrigger.textContent = "😊";

    const reactionPopup = document.createElement("div");
    reactionPopup.classList.add("quick-reaction-popup", "hidden");

    QUICK_REACTIONS.forEach((emoji) => {
      const rBtn = document.createElement("button");
      rBtn.type = "button";
      rBtn.textContent = emoji;
      rBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        reactionPopup.classList.add("hidden");
        if (!currentConversationId || !socket.connected) return;
        socket.emit("toggle_reaction", {
          conversationId: currentConversationId,
          messageId,
          emoji
        });
      });
      reactionPopup.appendChild(rBtn);
    });

    reactTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll(".quick-reaction-popup").forEach(el => {
        if (el !== reactionPopup) el.classList.add("hidden");
      });
      reactionPopup.classList.toggle("hidden");
    });

    const replyBtn = document.createElement("button");
    replyBtn.type = "button";
    replyBtn.classList.add("msg-action-btn");
    replyBtn.title = "Reply";
    replyBtn.textContent = "↩";
    replyBtn.addEventListener("click", () => {
      startReplyToMessage(messageCache.get(messageId) || messageData);
    });

    actionsBar.appendChild(reactTrigger);
    actionsBar.appendChild(reactionPopup);
    actionsBar.appendChild(replyBtn);

    if (isSentByMe) {
      if (messageData.text) {
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.classList.add("msg-action-btn");
        editBtn.title = "Edit";
        editBtn.textContent = "✎";
        editBtn.addEventListener("click", () => {
          startEditMessage(messageCache.get(messageId) || messageData);
        });
        actionsBar.appendChild(editBtn);
      }

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.classList.add("msg-action-btn", "delete-btn");
      deleteBtn.title = "Delete";
      deleteBtn.textContent = "🗑";
      deleteBtn.addEventListener("click", () => {
        if (!confirm("Delete this message?")) return;
        if (!currentConversationId || !socket.connected) return;
        socket.emit("delete_message", {
          conversationId: currentConversationId,
          messageId
        });
      });

      actionsBar.appendChild(deleteBtn);
    }
  }

  rowWrapper.appendChild(bubble);
  rowWrapper.appendChild(actionsBar);

  const reactionsContainer = document.createElement("div");
  reactionsContainer.classList.add("message-reactions");
  renderReactionsBar(reactionsContainer, messageId, messageData.reactions || []);

  const metaRow = document.createElement("div");
  metaRow.classList.add("message-meta");

  if (messageData.isEdited && !messageData.isDeleted) {
    const editedTag = document.createElement("span");
    editedTag.classList.add("edited-label");
    editedTag.textContent = "(edited)";
    metaRow.appendChild(editedTag);
  }

  const time = document.createElement("span");
  time.classList.add("message-time");
  time.textContent = formatTime(messageData.createdAt);
  metaRow.appendChild(time);

  if (isSentByMe && !messageData.isDeleted) {
    const statusSpan = document.createElement("span");
    statusSpan.classList.add("message-status");
    applyReceiptStatus(statusSpan, messageData.status || "sent");
    metaRow.appendChild(statusSpan);
  }

  messageElement.appendChild(rowWrapper);
  messageElement.appendChild(reactionsContainer);
  messageElement.appendChild(metaRow);

  messages.appendChild(messageElement);
  messages.scrollTop = messages.scrollHeight;
}

// FILE UPLOAD HANDLER
attachFileButton.addEventListener("click", () => {
  if (!currentConversationId || editingMessageId) return;
  fileInput.click();
});

fileInput.addEventListener("change", () => {
  const file = fileInput.files?.[0];
  if (!file) return;

  if (file.size > 5 * 1024 * 1024) {
    alert("File size exceeds 5 MB limit.");
    fileInput.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = async () => {
    try {
      attachFileButton.disabled = true;
      const response = await fetch("/api/chat/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: file.name,
          mimeType: file.type || "application/octet-stream",
          dataBase64: reader.result
        })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "File upload failed.");
      }

      showPendingAttachment(result.attachment);
      messageInput.focus();
    } catch (error) {
      console.error("Upload error:", error);
      alert(error.message);
      fileInput.value = "";
    } finally {
      attachFileButton.disabled = false;
    }
  };
  reader.readAsDataURL(file);
});

removeAttachmentButton.addEventListener("click", clearPendingAttachment);

// CREATE GROUP MODAL HANDLERS
openCreateGroupBtn.addEventListener("click", () => {
  groupNameInput.value = "";
  createGroupError.textContent = "";
  groupMemberChecklist.replaceChildren();

  contacts.forEach(user => {
    const uid = getId(user);
    const label = document.createElement("label");
    label.classList.add("member-checkbox-item");

    const left = document.createElement("div");
    left.classList.add("member-checkbox-left");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = uid;

    const nameSpan = document.createElement("span");
    nameSpan.textContent = user.name;

    left.appendChild(checkbox);
    left.appendChild(nameSpan);
    label.appendChild(left);
    groupMemberChecklist.appendChild(label);
  });

  createGroupModal.classList.remove("hidden");
  groupNameInput.focus();
});

function closeCreateGroup() {
  createGroupModal.classList.add("hidden");
}

closeCreateGroupModal.addEventListener("click", closeCreateGroup);
cancelCreateGroupBtn.addEventListener("click", closeCreateGroup);

createGroupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  createGroupError.textContent = "";

  const name = groupNameInput.value.trim();
  const checkedBoxes = Array.from(
    groupMemberChecklist.querySelectorAll('input[type="checkbox"]:checked')
  );
  const participantIds = checkedBoxes.map(cb => cb.value);

  if (name.length < 2) {
    createGroupError.textContent = "Group name must be at least 2 characters.";
    return;
  }

  if (participantIds.length < 2) {
    createGroupError.textContent = "Please select at least 2 members.";
    return;
  }

  try {
    const response = await fetch("/api/chat/groups", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ groupName: name, participantIds })
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || "Unable to create group.");
    }

    closeCreateGroup();
    const newGroup = result.group;
    if (!groups.some(g => getId(g) === getId(newGroup))) {
      groups.unshift(newGroup);
    }
    renderChatList();
    openChatItem("group", getId(newGroup));
  } catch (error) {
    createGroupError.textContent = error.message;
  }
});

// GROUP INFO & MEMBERS MODAL HANDLERS
function renderGroupInfoModal() {
  const activeGroup = groups.find(g => getId(g) === currentConversationId);
  if (!activeGroup) return;

  const isAdmin = activeGroup.groupAdmin === currentUserId;
  groupInfoTitle.textContent = `${activeGroup.groupName} (${activeGroup.participants.length})`;
  groupMembersList.replaceChildren();

  activeGroup.participants.forEach(member => {
    const memberId = getId(member);
    const isOnline = onlineUserIds.has(memberId);
    const isMemberAdmin = activeGroup.groupAdmin === memberId;

    const item = document.createElement("div");
    item.classList.add("group-member-row");

    const left = document.createElement("div");
    left.classList.add("group-member-left");

    const dot = document.createElement("span");
    dot.classList.add("status-dot");
    if (!isOnline) dot.classList.add("offline");

    const nameEl = document.createElement("span");
    nameEl.textContent =
      memberId === currentUserId ? `${member.name} (You)` : member.name;

    left.appendChild(dot);
    left.appendChild(nameEl);

    if (isMemberAdmin) {
      const adminBadge = document.createElement("span");
      adminBadge.classList.add("admin-badge");
      adminBadge.textContent = "Admin";
      left.appendChild(adminBadge);
    }

    item.appendChild(left);

    if (isAdmin && memberId !== currentUserId) {
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.classList.add("remove-member-btn");
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", async () => {
        if (!confirm(`Remove ${member.name} from ${activeGroup.groupName}?`)) {
          return;
        }
        try {
          const res = await fetch(
            `/api/chat/groups/${currentConversationId}/members/${memberId}`,
            { method: "DELETE" }
          );
          const data = await res.json();
          if (!res.ok) throw new Error(data.message || "Unable to remove member");
          if (data.group) {
            const idx = groups.findIndex(g => getId(g) === currentConversationId);
            if (idx > -1) groups[idx] = { ...groups[idx], ...data.group };
            renderGroupInfoModal();
            renderChatList();
            updateChatHeaderStatus();
            updateAudienceBarUI();
          }
        } catch (err) {
          alert(err.message);
        }
      });
      item.appendChild(removeBtn);
    }

    groupMembersList.appendChild(item);
  });

  const existingIds = new Set(activeGroup.participants.map(p => getId(p)));
  const candidates = contacts.filter(c => !existingIds.has(getId(c)));

  if (isAdmin && candidates.length > 0) {
    addMemberSelect.replaceChildren();
    candidates.forEach(c => {
      const opt = document.createElement("option");
      opt.value = getId(c);
      opt.textContent = c.name;
      addMemberSelect.appendChild(opt);
    });
    groupAddMembersSection.classList.remove("hidden");
  } else {
    groupAddMembersSection.classList.add("hidden");
  }
}

groupInfoButton.addEventListener("click", () => {
  if (selectedChatType !== "group" || !currentConversationId) return;
  renderGroupInfoModal();
  groupInfoModal.classList.remove("hidden");
});

function closeGroupInfo() {
  groupInfoModal.classList.add("hidden");
}

closeGroupInfoModal.addEventListener("click", closeGroupInfo);
doneGroupInfoBtn.addEventListener("click", closeGroupInfo);

addMemberConfirmBtn.addEventListener("click", async () => {
  const memberId = addMemberSelect.value;
  if (!memberId || !currentConversationId) return;

  try {
    const res = await fetch(
      `/api/chat/groups/${currentConversationId}/members`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberIds: [memberId] })
      }
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Unable to add member");

    if (data.group) {
      const idx = groups.findIndex(g => getId(g) === currentConversationId);
      if (idx > -1) groups[idx] = { ...groups[idx], ...data.group };
      renderGroupInfoModal();
      renderChatList();
      updateChatHeaderStatus();
      updateAudienceBarUI();
    }
  } catch (err) {
    alert(err.message);
  }
});

leaveGroupButton.addEventListener("click", async () => {
  if (!currentConversationId || selectedChatType !== "group") return;
  if (!confirm("Leave this group chat?")) return;

  try {
    const res = await fetch(
      `/api/chat/groups/${currentConversationId}/members/${currentUserId}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Unable to leave group");

    closeGroupInfo();
    groups = groups.filter(g => getId(g) !== currentConversationId);
    resetActiveChatView();
    renderChatList();
  } catch (err) {
    alert(err.message);
  }
});

function resetActiveChatView() {
  currentConversationId = null;
  selectedChatKey = null;
  selectedChatType = null;
  selectedContactId = null;
  displayedMessageIds.clear();
  messageCache.clear();
  selectedAudienceIds.clear();
  stopRecordingTracks();
  clearComposeContext();
  clearPendingAttachment();
  closeInChatSearch();

  chatName.textContent = "Select a contact or group";
  chatAvatar.textContent = "C";
  chatAvatar.className = "avatar avatar-purple";
  chatStatus.textContent = "Select a chat to start messaging";

  voiceCallButton.classList.add("hidden");
  videoCallButton.classList.add("hidden");
  groupInfoButton.classList.add("hidden");
  inChatSearchToggle.classList.add("hidden");
  clearChatButton.classList.add("hidden");
  audienceBar.classList.add("hidden");

  messageInput.value = "";
  messageInput.disabled = true;
  sendButton.disabled = true;
  emojiToggleButton.disabled = true;
  attachFileButton.disabled = true;
  recordAudioButton.disabled = true;

  messages.replaceChildren();
}

// LIGHTBOX CLOSE EVENTS
closeLightboxBtn.addEventListener("click", closeImageLightbox);
imageLightboxModal.addEventListener("click", (e) => {
  if (e.target === imageLightboxModal) closeImageLightbox();
});

// SIDEBAR ITEM CLICK
contactList.addEventListener("click", function(event) {
  const contact = event.target.closest(".contact");
  if (!contact) return;

  openChatItem(contact.dataset.chatType, contact.dataset.targetId);
});

// SEARCH SIDEBAR
searchInput.addEventListener("input", renderChatList);

// IN-CHAT SEARCH EVENTS
inChatSearchToggle.addEventListener("click", () => {
  if (!currentConversationId) return;
  const isOpening = inChatSearchBar.classList.contains("hidden");
  if (isOpening) {
    inChatSearchBar.classList.remove("hidden");
    inChatSearchInput.focus();
  } else {
    closeInChatSearch();
  }
});

inChatSearchInput.addEventListener("input", runInChatSearch);

inChatSearchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    updateActiveSearchMatch(e.shiftKey ? activeMatchIndex - 1 : activeMatchIndex + 1);
  }
});

prevSearchMatchBtn.addEventListener("click", () => {
  updateActiveSearchMatch(activeMatchIndex - 1);
});

nextSearchMatchBtn.addEventListener("click", () => {
  updateActiveSearchMatch(activeMatchIndex + 1);
});

closeInChatSearchBtn.addEventListener("click", closeInChatSearch);

// CLEAR CHAT HISTORY (ONLY FOR CURRENT USER)
clearChatButton.addEventListener("click", async () => {
  if (!currentConversationId) return;
  const confirmed = confirm(
    `Clear all messages in ${chatName.textContent}? This will clear the chat history only for you.`
  );
  if (!confirmed) return;

  try {
    const response = await fetch(
      `/api/chat/conversations/${currentConversationId}/messages`,
      { method: "DELETE" }
    );
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || "Unable to clear chat");
    }
  } catch (error) {
    console.error("Clear chat failed:", error);
    alert(error.message);
  }
});

// EMOJI PICKER & CONTEXT BAR EVENTS
emojiToggleButton.addEventListener("click", (e) => {
  e.stopPropagation();
  emojiPicker.classList.toggle("hidden");
});

cancelContextButton.addEventListener("click", () => {
  if (editingMessageId) {
    messageInput.value = "";
  }
  clearComposeContext();
});

soundToggleButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggleButton.textContent = soundEnabled ? "🔔 Sound On" : "🔕 Muted";
  if (!soundEnabled) stopRingtone();
});

document.addEventListener("click", (e) => {
  if (!emojiPicker.contains(e.target) && e.target !== emojiToggleButton) {
    emojiPicker.classList.add("hidden");
  }
  if (!e.target.closest(".message-actions")) {
    document.querySelectorAll(".quick-reaction-popup").forEach(el => {
      el.classList.add("hidden");
    });
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    emojiPicker.classList.add("hidden");
    closeProfileModalFn();
    closeCreateGroup();
    closeGroupInfo();
    closeAudienceModalFn();
    closeImageLightbox();
    if (!inChatSearchBar.classList.contains("hidden")) {
      closeInChatSearch();
    }
    if (editingMessageId) {
      messageInput.value = "";
    }
    clearComposeContext();
  }
});

// TYPING DETECTION ON INPUT
messageInput.addEventListener("input", function() {
  if (!currentConversationId || !socket.connected || editingMessageId) return;

  const hasText = messageInput.value.trim().length > 0;

  if (!hasText) {
    emitStopTyping();
    return;
  }

  if (!isTyping) {
    isTyping = true;
    socket.emit("typing", { conversationId: currentConversationId });
  }

  clearTimeout(typingTimeout);
  typingTimeout = setTimeout(() => {
    emitStopTyping();
  }, 1500);
});

// SEND MESSAGE (TEXT + OPTIONAL ATTACHMENT + SELECTIVE GROUP AUDIENCE) OR SAVE EDITED MESSAGE
messageForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const text = messageInput.value.trim();

  if (!editingMessageId && !text && !pendingAttachment) {
    return;
  }

  if (editingMessageId && !text) {
    return;
  }

  if (!currentConversationId) {
    alert("Please select a contact or group first.");
    return;
  }

  if (!socket.connected) {
    alert("Not connected to the chat server. Please refresh the page.");
    return;
  }

  emojiPicker.classList.add("hidden");

  if (editingMessageId) {
    const targetId = editingMessageId;
    socket.emit(
      "edit_message",
      {
        conversationId: currentConversationId,
        messageId: targetId,
        text
      },
      (result) => {
        if (!result || !result.success) {
          alert(result?.message || "Unable to edit message.");
          return;
        }
        messageInput.value = "";
        clearComposeContext();
      }
    );
    return;
  }

  emitStopTyping();
  const replyPayload = replyingTo ? { messageId: replyingTo.messageId } : null;
  const attachmentPayload = pendingAttachment ? { ...pendingAttachment } : null;
  const visibleToPayload =
    selectedChatType === "group" && selectedAudienceIds.size > 0
      ? Array.from(selectedAudienceIds)
      : [];

  socket.emit(
    "send_message",
    {
      conversationId: currentConversationId,
      text,
      replyTo: replyPayload,
      attachment: attachmentPayload,
      visibleTo: visibleToPayload
    },
    (result) => {
      if (!result || !result.success) {
        alert(result?.message || "Message could not be sent.");
        return;
      }

      messageInput.value = "";
      clearComposeContext();
      clearPendingAttachment();

      if (selectedChatType === "group" && !audienceKeepSelected?.checked) {
        selectedAudienceIds.clear();
        updateAudienceBarUI();
      }

      if (result.message) {
        displayMessage(result.message);
      }
    }
  );
});

// LIVE PROFILE UPDATES FROM OTHER USERS
socket.on("user_profile_updated", ({ user }) => {
  if (!user) return;
  const updatedId = getId(user);

  if (updatedId === currentUserId) {
    currentUserProfile = { ...currentUserProfile, ...user };
    renderCurrentUserSidebar();
    return;
  }

  const contactIdx = contacts.findIndex(c => getId(c) === updatedId);
  if (contactIdx > -1) {
    contacts[contactIdx] = {
      ...contacts[contactIdx],
      name: user.name,
      bio: user.bio,
      avatarColor: user.avatarColor
    };
  }

  groups.forEach(g => {
    (g.participants || []).forEach(p => {
      if (getId(p) === updatedId) {
        p.name = user.name;
        p.bio = user.bio;
        p.avatarColor = user.avatarColor;
      }
    });
  });

  renderChatList();

  if (selectedChatType === "user" && selectedContactId === updatedId) {
    chatName.textContent = user.name;
    chatAvatar.textContent = user.name.charAt(0).toUpperCase();
    chatAvatar.className = `avatar ${getAvatarClass(user.avatarColor)}`;
    updateChatHeaderStatus();
  }
});

// RECEIVE REAL-TIME MESSAGES IN ACTIVE CONVERSATION
socket.on("receive_message", (messageData) => {
  const receivedConversationId =
    messageData.conversation?._id?.toString() ||
    messageData.conversation?.toString();

  if (receivedConversationId !== currentConversationId) {
    return;
  }

  remoteTypingLabel = null;
  updateChatHeaderStatus();
  displayMessage(messageData);

  if (!inChatSearchBar.classList.contains("hidden") && inChatSearchInput.value.trim()) {
    runInChatSearch();
  }

  const senderId =
    messageData.sender?._id?.toString() || messageData.sender?.toString();

  if (senderId !== currentUserId && socket.connected) {
    socket.emit("mark_messages_read", {
      conversationId: currentConversationId
    });
  }
});

// GROUP REAL-TIME SYNC EVENTS
socket.on("group_created", ({ group }) => {
  if (!group) return;
  const gid = getId(group);
  if (!groups.some(g => getId(g) === gid)) {
    groups.unshift(group);
    renderChatList();
  }
});

socket.on("group_updated", ({ group }) => {
  if (!group) return;
  const gid = getId(group);
  const idx = groups.findIndex(g => getId(g) === gid);
  if (idx > -1) {
    groups[idx] = { ...groups[idx], ...group };
  } else {
    groups.unshift(group);
  }
  renderChatList();
  if (currentConversationId === gid) {
    chatName.textContent = group.groupName;
    updateChatHeaderStatus();
    updateAudienceBarUI();
    if (!groupInfoModal.classList.contains("hidden")) {
      renderGroupInfoModal();
    }
  }
});

socket.on("group_removed", ({ conversationId }) => {
  groups = groups.filter(g => getId(g) !== conversationId);
  unreadCounts.delete(`group:${conversationId}`);
  lastMessages.delete(`group:${conversationId}`);
  updateTabTitle();
  renderChatList();

  if (currentConversationId === conversationId) {
    closeGroupInfo();
    closeAudienceModalFn();
    resetActiveChatView();
    alert("You are no longer a member of this group.");
  }
});

// CHAT CLEARED IN REAL TIME (CURRENT USER ONLY)
socket.on("chat_cleared", ({ conversationId }) => {
  if (conversationId !== currentConversationId) return;

  messages.replaceChildren();
  displayedMessageIds.clear();
  messageCache.clear();
  lastRenderedDateKey = null;
  clearComposeContext();
  clearPendingAttachment();
  closeInChatSearch();

  if (selectedChatKey) {
    lastMessages.delete(selectedChatKey);
    renderChatList();
  }
});

socket.on("chat_cleared_notification", ({ conversationId, isGroup, participants }) => {
  const key = isGroup
    ? `group:${conversationId}`
    : `user:${(participants || []).find(id => id !== currentUserId)}`;

  if (key) {
    lastMessages.delete(key);
    unreadCounts.delete(key);
    updateTabTitle();
    renderChatList();
  }
});

// RECEIVE LIVE REACTION UPDATES
socket.on("message_reacted", ({ conversationId, messageId, reactions }) => {
  if (conversationId !== currentConversationId) return;

  const cached = messageCache.get(messageId);
  if (cached) {
    cached.reactions = reactions;
  }

  const msgEl = messages.querySelector(`.message[data-message-id="${messageId}"]`);
  if (!msgEl) return;

  const reactionsContainer = msgEl.querySelector(".message-reactions");
  if (reactionsContainer) {
    renderReactionsBar(reactionsContainer, messageId, reactions);
  }
});

// RECEIVE LIVE MESSAGE EDITS
socket.on("message_edited", ({ conversationId, messageId, text }) => {
  if (conversationId !== currentConversationId) return;

  const cached = messageCache.get(messageId);
  if (cached) {
    cached.text = text;
    cached.isEdited = true;
  }

  const msgEl = messages.querySelector(`.message[data-message-id="${messageId}"]`);
  if (!msgEl) return;

  const textEl = msgEl.querySelector(".message-text");
  if (textEl) {
    textEl.textContent = text;
  }

  const metaRow = msgEl.querySelector(".message-meta");
  if (metaRow && !metaRow.querySelector(".edited-label")) {
    const editedTag = document.createElement("span");
    editedTag.classList.add("edited-label");
    editedTag.textContent = "(edited)";
    metaRow.prepend(editedTag);
  }
});

// RECEIVE LIVE MESSAGE DELETIONS
socket.on("message_deleted", ({ conversationId, messageId }) => {
  if (conversationId !== currentConversationId) return;

  const cached = messageCache.get(messageId);
  if (cached) {
    cached.text = "This message was deleted";
    cached.attachment = null;
    cached.isDeleted = true;
    cached.reactions = [];
  }

  const msgEl = messages.querySelector(`.message[data-message-id="${messageId}"]`);
  if (!msgEl) return;

  const bubble = msgEl.querySelector(".message-bubble");
  if (bubble) {
    bubble.classList.add("deleted-bubble");
    bubble.replaceChildren();
    const deletedText = document.createElement("div");
    deletedText.classList.add("message-text");
    deletedText.textContent = "🚫 This message was deleted";
    bubble.appendChild(deletedText);
  }

  const actionsBar = msgEl.querySelector(".message-actions");
  if (actionsBar) actionsBar.replaceChildren();

  const reactionsContainer = msgEl.querySelector(".message-reactions");
  if (reactionsContainer) reactionsContainer.replaceChildren();

  const metaRow = msgEl.querySelector(".message-meta");
  if (metaRow) {
    const editedTag = metaRow.querySelector(".edited-label");
    if (editedTag) editedTag.remove();
    const statusEl = metaRow.querySelector(".message-status");
    if (statusEl) statusEl.remove();
  }
});

// UPDATE RECEIPTS WHEN QUEUED MESSAGES ARE DELIVERED
socket.on("messages_delivered", ({ conversationId, messageIds }) => {
  if (conversationId !== currentConversationId || !Array.isArray(messageIds)) {
    return;
  }

  messageIds.forEach((id) => {
    const msgEl = messages.querySelector(`.message.sent[data-message-id="${id}"]`);
    if (!msgEl) return;

    const statusEl = msgEl.querySelector(".message-status");
    if (statusEl && !statusEl.classList.contains("status-read")) {
      applyReceiptStatus(statusEl, "delivered");
    }
  });
});

// UPDATE RECEIPTS WHEN RECIPIENT READS MESSAGES
socket.on("messages_read", ({ conversationId, readerId }) => {
  if (conversationId !== currentConversationId || readerId === currentUserId) {
    return;
  }

  messages.querySelectorAll(".message.sent .message-status").forEach((statusEl) => {
    applyReceiptStatus(statusEl, "read");
  });
});

// RECEIVE SIDEBAR PREVIEW, SOUND & UNREAD NOTIFICATIONS
socket.on("new_message_notification", ({ conversationId, isGroup, participants, message }) => {
  if (!message) return;

  const senderId =
    message.sender?._id?.toString() || message.sender?.toString();
  const isOwn = senderId === currentUserId;

  const chatKey = isGroup
    ? `group:${conversationId}`
    : `user:${(participants || []).find(id => id !== currentUserId) || senderId}`;

  if (!chatKey || chatKey === "user:undefined") return;

  let previewText = message.text || "";
  if (message.isDeleted) {
    previewText = "This message was deleted";
  } else if (!previewText && message.attachment) {
    if (message.attachment.isAudio || message.attachment.mimeType?.startsWith("audio/")) {
      previewText = "🎤 Voice message";
    } else if (message.attachment.isImage) {
      previewText = `📷 Photo: ${message.attachment.fileName}`;
    } else {
      previewText = `📎 File: ${message.attachment.fileName}`;
    }
  }

  const lockTag =
    isGroup && Array.isArray(message.visibleTo) && message.visibleTo.length > 0
      ? "🔒 "
      : "";

  const senderPrefix =
    isGroup && !isOwn && message.sender?.name
      ? `${message.sender.name}: `
      : "";

  lastMessages.set(chatKey, {
    text: `${lockTag}${senderPrefix}${previewText}`,
    isOwn,
    createdAt: message.createdAt || new Date().toISOString()
  });

  if (!isOwn) {
    playNotificationSound();
    if (chatKey !== selectedChatKey) {
      const currentCount = unreadCounts.get(chatKey) || 0;
      unreadCounts.set(chatKey, currentCount + 1);
      updateTabTitle();
    }
  }

  renderChatList();
});

// RECEIVE REMOTE TYPING STATUS
socket.on("user_typing", ({ conversationId, userId, userName }) => {
  if (conversationId === currentConversationId && userId !== currentUserId) {
    remoteTypingLabel =
      selectedChatType === "group" ? `${userName || "Someone"} is typing...` : "Typing...";
    updateChatHeaderStatus();
  }
});

socket.on("user_stop_typing", ({ conversationId, userId }) => {
  if (conversationId === currentConversationId && userId !== currentUserId) {
    remoteTypingLabel = null;
    updateChatHeaderStatus();
  }
});

// ONLINE / OFFLINE PRESENCE & LAST SEEN EVENTS
socket.on("online_users", (userIds) => {
  onlineUserIds.clear();
  userIds.forEach(id => onlineUserIds.add(id.toString()));
  renderChatList();
  updateChatHeaderStatus();
});

socket.on("users_last_seen", (lastSeenMap) => {
  if (!lastSeenMap) return;
  Object.entries(lastSeenMap).forEach(([id, timestamp]) => {
    userLastSeen.set(id.toString(), timestamp);
  });
  renderChatList();
  updateChatHeaderStatus();
});

socket.on("user_status_changed", ({ userId, status, lastSeen }) => {
  const id = userId.toString();

  if (status === "online") {
    onlineUserIds.add(id);
  } else {
    onlineUserIds.delete(id);
    if (lastSeen) {
      userLastSeen.set(id, lastSeen);
    }
    if (id === selectedContactId) {
      remoteTypingLabel = null;
    }
    if (id === activeCallPeerId) {
      cleanupCallResources();
    }
  }

  renderChatList();
  updateChatHeaderStatus();
});

// SOCKET CONNECTION STATUS
socket.on("connect", () => {
  console.log("Connected to chat server:", socket.id);

  if (currentConversationId) {
    socket.emit("join_conversation", {
      conversationId: currentConversationId
    });
    socket.emit("mark_messages_read", {
      conversationId: currentConversationId
    });
  }
});

socket.on("connect_error", (error) => {
  console.error("Socket connection error:", error.message);
});

socket.on("disconnect", () => {
  console.log("Disconnected from chat server");
});

// LOGOUT
logoutButton.addEventListener("click", async () => {
  try {
    emitStopTyping();
    cleanupCallResources();
    stopRecordingTracks();

    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "same-origin"
    });

    socket.disconnect();
    window.location.href = "/login";
  } catch (error) {
    console.error("Logout failed:", error);
    alert("Unable to log out. Please try again.");
  }
});

// START APPLICATION
async function startApp() {
  initEmojiPicker();
  const isLoggedIn = await loadCurrentUser();
  if (!isLoggedIn) return;

  await loadChats();
  messageInput.disabled = true;
  sendButton.disabled = true;
  emojiToggleButton.disabled = true;
  attachFileButton.disabled = true;
  recordAudioButton.disabled = true;
}

startApp();