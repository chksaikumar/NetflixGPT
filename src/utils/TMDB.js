// Film data comes through this app's own function (api/tmdb.js), which holds the TMDB token.
// GitHub Pages and Firebase cannot run it, so those copies ask the one on Vercel.
const API = `${import.meta.env.VITE_API_ORIGIN ?? ""}/api/tmdb`;

const ask = async (query) => {
  const response = await fetch(`${API}?${query}`);
  if (!response.ok) throw new Error("No film data");
  return response.json();
};

export const fetchList = (list) => ask(`list=${list}`);
export const fetchVideos = (movieId) => ask(`trailer=${movieId}`);
