import { useEffect, useState } from "react";
import { getSettings } from "../services/settings";
import {
  Sparkles,
  Sun,
  Moon,
  ArrowRight,
  Clock3,
  CalendarDays,
  RefreshCw,
  Orbit
} from "lucide-react";

import { getCurrentCosmicData } from "../services/astronomy";

const PLANET_SYMBOLS = {
  Sun: "☉",
  Moon: "☽",
  Mercury: "☿",
  Venus: "♀",
  Mars: "♂",
  Jupiter: "♃",
  Saturn: "♄",
  Uranus: "♅",
  Neptune: "♆",
  Pluto: "♇"
};

function Dashboard() {
  const [now, setNow] = useState(new Date());
  const [cosmicData, setCosmicData] = useState(null);
  const [error, setError] = useState("");

  // Clock: har 1 second
  useEffect(() => {
    const clockTimer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(clockTimer);
  }, []);

  // Planets: har 1 minute
  useEffect(() => {
    const updatePlanets = () => {
      try {
        setCosmicData(getCurrentCosmicData(new Date()));
        setError("");
      } catch (err) {
        console.error("Astronomy calculation failed:", err);
        setError("Planetary data could not be calculated.");
      }
    };

    updatePlanets();
    const planetTimer = setInterval(updatePlanets, 60000);
    return () => clearInterval(planetTimer);
  }, []);

  const greeting =
    now.getHours() < 12
      ? "Good Morning"
      : now.getHours() < 17
      ? "Good Afternoon"
      : "Good Evening";

  const dateText = now.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const timeText = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  return (
    <div className="dashboard">
      <header className="topbar">
        <div>
          <p className="date-text">{dateText.toUpperCase()}</p>

          <h2>{greeting}, {getSettings().name || "Explorer"} ✨</h2>

          <p className="live-time">
            <Clock3 size={15} />
            {timeText}
          </p>
        </div>

        <div className="profile">
          <span>AK</span>
        </div>
      </header>

      <section className="hero-card">
        <div className="hero-content">
          <span className="hero-tag">
            <Sparkles size={15} />
            YOUR COSMIC JOURNEY
          </span>

          <h1>
            Discover Your
            <br />
            <span>Cosmic Path</span>
          </h1>

          <p>
            Explore the universe through real astronomical
            calculations and traditional astrology.
          </p>

          <button
            className="hero-button"
            onClick={() =>
              document
                .getElementById("planet-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Planet Positions
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="hero-symbol">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <Sun size={105} strokeWidth={1} />
          <Moon size={34} className="moon-icon" />
        </div>
      </section>

      <section className="cosmic-info">
        <div className="cosmic-info-card">
          <CalendarDays size={22} />
          <div>
            <span>Current Date</span>
            <strong>{dateText}</strong>
          </div>
        </div>

        <div className="cosmic-info-card">
          <Clock3 size={22} />
          <div>
            <span>Local Time</span>
            <strong>{timeText}</strong>
          </div>
        </div>

        <div className="cosmic-info-card">
          <Orbit size={22} />
          <div>
            <span>Calculation</span>
            <strong>Live Astronomy</strong>
          </div>
        </div>
      </section>

      <section className="planet-section" id="planet-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">ASTRONOMICAL DATA</span>
            <h2>Planetary Positions</h2>
            <p>Current geocentric sidereal (Lahiri) positions</p>
          </div>

          <span className="live-indicator">
            <span></span>
            LIVE
          </span>
        </div>

        {error && <div className="astronomy-error">{error}</div>}

        {!cosmicData && !error && (
          <p className="loading-text">
            Calculating planetary positions...
          </p>
        )}

        {cosmicData && (
          <>
            <div className="planet-grid">
              {cosmicData.planets.map((planet) => (
                <article className="planet-card" key={planet.name}>
                  <div className="planet-card-top">
                    <span className="planet-symbol">
                      {PLANET_SYMBOLS[planet.name]}
                    </span>

                    <span className="planet-name">{planet.name}</span>
                  </div>

                  <h3>{planet.sign}</h3>

                  <p>
                    {planet.degree.toFixed(2)}°
                    <span> in {planet.sign}</span>
                  </p>

                  <div className="planet-progress">
                    <div
                      style={{ width: `${(planet.degree / 30) * 100}%` }}
                    />
                  </div>
                </article>
              ))}
            </div>

            <p className="calculation-note">
              <RefreshCw size={13} />
              Last calculated:{" "}
              {cosmicData.date.toLocaleTimeString("en-IN")}
              {" "}· Refreshes every minute
            </p>
          </>
        )}
      </section>
    </div>
  );
}

export default Dashboard;