import { useSelector } from "react-redux";
import MovieList from "./secondaryContainer/MovieList";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);
  const rows = [
    ["Now Playing", movies?.nowPlayingMovies],
    ["Popular", movies?.popularMovies],
    ["Upcoming", movies?.upcomingMovies],
    ["Top Rated", movies?.TopratedMovies],
  ];

  return (
    <div className="rows">
      {rows.map(([title, films]) => films?.length > 0 && <MovieList key={title} title={title} movies={films} />)}
      <p className="note">Film details and pictures come from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB. A practice project, not connected to Netflix.</p>
    </div>
  );
};

export default SecondaryContainer;
