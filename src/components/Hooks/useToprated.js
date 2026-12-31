import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchList } from "../../utils/TMDB";
import { setTopRatedMovies } from "../Redux/Store/moviesSlice";

const useToprated = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetchList("top_rated")
      .then((json) => dispatch(setTopRatedMovies(json.results || [])))
      .catch(() => dispatch(setTopRatedMovies([])));
  }, [dispatch]);
};

export default useToprated;
