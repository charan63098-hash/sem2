import React, { createContext, useState } from "react";

export const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [language, setLanguage] = useState("English");
  const [notifications, setNotifications] = useState(true);

  return (
    <SettingsContext.Provider
      value={{ language, setLanguage, notifications, setNotifications }}
    >
      {children}
    </SettingsContext.Provider>
  );
}
