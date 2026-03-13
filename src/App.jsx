import React from "react";
import "./App.css";
import { SettingsProvider } from "./SettingsContext";
import { RoleProvider } from "./RoleContext";
import Header from "./Header";
import Profile from "./Profile";
import Settings from "./Settings";

function App() {
  return (
    <RoleProvider>
      <SettingsProvider>
        <div className="app">
          <div className="container">
            <Header />
            <main>
              <div className="profile">
                <Profile />
              </div>
              <aside className="settings">
                <Settings />
              </aside>
            </main>
          </div>
        </div>
      </SettingsProvider>
    </RoleProvider>
  );
}

export default App;