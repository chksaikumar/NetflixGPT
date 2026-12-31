import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchList } from "../../utils/TMDB";
import { setNowPlayingMovies } from "../Redux/Store/moviesSlice";

const useNowPlayingMovies = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetchList("now_playing")
      .then((json) => dispatch(setNowPlayingMovies(json.results || [])))
      .catch(() => dispatch(setNowPlayingMovies([])));
  }, [dispatch]);
};

export default useNowPlayingMovies;
