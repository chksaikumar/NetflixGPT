import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../../utils/TMDB";
import { setPopularMovies } from "../Redux/Store/moviesSlice";

const usePopularMovies = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/movie/popular", API_OPTIONS)
      .then((res) => res.json())
      .then((json) => dispatch(setPopularMovies(json.results || [])))
      .catch(() => dispatch(setPopularMovies([])));
  }, [dispatch]);
};

export default usePopularMovies;
