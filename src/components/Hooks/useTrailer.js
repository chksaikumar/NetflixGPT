import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../../utils/TMDB";
import { pickTrailer } from "../../utils/trailer";
import { setTrailerVideo } from "../Redux/Store/moviesSlice";

const useTrailer = (movieId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos`, API_OPTIONS)
      .then((res) => res.json())
      .then((json) => dispatch(setTrailerVideo(pickTrailer(json.results))))
      .catch(() => dispatch(setTrailerVideo(null)));
  }, [movieId, dispatch]);
};

export default useTrailer;
