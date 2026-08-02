import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// The Android build loads files from the device, not a web server, so it needs
// relative asset paths and no service worker (the SW would cache the app inside
// the app and make updates unpredictable). `npm run build:app` sets CAP=1.
const isApp = process.env.CAP === "1";

export default defineConfig({
  // GitHub Pages serves project sites from /<repo-name>/, so the CI workflow
  // passes BASE_PATH. Netlify, Vercel and custom domains serve from the root,
  // where BASE_PATH is unset and this falls back to "/".
  base: isApp ? "./" : process.env.BASE_PATH || "/",
  plugins: [
    react(),
    !isApp && VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "apple-touch-icon.png"],
      manifest: {
        name: "OutputLab",
        short_name: "OutputLab",
        description: "Prayer, recitation, habits, sleep, reflection, focus and schedule — kept in one place.",
        theme_color: "#0E7490",
        background_color: "#E9F4F9",
        display: "standalone",
        orientation: "portrait",
        start_url: ".",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
      },
      workbox: { globPatterns: ["**/*.{js,css,html,svg,png,woff2}"] }
    })
  ].filter(Boolean)
});
