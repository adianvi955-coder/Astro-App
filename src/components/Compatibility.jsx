import { useEffect, useState } from "react";
import {
  Heart,
  CalendarDays,
  Clock,
  Sparkles
} from "lucide-react";

const zodiacData = [
  { name: "Capricorn", start: [1, 1], element: "Earth" },
  { name: "Aquarius", start: [1, 20], element: "Air" },
  { name: "Pisces", start: [2, 19], element: "Water" },
  { name: "Aries", start: [3, 21], element: "Fire" },
  { name: "Taurus", start: [4, 20], element: "Earth" },
  { name: "Gemini", start: [5, 21], element: "Air" },
  { name: "Cancer", start: [6, 21], element: "Water" },
  { name: "Leo", start: [7, 23], element: "Fire" },
  { name: "Virgo", start: [8, 23], element: "Earth" },
  { name: "Libra", start: [9, 23], element: "Air" },
  { name: "Scorpio", start: [10, 23], element: "Water" },
  { name: "Sagittarius", start: [11, 22], element: "Fire" }
];

function getZodiac(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  const month = date.getMonth() + 1;
  const day = date.getDate();

  for (let i = zodiacData.length - 1; i >= 0; i--) {
    const [m, d] = zodiacData[i].start;

    if (month > m || (month === m && day >= d)) {
      return zodiacData[i];
    }
  }

  return { name: "Sagittarius", element: "Fire" };
}

function Compatibility() {
  const [now, setNow] = useState(new Date());
  const [dateOne, setDateOne] = useState("");
  const [dateTwo, setDateTwo] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  function calculateCompatibility(e) {
    e.preventDefault();

    const first = getZodiac(dateOne);
    const second = getZodiac(dateTwo);

    let score = 65;

    if (first.element === second.element) {
      score = 85;
    } else if (
      (first.element === "Fire" && second.element === "Air") ||
      (first.element === "Air" && second.element === "Fire") ||
      (first.element === "Earth" && second.element === "Water") ||
      (first.element === "Water" && second.element === "Earth")
    ) {
      score = 80;
    }

    setResult({ first, second, score });
  }

  return (
    <div className="dashboard compatibility-page">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">ZODIAC CONNECTIONS</span>
          <h2>Compatibility</h2>
          <p>Explore traditional zodiac element compatibility.</p>
        </div>
        <Heart color="#e9bd72" size={30} />
      </div>

      <section className="hero-card">
        <div className="hero-content">
          <span className="hero-tag">
            <Heart size={15} /> COSMIC CONNECTION
          </span>
          <h1>
            Discover Your
            <br />
            <span>Zodiac Connection</span>
          </h1>
          <p>
            Enter two birth dates to explore a traditional
            sun-sign compatibility reading.
          </p>
          <div className="live-time">
            <Clock size={15} />
            {now.toLocaleDateString("en-IN")} · {now.toLocaleTimeString("en-IN")}
          </div>
        </div>
      </section>

      <section className="birth-form-card">
        <h2>Compare Two Zodiac Signs</h2>
        <p className="form-description">
          Enter both dates of birth.
        </p>

        <form onSubmit={calculateCompatibility}>
          <label>
            <CalendarDays size={17} />
            First Date of Birth
          </label>
          <input
            type="date"
            value={dateOne}
            onChange={(e) => {
              setDateOne(e.target.value);
              setResult(null);
            }}
            max={now.toISOString().slice(0, 10)}
            required
          />

          <label>
            <CalendarDays size={17} />
            Second Date of Birth
          </label>
          <input
            type="date"
            value={dateTwo}
            onChange={(e) => {
              setDateTwo(e.target.value);
              setResult(null);
            }}
            max={now.toISOString().slice(0, 10)}
            required
          />

          <button className="hero-button" type="submit">
            Calculate Compatibility
            <Heart size={17} />
          </button>
        </form>
      </section>

      {result && (
        <section className="reading-card">
          <span className="section-eyebrow">YOUR ZODIAC MATCH</span>
          <h2>
            {result.first.name} + {result.second.name}
          </h2>

          <div className="compatibility-score">
            {result.score}%
          </div>

          <p>
            {result.first.name} ({result.first.element}) and{" "}
            {result.second.name} ({result.second.element})
          </p>

          <p>
            {result.first.element === result.second.element
              ? "In traditional astrology, these signs share the same element."
              : "This traditional reading compares the two signs' elements."}
          </p>

          <div className="calculation-note">
            This is an illustrative astrology-based score, not a
            scientific measure of relationship compatibility.
          </div>
        </section>
      )}
    </div>
  );
}

export default Compatibility;