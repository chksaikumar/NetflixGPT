const LISTS = ["now_playing", "upcoming", "popular", "top_rated"];

/** The TMDB address for a request, or null when it is not one this app makes. */
export const tmdbPath = ({ list, trailer } = {}) => {
  if (LISTS.includes(list)) return list;
  if (typeof trailer === "string" && /^\d{1,10}$/.test(trailer)) return `${trailer}/videos`;
  return null;
};
