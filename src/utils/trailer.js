// TMDB returns clips, teasers and trailers from several sites. Only YouTube ones can play here.
export const pickTrailer = (videos = []) => {
  const playable = videos.filter((v) => v.site === "YouTube");
  return playable.find((v) => v.type === "Trailer") || playable[0] || null;
};
