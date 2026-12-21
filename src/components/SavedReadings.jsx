import { useState } from "react";
import { Bookmark, BookOpen, Trash2 } from "lucide-react";

import { getSavedReadings, deleteReading } from "../services/savedReadings";

function SavedReadings() {
  const [readings, setReadings] = useState(() => getSavedReadings());

  function handleDelete(id) {
    deleteReading(id);
    setReadings(getSavedReadings());
  }

  return (
    <div className="dashboard">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">YOUR PERSONAL LIBRARY</span>
          <h2>Saved Readings</h2>
          <p>All your saved cosmic readings in one place.</p>
        </div>
      </div>

      <div className="saved-stat">
        <Bookmark size={26} />
        <div>
          <strong>{readings.length}</strong>
          <span>Total Saved Readings</span>
        </div>
      </div>

      {readings.length === 0 ? (
        <div className="saved-empty">
          <BookOpen size={46} />
          <h3>No Saved Readings Yet</h3>
          <p>Your saved astrology readings will appear here.</p>
        </div>
      ) : (
        <div className="saved-list">
          {readings.map((r) => (
            <article className="saved-card" key={r.id}>
              <div className="saved-card-top">
                <div>
                  <h3>{r.title}</h3>
                  <p>
                    {r.birthDate} · {r.birthTime}
                    {r.lagna ? ` · Lagna: ${r.lagna}` : ""}
                  </p>
                  <p className="saved-date">
                    Saved on {new Date(r.savedAt).toLocaleString("en-IN")}
                  </p>
                </div>

                <button
                  type="button"
                  className="saved-delete"
                  onClick={() => handleDelete(r.id)}
                  aria-label="Delete reading"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="planet-results">
                {r.planets.map((p) => (
                  <div className="planet-result-row" key={p.name}>
                    <strong>{p.name}</strong>
                    <span>
                      {p.sign} {p.degree}°
                    </span>
                    <span>{p.house ? `House ${p.house}` : ""}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedReadings;
export function clearReadings() {
  localStorage.removeItem(KEY);
}
