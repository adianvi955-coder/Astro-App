import {
  LayoutDashboard,
  Sparkles,
  CalendarDays,
  Orbit,
  Heart,
  MessageCircle,
  Bookmark,
  Settings
} from "lucide-react";

function Sidebar({ activePage = "Dashboard", setActivePage = () => {} }) {

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Daily Horoscope", icon: Sparkles },
    { name: "Birth Chart", icon: CalendarDays },
    { name: "Kundli Generator", icon: Orbit },
    { name: "Compatibility", icon: Heart },
    { name: "Astro Chat", icon: MessageCircle },
    { name: "Saved Readings", icon: Bookmark },
    { name: "Planet Positions", icon: Orbit }
  ];

  return (
    <aside className="sidebar">

      <div className="logo">
        <Sparkles size={28} />
        <h2>AstroGuide</h2>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-link ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button
          className={`nav-link ${
            activePage === "Settings" ? "active" : ""
          }`}
          onClick={() => setActivePage("Settings")}
        >
          <Settings size={19} />
          Settings
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;