import { useEffect, useState } from "react";
import * as Astronomy from "astronomy-engine";
import {
  Orbit,
  Clock,
  RefreshCw,
  Sparkles
} from "lucide-react";

const planets = [
  { name: "Sun", body: Astronomy.Body.Sun, symbol: "☉" },
  { name: "Moon", body: Astronomy.Body.Moon, symbol: "☽" },
  { name: "Mercury", body: Astronomy.Body.Mercury, symbol: "☿" },
  { name: "Venus", body: Astronomy.Body.Venus, symbol: "♀" },
  { name: "Mars", body: Astronomy.Body.Mars, symbol: "♂" },
  { name: "Jupiter", body: Astronomy.Body.Jupiter, symbol: "♃" },
  { name: "Saturn", body: Astronomy.Body.Saturn, symbol: "♄" },
  { name: "Uranus", body: Astronomy.Body.Uranus, symbol: "♅" },
  { name: "Neptune", body: Astronomy.Body.Neptune, symbol: "♆" },
  { name: "Pluto", body: Astronomy.Body.Pluto, symbol: "♇" }
];

const zodiacSigns = [
  "Aries", "Taurus", "Gemini", "Cancer",
  "Leo", "Virgo", "Libra", "Scorpio",
  "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

function calculatePositions() {
  const time = Astronomy.MakeTime(new Date());

  return planets.map((planet) => {
    const vector = Astronomy.GeoVector(planet.body, time, true);
    const ecliptic = Astronomy.Ecliptic(vector);

    const longitude = (
      (ecliptic.elon % 360) + 360
    ) % 360;

    const signIndex = Math.floor(longitude / 30);
    const degree = longitude % 30;

    return {
      ...planet,
      sign: zodiacSigns[signIndex],
      degree: degree.toFixed(2),
      longitude: longitude.toFixed(2)
    };
  });
}

function PlanePositions() {
  const [now, setNow] = useState(new Date());
  const [positions, setPositions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    function updatePositions() {
      try {
        const updated = calculatePositions();
        setPositions(updated);
        setNow(new Date());
        setError("");
      } catch (err) {
        console.error("Astronomy calculation error:", err);
        setError("Unable to calculate astronomical positions.");
      }
    }

    updatePositions();

    const timer = setInterval(updatePositions, 30000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="dashboard planet-page">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">ASTRONOMICAL DATA</span>
          <h2>Planetary Positions</h2>
          <p>Calculated celestial positions using Astronomy Engine.</p>
        </div>
        <Orbit color="#e9bd72" size={30} />
      </div>

      <section className="hero-card">
        <div className="hero-content">
          <span className="hero-tag">
            <Sparkles size={15} /> LIVE ASTRONOMY
          </span>
          <h1>
            Explore the
            <br />
            <span>Planetary Positions</span>
          </h1>
          <p>
            View calculated tropical zodiac longitudes
            of the Sun, Moon and planets.
          </p>
          <div className="live-time">
            <Clock size={15} />
            {now.toLocaleDateString("en-IN")} ·{" "}
            {now.toLocaleTimeString("en-IN")}
          </div>
        </div>
      </section>

      <section className="planet-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">CURRENT CALCULATIONS</span>
            <h2>Celestial Positions</h2>
          </div>

          <div className="live-indicator">
            <span />
            LIVE
          </div>
        </div>

        {error && (
          <p className="astronomy-error">{error}</p>
        )}

        {!error && positions.length === 0 && (
          <p className="loading-text">
            Calculating planetary positions...
          </p>
        )}

        <div className="planet-grid">
          {positions.map((planet) => (
            <article className="planet-card" key={planet.name}>
              <div className="planet-card-top">
                <div className="planet-symbol">
                  {planet.symbol}
                </div>
                <span className="planet-name">
                  {planet.name}
                </span>
              </div>

              <h3>{planet.sign}</h3>

              <p>
                {planet.degree}°{" "}
                <span>within sign</span>
              </p>

              <div className="planet-progress">
                <div
                  style={{
                    width: `${(Number(planet.degree) / 30) * 100}%`
                  }}
                />
              </div>

              <div className="calculation-note">
                Ecliptic longitude: {planet.longitude}°
              </div>
            </article>
          ))}
        </div>

        <div className="calculation-note">
          <RefreshCw size={14} />
          Refreshes every 30 seconds · Geocentric tropical positions
        </div>
      </section>
    </div>
  );
}

export default PlanePositions;