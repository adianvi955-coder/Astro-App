import { useEffect, useState } from "react";
import {
  Sparkles,
  CalendarDays,
  Clock,
  Sun,
  Moon,
  Star
} from "lucide-react";

const signs = [
  "Aries", "Taurus", "Gemini", "Cancer",
  "Leo", "Virgo", "Libra", "Scorpio",
  "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

const readings = {
  Aries: "A good day to focus on personal goals. Take time to think before making important decisions.",
  Taurus: "Patience and consistency can help you move forward. Give attention to your responsibilities.",
  Gemini: "Communication and learning are highlighted. Listen carefully and express your ideas clearly.",
  Cancer: "Make room for rest and personal priorities. A calm approach can help with daily matters.",
  Leo: "Creative thinking may help you approach a task differently. Appreciate teamwork as well.",
  Virgo: "Organising your work can make the day feel more manageable. Avoid rushing small decisions.",
  Libra: "Balance your commitments and personal time. Honest communication can help resolve confusion.",
  Scorpio: "Focus on what matters most. A thoughtful approach may be more useful than reacting quickly.",
  Sagittarius: "Stay curious and open to learning. Check practical details before making plans.",
  Capricorn: "Steady effort is valuable today. Break larger responsibilities into smaller steps.",
  Aquarius: "Fresh ideas deserve consideration. Compare different viewpoints before choosing a direction.",
  Pisces: "Give yourself time to reflect. Be clear about your priorities and communicate thoughtfully."
};

function Horoscope() {
  const [now, setNow] = useState(new Date());
  const [selectedSign, setSelectedSign] = useState("Aries");

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="dashboard">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">YOUR DAILY COSMIC GUIDE</span>
          <h2>Daily Horoscope</h2>
          <p>Explore traditional zodiac interpretations.</p>
        </div>
        <Sparkles color="#e9bd72" size={30} />
      </div>

      <section className="hero-card">
        <div className="hero-content">
          <span className="hero-tag">
            <Sun size={16} /> DAILY ASTROLOGY
          </span>
          <h1>
            Your Day,
            <br />
            <span>Your Cosmic Guide</span>
          </h1>
          <p>
            Choose your zodiac sign to read its traditional
            astrology interpretation for today.
          </p>
          <div className="live-time">
            <Clock size={15} />
            {now.toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric"
            })}
            {" · "}
            {now.toLocaleTimeString("en-IN")}
          </div>
        </div>
      </section>

      <section className="planet-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">12 ZODIAC SIGNS</span>
            <h2>Choose Your Sign</h2>
          </div>
        </div>

        <div className="zodiac-grid">
          {signs.map((sign, index) => (
            <button
              key={sign}
              className={`zodiac-card ${
                selectedSign === sign ? "selected" : ""
              }`}
              onClick={() => setSelectedSign(sign)}
            >
              <span className="zodiac-symbol">
                {["♈", "♉", "♊", "♋", "♌", "♍",
                  "♎", "♏", "♐", "♑", "♒", "♓"][index]}
              </span>
              <span>{sign}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="reading-card">
        <span className="section-eyebrow">
          <Moon size={14} /> YOUR SELECTED SIGN
        </span>
        <h2>{selectedSign}</h2>
        <p>{readings[selectedSign]}</p>
        <div className="calculation-note">
          <Star size={14} />
          Traditional astrology interpretation · For reflection and entertainment
        </div>
      </section>
    </div>
  );
}

export default Horoscope;