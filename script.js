// Shared helpers
const $ = (sel) => document.querySelector(sel);

function setYear() {
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function safeTrim(s) {
  return (s || "").toString().trim();
}

// Home page quote rotator
const quotes = [
  "I have never met a problem that couldn’t be improved by a snack.",
  "If you love someone, give them the crunchy part.",
  "Humans: tall. Confusing. Mostly harmless.",
  "I run on the wheel so my thoughts can catch up.",
  "Respect the nap. Fear the empty bowl.",
  "Being small is a strategy. I can disappear into blankets."
];

function initHomeQuotes() {
  const quoteEl = $("#homeQuote");
  const btn = $("#newQuoteBtn");
  if (!quoteEl || !btn) return;

  btn.addEventListener("click", () => {
    const next = quotes[Math.floor(Math.random() * quotes.length)];
    quoteEl.textContent = next;
  });
}

// Chat logic
const hamResponses = {
  sweet: [
    "Hi friend! You look like someone who deserves a snack and a win today.",
    "Tell me everything. I’m listening with both tiny ears.",
    "You’re doing better than you think. Also… drink water, please.",
    "I believe in you. If you stumble, I will dramatically squeak in support."
  ],
  sassy: [
    "Okay, but did you bring offerings?",
    "I’m not saying you’re wrong… I’m saying I’m right.",
    "That’s a bold choice for someone without sunflower seeds.",
    "Human… explain yourself. Quickly."
  ],
  wise: [
    "When the wheel spins, the mind calms. Motion is medicine.",
    "Small steps are still steps. Even tiny paws make progress.",
    "Don’t confuse being busy with being effective. Rest is part of the plan.",
    "If you’re overwhelmed, make the next move comically small."
  ]
};

function generateHamReply(userText, mood) {
  const text = userText.toLowerCase();

  // Simple keyword-based “smart-ish” replies
  if (text.includes("hello") || text.includes("hi")) {
    return mood === "sassy"
      ? "Hi. Yes, I am adorable. Proceed."
      : "Hi!! I’m Sir Squeaksalot. Welcome to my tiny kingdom.";
  }
  if (text.includes("advice") || text.includes("help")) {
    if (mood === "wise") return "Pick the smallest next step. Do that. Then do another. Momentum is the secret.";
    if (mood === "sassy") return "My advice: stop overthinking and start doing. Also snacks. Obviously.";
    return "Okay bestie: breathe, take one step, and celebrate the tiny progress. I’m proud of you.";
  }
  if (text.includes("motivation")) {
    if (mood === "wise") return "Motivation follows action. Start with two minutes. The brain will join in.";
    if (mood === "sassy") return "Motivation? I call it ‘panic, but cute.’ Start now.";
    return "You’ve got this. Imagine future-you giving you a tiny high-five.";
  }
  if (text.includes("fun fact") || text.includes("fact")) {
    return "Fun fact: hamsters can store food in cheek pouches and still look judgmental. Multitasking.";
  }
  if (text.includes("human")) {
    return mood === "sassy"
      ? "Humans are loud and tall. But they open fridges, so I tolerate them."
      : "Humans are pretty great. Just… confusing sometimes.";
  }
  if (text.includes("love") || text.includes("like me") || text.includes("friends")) {
    return mood === "wise"
      ? "Connection is built with small consistent kindness, not grand gestures."
      : "I like you. You seem snack-compatible.";
  }
  if (text.includes("sad") || text.includes("stressed") || text.includes("anxious")) {
    if (mood === "wise") return "Name one thing you can control in the next 10 minutes. Do that, gently.";
    if (mood === "sassy") return "You’re allowed to feel it. But don’t unpack and live there, okay?";
    return "Come here. Tiny hug. It’s okay to have hard days.";
  }

  const pool = hamResponses[mood] || hamResponses.sweet;
  return pool[Math.floor(Math.random() * pool.length)];
}

function addMessage(role, text, moodLabel) {
  const chatWindow = $("#chatWindow");
  if (!chatWindow) return;

  const wrap = document.createElement("div");
  wrap.className = `msg ${role}`;

  const meta = document.createElement("div");
  meta.className = "meta";

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = role === "ham" ? `🐹 Sir Squeaksalot • ${moodLabel}` : "🧍 You";

  const time = document.createElement("span");
  time.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  meta.appendChild(badge);
  meta.appendChild(time);

  const body = document.createElement("div");
  body.textContent = text;

  wrap.appendChild(meta);
  wrap.appendChild(body);

  chatWindow.appendChild(wrap);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function speakIfEnabled(text) {
  const toggle = $("#ttsToggle");
  if (!toggle || !toggle.checked) return;

  // Cancel any current speech
  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 1.02;
  utter.pitch = 1.2;
  window.speechSynthesis.speak(utter);
}

function initChat() {
  const chatWindow = $("#chatWindow");
  const form = $("#chatForm");
  const input = $("#chatInput");
  const moodSelect = $("#moodSelect");

  if (!chatWindow || !form || !input || !moodSelect) return;

  // Intro message
  addMessage("ham", "Greetings. Ask me anything (preferably about snacks).", moodSelect.value);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const userText = safeTrim(input.value);
    if (!userText) return;

    addMessage("user", userText, moodSelect.value);
    input.value = "";

    const mood = moodSelect.value;
    const reply = generateHamReply(userText, mood);

    // Slight delay for “real chat” feel
    setTimeout(() => {
      addMessage("ham", reply, mood);
      speakIfEnabled(reply);
    }, 250);
  });

  // Quick replies
  document.querySelectorAll("[data-quick]").forEach(btn => {
    btn.addEventListener("click", () => {
      input.value = btn.getAttribute("data-quick");
      input.focus();
    });
  });
}

// Run
setYear();
initHomeQuotes();
initChat();
