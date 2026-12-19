import { useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  Sparkles,
  Search,
} from "lucide-react";

import {
  calculatePlanetaryPositions,
  calculateAscendant,
  calculateNodes,
} from "../services/astronomy";
import { saveReading } from "../services/savedReadings";
import { localBirthToUTC } from "./BirthChart";

const SHORT = {
  Sun: "Su", Moon: "Mo", Mercury: "Me", Venus: "Ve", Mars: "Ma",
  Jupiter: "Ju", Saturn: "Sa", Rahu: "Ra", Ketu: "Ke",
};

// North Indian chart: har house ka center (400x400 box)
const HOUSE_POS = [
  [200, 100], [100, 40], [40, 100], [100, 200],
  [40, 300], [100, 360], [200, 300], [300, 360],
  [360, 300], [300, 200], [360, 100], [300, 40],
];

function KundliChart({ ascendant, grahas }) {
  return (
    <svg viewBox="0 0 400 400" className="kundli-svg">
      <rect x="2" y="2" width="396" height="396" />
      <line x1="2" y1="2" x2="398" y2="398" />
      <line x1="398" y1="2" x2="2" y2="398" />
      <polygon points="200,2 398,200 200,398 2,200" />

      {HOUSE_POS.map(([x, y], h) => {
        const signNumber = ((ascendant.signIndex + h) % 12) + 1;
        const inHouse = grahas.filter(
          (g) => (g.signIndex - ascendant.signIndex + 12) % 12 === h
        );

        const lines = [];
        for (let i = 0; i < inHouse.length; i += 2) {
          lines.push(
            inHouse.slice(i, i + 2).map((g) => SHORT[g.name]).join(" ")
          );
        }

        return (
          <g key={h}>
            <text x={x} y={y - 14} textAnchor="middle" className="kundli-sign">
              {signNumber}
            </text>
            <text x={x} y={y + 4} textAnchor="middle" className="kundli-planets">
              {lines.map((line, i) => (
                <tspan key={i} x={x} dy={i === 0 ? 0 : 15}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Kundli() {
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [birthPlace, setBirthPlace] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    if (!result) return;

    saveReading({
      type: "Kundli",
      title: `Kundli: ${result.place}`,
      birthDate,
      birthTime,
      place: result.place,
      lagna: `${result.ascendant.sign} ${result.ascendant.degree}°`,
      planets: result.grahas.map((g) => ({
        name: g.name,
        sign: g.sign,
        degree: g.degree,
        house: g.house,
      })),
    });

    setSaved(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setResult(null);
    setSaved(false);

    if (!birthDate || !birthTime || !birthPlace.trim()) {
      setMessage("Please enter all birth details.");
      return;
    }

    setLoading(true);

    try {
      const geoUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
      geoUrl.search = new URLSearchParams({
        name: birthPlace.trim(),
        count: "1",
        language: "en",
        format: "json",
      }).toString();

      const response = await fetch(geoUrl.toString());
      if (!response.ok) {
        throw new Error(`Location service error (${response.status}).`);
      }

      const data = await response.json();
      if (!data.results?.length) {
        throw new Error("City not found. Try a city name like Patna or Delhi.");
      }

      const location = data.results[0];
      if (!location.timezone) {
        throw new Error("Timezone could not be found for this location.");
      }

      const utcDate = localBirthToUTC(birthDate, birthTime, location.timezone);
      if (Number.isNaN(utcDate.getTime())) {
        throw new Error("Please enter a valid birth date and time.");
      }

      const ascendant = calculateAscendant(
        utcDate,
        location.latitude,
        location.longitude
      );

      const all = [
        ...calculatePlanetaryPositions(utcDate),
        ...calculateNodes(utcDate),
      ];

      const grahas = all
        .filter((p) => SHORT[p.name])
        .map((p) => {
          const signIndex = Math.floor(p.longitude / 30);
          return {
            ...p,
            signIndex,
            house: ((signIndex - ascendant.signIndex + 12) % 12) + 1,
          };
        });

      setResult({
        place: `${location.name}${location.country ? ", " + location.country : ""}`,
        ascendant,
        grahas,
      });
      setMessage("Kundli generated successfully.");
    } catch (error) {
      console.error("Kundli Error:", error);
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dashboard">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">VEDIC ASTROLOGY</span>
          <h2>Kundli Generator</h2>
          <p>Lagna chart with planets placed in 12 houses.</p>
        </div>
        <Sparkles color="#e9bd72" size={30} />
      </div>

      <section className="birth-form-card">
        <h2>Enter Birth Details</h2>
        <p className="form-description">
          Use the local date and time at your birthplace.
        </p>

        <form onSubmit={handleSubmit}>
          <label>
            <CalendarDays size={17} />
            Date of Birth
          </label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            required
          />

          <label>
            <Clock size={17} />
            Exact Birth Time
          </label>
          <input
            type="time"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
            required
          />

          <label>
            <MapPin size={17} />
            Birth Place
          </label>
          <div className="birth-location-input">
            <input
              type="text"
              placeholder="Example: Patna, India"
              value={birthPlace}
              onChange={(e) => setBirthPlace(e.target.value)}
              required
            />
            <Search size={19} />
          </div>

          <button className="hero-button" type="submit" disabled={loading}>
            {loading ? "Calculating..." : "Generate Kundli"}
            <Sparkles size={17} />
          </button>
        </form>

        {message && (
          <p className="birth-message" role="status">
            {message}
          </p>
        )}
      </section>

      {result && (
        <section className="birth-form-card">
          <h2>
            <Sparkles size={20} />
            Lagna Kundli
          </h2>

          <p className="form-description">{result.place}</p>

          <p>
            Lagna (Ascendant): <strong>{result.ascendant.sign}</strong>{" "}
            {result.ascendant.degree}°
          </p>

          <KundliChart ascendant={result.ascendant} grahas={result.grahas} />

          <div className="planet-results">
            {result.grahas.map((g) => (
              <div className="planet-result-row" key={g.name}>
                <strong>{g.name}</strong>
                <span>
                  {g.sign} {g.degree}°
                </span>
                <span>House {g.house}</span>
              </div>
            ))}
          </div>

          <button
            className="hero-button"
            type="button"
            onClick={handleSave}
            disabled={saved}
          >
            {saved ? "Saved ✓" : "Save Reading"}
          </button>

          <p className="form-description">
            Approximate Lahiri sidereal positions, whole-sign houses.
            Rahu/Ketu are mean nodes. Numbers in the chart are sign numbers
            (1 = Aries ... 12 = Pisces).
          </p>
        </section>
      )}
    </div>
  );
}

export default Kundli;