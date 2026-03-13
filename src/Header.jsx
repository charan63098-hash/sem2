import React, { useContext } from "react";
import { SettingsContext } from "./SettingsContext";

function Header() {
  const { language } = useContext(SettingsContext);

  return <h2>Language: {language}</h2>;
}

export default Header;