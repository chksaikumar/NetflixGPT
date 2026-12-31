import process from "node:process";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages serves the app from /NetflixGPT/. Vercel serves it from the root.
// Only Vercel runs api/tmdb.js, so other copies call it there.
if (!process.env.VERCEL) process.env.VITE_API_ORIGIN ??= "https://netflix-gpt-henna.vercel.app";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.VERCEL ? "/" : "/NetflixGPT/",
});
