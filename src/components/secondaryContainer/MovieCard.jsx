const MovieCard = ({ movie, index }) => {
  if (!movie.poster_path) return null;
  return (
    <a className="film" style={{ "--i": Math.min(index, 9) }} href={`https://www.themoviedb.org/movie/${movie.id}`} target="_blank" rel="noreferrer">
      <img loading="lazy" width="342" height="513" src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`} alt={movie.title} />
    </a>
  );
};

export default MovieCard;
