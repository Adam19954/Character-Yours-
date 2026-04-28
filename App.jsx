import React from "react";
import { createRoot } from "react-dom/client";
import CharacterYourWebsite from "./App.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CharacterYourWebsite />
  </React.StrictMode>
);
