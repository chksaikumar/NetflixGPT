// Asks TMDB for the film lists and trailers, so the access token stays on the server.
// Set TMDB_TOKEN in the Vercel project's environment variables.
import process from "node:process";
import { tmdbPath } from "../src/utils/tmdbPath.js";

// Copies of this app on hosts that cannot run functions.
const OTHER_SITES = ["https://chksaikumar.github.io", "https://netflixgpt-17256.web.app"];

export default async function handler(request, response) {
  const { origin } = request.headers;
  response.setHeader("Vary", "Origin");
  if (OTHER_SITES.includes(origin)) response.setHeader("Access-Control-Allow-Origin", origin);

  const path = request.method === "GET" ? tmdbPath(request.query) : null;
  if (!path) return response.status(400).json({ error: "Unknown request" });
  if (!process.env.TMDB_TOKEN) return response.status(500).json({ error: "TMDB_TOKEN is not set" });

  try {
    const answer = await fetch(`https://api.themoviedb.org/3/movie/${path}`, {
      headers: { accept: "application/json", Authorization: `Bearer ${process.env.TMDB_TOKEN}` },
      signal: AbortSignal.timeout(8000),
    });
    if (!answer.ok) return response.status(502).json({ error: "TMDB did not answer" });
    response.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    return response.status(200).json(await answer.json());
  } catch {
    return response.status(502).json({ error: "TMDB did not answer" });
  }
}
