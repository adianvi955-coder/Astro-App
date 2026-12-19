import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";

import { getCurrentCosmicData } from "../services/astronomy";

// [English naam, Hindi naam]
const SIGN_NAMES = [
  ["Aries", "mesh"],
  ["Taurus", "vrishabh"],
  ["Gemini", "mithun"],
  ["Cancer", "kark"],
  ["Leo", "singh"],
  ["Virgo", "kanya"],
  ["Libra", "tula"],
  ["Scorpio", "vrishchik"],
  ["Sagittarius", "dhanu"],
  ["Capricorn", "makar"],
  ["Aquarius", "kumbh"],
  ["Pisces", "meen"],
];

const HELP_TEXT =
  "Try: Where is Mars? / Who is in Cancer? / Moon sign / Show all planets.";

function findAskedSign(q) {
  for (const [english, hindi] of SIGN_NAMES) {
    const pattern = new RegExp(`\\b(${english.toLowerCase()}|${hindi})`);
    if (pattern.test(q)) return english;
  }
  return null;
}

function buildReply(question) {
  const q = question.toLowerCase().trim();
  const { planets } = getCurrentCosmicData();

  const describe = (p) =>
    `${p.name} is in ${p.sign} at ${p.degree.toFixed(2)}° (sidereal).`;

  if (/^(hi|hello|hey|namaste)\b/.test(q)) {
    return `Namaste! ${HELP_TEXT}`;
  }

  if (q.includes("rashi") || q.includes("moon sign")) {
    const moon = planets.find((p) => p.name === "Moon");
    return `The Moon is currently in ${moon.sign}. ${describe(moon)}`;
  }

  // Planet ka naam
  for (const p of planets) {
    if (q.includes(p.name.toLowerCase())) {
      return describe(p);
    }
  }

  // Rashi ka naam
  const askedSign = findAskedSign(q);
  if (askedSign) {
    const inSign = planets.filter((p) => p.sign === askedSign);

    if (inSign.length === 0) {
      return `No planet is in ${askedSign} right now.`;
    }

    return `In ${askedSign} right now: ${inSign
      .map((p) => `${p.name} (${p.degree.toFixed(1)}°)`)
      .join(", ")}.`;
  }

  // Sab planets
  if (
    q.includes("planet") ||
    q.includes("position") ||
    q.includes("today") ||
    q.includes("all")
  ) {
    return planets
      .map((p) => `${p.name}: ${p.sign} ${p.degree.toFixed(1)}°`)
      .join("\n");
  }

  return `I did not understand that. ${HELP_TEXT}`;
}

function AstroChat() {
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Namaste! Ask me about the current planetary positions.",
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend(e) {
    e.preventDefault();

    const text = input.trim();
    if (!text) return;

    let reply;
    try {
      reply = buildReply(text);
    } catch (err) {
      console.error("Astro Chat error:", err);
      reply = "Sorry, I could not calculate that right now. Please try again.";
    }

    setMessages((prev) => [
      ...prev,
      { from: "user", text },
      { from: "bot", text: reply },
    ]);
    setInput("");
  }

  return (
    <div className="dashboard">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">ASK THE STARS</span>
          <h2>Astro Chat</h2>
          <p>Rule-based demo using live planetary data (not a real AI yet).</p>
        </div>
      </div>

      <section className="chat-card">
        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`chat-bubble ${m.from}`}>
              {m.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form className="chat-form" onSubmit={handleSend}>
          <input
            type="text"
            placeholder="Example: Where is Saturn?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="hero-button">
            <Send size={16} />
          </button>
        </form>
      </section>
    </div>
  );
}

export default AstroChat;