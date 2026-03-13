import React, { useContext, useState } from "react";
import { SettingsContext } from "./SettingsContext";
import "./Settings.css";

function Settings() {
  const { language, setLanguage, notifications, setNotifications } =
    useContext(SettingsContext);

  const [theme, setTheme] = useState("Light");
  const [autoUpdate, setAutoUpdate] = useState(true);

  return (
    <div className="settings-row">
      <div className="settings-box">
      <button
        className="settings-button"
        onClick={() => setLanguage("Telugu")}
      >
        Change Language
      </button>

      <button
        className="settings-button"
        onClick={() => setNotifications(!notifications)}
      >
        Toggle Notifications
      </button>

      <p className="settings-text">Language: {language}</p>
      <p className="settings-text">Notifications: {notifications ? "On" : "Off"}</p>
      </div>

      <div className="settings-box">
        <button
          className="settings-button"
          onClick={() => setTheme(theme === "Light" ? "Dark" : "Light")}
        >
          Toggle Theme
        </button>

        <button
          className="settings-button"
          onClick={() => setAutoUpdate(!autoUpdate)}
        >
          Toggle Auto-Update
        </button>

        <p className="settings-text">Theme: {theme}</p>
        <p className="settings-text">Auto-Update: {autoUpdate ? "On" : "Off"}</p>
      </div>
    </div>
  );
}

export default Settings;