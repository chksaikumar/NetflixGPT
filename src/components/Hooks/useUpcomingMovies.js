import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchList } from "../../utils/TMDB";
import { setUpcomingMovies } from "../Redux/Store/moviesSlice";

const useUpcomingMovies = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetchList("upcoming")
      .then((json) => dispatch(setUpcomingMovies(json.results || [])))
      .catch(() => dispatch(setUpcomingMovies([])));
  }, [dispatch]);
};

export default useUpcomingMovies;
