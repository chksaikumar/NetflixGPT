import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchList } from "../../utils/TMDB";
import { setPopularMovies } from "../Redux/Store/moviesSlice";

const usePopularMovies = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetchList("popular")
      .then((json) => dispatch(setPopularMovies(json.results || [])))
      .catch(() => dispatch(setPopularMovies([])));
  }, [dispatch]);
};

export default usePopularMovies;
