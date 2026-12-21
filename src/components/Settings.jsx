import { useState } from "react";
import { User, Trash2, Save } from "lucide-react";

import { getSettings, saveSettings } from "../services/settings";
import { getSavedReadings, clearReadings } from "../services/savedReadings";

function Settings() {
  const [name, setName] = useState(() => getSettings().name);
  const [count, setCount] = useState(() => getSavedReadings().length);
  const [message, setMessage] = useState("");

  function handleSave(e) {
    e.preventDefault();
    saveSettings({ name: name.trim() });
    setMessage("Settings saved.");
  }

  function handleClear() {
    if (!window.confirm("Delete all saved readings? This cannot be undone.")) {
      return;
    }
    clearReadings();
    setCount(0);
    setMessage("All saved readings deleted.");
  }

  return (
    <div className="dashboard">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">PREFERENCES</span>
          <h2>Settings</h2>
          <p>Manage your profile and saved data.</p>
        </div>
      </div>

      <section className="birth-form-card">
        <h2>Profile</h2>
        <p className="form-description">
          Your name is shown in the Dashboard greeting.
        </p>

        <form onSubmit={handleSave}>
          <label>
            <User size={17} />
            Your Name
          </label>
          <input
            type="text"
            placeholder="Example: Aditya"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={30}
          />

          <button className="hero-button" type="submit">
            Save Settings
            <Save size={17} />
          </button>
        </form>
      </section>

      <section className="birth-form-card">
        <h2>Saved Data</h2>
        <p className="form-description">
          You have {count} saved reading{count === 1 ? "" : "s"} stored in
          this browser.
        </p>

        <button
          className="hero-button"
          type="button"
          onClick={handleClear}
          disabled={count === 0}
        >
          Delete All Saved Readings
          <Trash2 size={17} />
        </button>
      </section>

      {message && (
        <p className="birth-message" role="status">
          {message}
        </p>
      )}
    </div>
  );
}

export default Settings;