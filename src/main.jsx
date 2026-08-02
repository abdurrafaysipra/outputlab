import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

/* ------------------------------------------------------------------ *
 * Storage shim
 *
 * Inside Claude, artifacts are handed a `window.storage` object. Nothing
 * like that exists on the open web, so App.jsx would have no way to save
 * anything. Rather than edit the app, we provide the same four methods
 * backed by localStorage — so App.jsx stays byte-for-byte identical to
 * the artifact and can be re-pasted whenever it changes.
 *
 * Note the `get` behaviour: the real API throws for a key that was never
 * written, and App.jsx relies on that to detect a first run. localStorage
 * returns null instead, so we throw to match.
 * ------------------------------------------------------------------ */

const PREFIX = "outputlab:";

if (!window.storage) {
  window.storage = {
    async get(key) {
      const value = localStorage.getItem(PREFIX + key);
      if (value === null) throw new Error(`No value stored for "${key}"`);
      return { key, value, shared: false };
    },
    async set(key, value) {
      localStorage.setItem(PREFIX + key, value);
      return { key, value, shared: false };
    },
    async delete(key) {
      localStorage.removeItem(PREFIX + key);
      return { key, deleted: true, shared: false };
    },
    async list(prefix = "") {
      const keys = Object.keys(localStorage)
        .filter((k) => k.startsWith(PREFIX + prefix))
        .map((k) => k.slice(PREFIX.length));
      return { keys, prefix, shared: false };
    },
  };
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
