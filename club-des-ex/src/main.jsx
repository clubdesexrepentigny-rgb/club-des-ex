import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Permet de taper les NIP au clavier physique, en plus des clics.
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target, tag = t && t.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
  let want = null;
  if (/^[0-9]$/.test(e.key)) want = e.key;
  else if (e.key === "Backspace" || e.key === "Delete") want = "DEL";
  else if (e.key === "Enter") want = "✓";
  else if (e.key === "Escape") want = "✕";
  if (!want) return;
  const keys = Array.from(document.querySelectorAll(".pin-key"))
    .filter(b => b.offsetParent !== null && (b.textContent || "").trim() === want);
  if (!keys.length) return;
  e.preventDefault();
  keys[keys.length - 1].click();
});
