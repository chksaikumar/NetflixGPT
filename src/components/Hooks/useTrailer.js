import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchVideos } from "../../utils/TMDB";
import { pickTrailer } from "../../utils/trailer";
import { setTrailerVideo } from "../Redux/Store/moviesSlice";

const useTrailer = (movieId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetchVideos(movieId)
      .then((json) => dispatch(setTrailerVideo(pickTrailer(json.results))))
      .catch(() => dispatch(setTrailerVideo(null)));
  }, [movieId, dispatch]);
};

export default useTrailer;
