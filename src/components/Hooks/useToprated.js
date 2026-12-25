import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../../utils/TMDB";
import { setTopRatedMovies } from "../Redux/Store/moviesSlice";

const useToprated = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/movie/top_rated", API_OPTIONS)
      .then((res) => res.json())
      .then((json) => dispatch(setTopRatedMovies(json.results || [])))
      .catch(() => dispatch(setTopRatedMovies([])));
  }, [dispatch]);
};

export default useToprated;
