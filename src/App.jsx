import {  useState } from "react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Horoscope from "./components/Horoscope";
import BirthChart from "./components/BirthChart";
import Compatibility from "./components/Compatibility";
import PlanePositions from "./components/PlanePositions";
import SavedReadings from "./components/SavedReadings"
import Kundli from "./components/Kundli";
import AstroChat from "./components/AstroChat";
import Settings from "./components/Settings";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;

        case "Kundli Generator":
        return <Kundli/>;

        case "Astro Chat":
          return <AstroChat/>;


      case "Daily Horoscope":
        return <Horoscope />;

      case "Birth Chart":
        return <BirthChart />;
        case "Saved Readings":
            return<SavedReadings/>;
            case "Settings":
  return <Settings />;

      case "Kundli Generator":
        return (
          <div className="planet-section">
            <h2>Kundli Generator</h2>
            <p>
              Vedic Kundli generation module is being developed.
              Birth Chart and Kundli will have separate features.
            </p>
          </div>
        );

      case "Compatibility":
        return <Compatibility />;

      case "Planet Position":
      case "Planet Positions":
        return <PlanePositions />;

      case "Astro Chat":
        return (
          <div className="planet-section">
            <h2>Astro Chat</h2>
            <p>
              AI chat integration is not connected yet.
              We will connect a real AI service next.
            </p>
          </div>
        );
        case "Settings":
  return (
    <div className="planet-section">
      <h2>Settings</h2>
      <p>AstroGuide settings module is being developed.</p>
    </div>
  );

      case "Saved Readings":
        return (
          <div className="planet-section">
            <h2>Saved Readings</h2>
            <p>
              Reading storage is not connected yet.
              We will add persistent saving next.
            </p>
          </div>
        );

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        {renderPage()}
      </main>
    </div>
    
  );

}

export default App;