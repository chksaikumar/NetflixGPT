import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../../utils/TMDB";
import { setNowPlayingMovies } from "../Redux/Store/moviesSlice";

const useNowPlayingMovies = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/movie/now_playing", API_OPTIONS)
      .then((res) => res.json())
      .then((json) => dispatch(setNowPlayingMovies(json.results || [])))
      .catch(() => dispatch(setNowPlayingMovies([])));
  }, [dispatch]);
};

export default useNowPlayingMovies;
