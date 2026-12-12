import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Schriften liegen im eigenen Build, es wird nichts von fremden Servern geladen.
import "@fontsource-variable/geist/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import "./styles/index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
