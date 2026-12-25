import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../../utils/TMDB";
import { setUpcomingMovies } from "../Redux/Store/moviesSlice";

const useUpcomingMovies = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/movie/upcoming", API_OPTIONS)
      .then((res) => res.json())
      .then((json) => dispatch(setUpcomingMovies(json.results || [])))
      .catch(() => dispatch(setUpcomingMovies([])));
  }, [dispatch]);
};

export default useUpcomingMovies;
