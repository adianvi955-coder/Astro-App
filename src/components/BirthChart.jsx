import { useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  Sparkles,
  Search,
  Globe
} from "lucide-react";

import { calculatePlanetaryPositions } from "../services/astronomy";

 export function localBirthToUTC(dateString, timeString, timeZone) {
  const [year, month, day] = dateString.split("-").map(Number);
  const [hour, minute] = timeString.split(":").map(Number);

  const targetTime = Date.UTC(
    year, month - 1, day, hour, minute
  );

  let utcTime = targetTime;

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  // Convert the birthplace's local time into UTC.
  for (let i = 0; i < 4; i++) {
    const parts = formatter.formatToParts(new Date(utcTime));
    const values = {};

    parts.forEach((part) => {
      if (part.type !== "literal") {
        values[part.type] = Number(part.value);
      }
    });

    const representedTime = Date.UTC(
      values.year,
      values.month - 1,
      values.day,
      values.hour,
      values.minute
    );

    utcTime += targetTime - representedTime;
  }

  return new Date(utcTime);
}

function BirthChart() {
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [birthPlace, setBirthPlace] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();

    setMessage("");
    setResult(null);

    if (!birthDate || !birthTime || !birthPlace.trim()) {
      setMessage("Please enter all birth details.");
      return;
    }

    setLoading(true);

    try {
      const geoUrl = new URL(
        "https://geocoding-api.open-meteo.com/v1/search"
      );

      geoUrl.search = new URLSearchParams({
        name: birthPlace.trim(),
        count: "1",
        language: "en",
        format: "json",
      }).toString();

      const response = await fetch(geoUrl.toString());

      if (!response.ok) {
        throw new Error(
          `Location service error (${response.status}).`
        );
      }

      const locationData = await response.json();

      if (!locationData.results?.length) {
        throw new Error(
          "City not found. Try a city name like Patna or Delhi."
        );
      }

      const location = locationData.results[0];

      if (!location.timezone) {
        throw new Error(
          "Timezone could not be found for this location."
        );
      }

      const utcDate = localBirthToUTC(
        birthDate,
        birthTime,
        location.timezone
      );

      if (Number.isNaN(utcDate.getTime())) {
        throw new Error("Please enter a valid birth date and time.");
      }

      const planets = calculatePlanetaryPositions(utcDate);

      setResult({
        location: location.name,
        country: location.country || "",
        timezone: location.timezone,
        latitude: location.latitude,
        longitude: location.longitude,
        utcDate: utcDate.toISOString(),
        planets,
      });

      setMessage("Planetary calculations completed successfully.");

    } catch (error) {
      console.error("Birth Chart Error:", error);
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dashboard">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">
            YOUR COSMIC IDENTITY
          </span>
          <h2>Birth Chart Generator</h2>
          <p>Enter your birth details to calculate planetary positions.</p>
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

          <button
            className="hero-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Calculating..." : "Calculate Birth Chart"}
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
            Planetary Positions
          </h2>

          <p className="form-description">
            {result.location}, {result.country}
          </p>

          <p>
            <Globe size={15} /> Timezone: {result.timezone}
          </p>

          <p>
            Latitude: {result.latitude}°
            {" | "}
            Longitude: {result.longitude}°
          </p>

          <p>
            Birth time in UTC: {new Date(result.utcDate).toUTCString()}
          </p>

          <div className="planet-results">
            {result.planets.map((planet) => (
              <div className="planet-result-row" key={planet.name}>
                <strong>{planet.name}</strong>
                <span>{planet.sign}</span>
                <span>{planet.degree}°</span>
              </div>
            ))}
          </div>

          <p className="form-description">
            These are approximate Lahiri-style sidereal
            planetary positions. Ascendant and house calculations
            are not included in this version.
          </p>
        </section>
      )}
    </div>
  );
}

export default BirthChart;