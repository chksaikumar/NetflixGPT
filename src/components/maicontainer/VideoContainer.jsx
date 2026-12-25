import { useSelector } from "react-redux";
import useTrailer from "../Hooks/useTrailer";

const VideoContainer = ({ film }) => {
  useTrailer(film.id);
  const trailer = useSelector((store) => store.movies?.TrailerVideo);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div className="screen">
      {film.backdrop_path && <img src={`https://image.tmdb.org/t/p/w1280${film.backdrop_path}`} alt="" />}
      {trailer && !still && (
        <iframe
          src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailer.key}`}
          title={`${film.title} trailer`}
          allow="autoplay; encrypted-media"
          tabIndex={-1}
        />
      )}
    </div>
  );
};

export default VideoContainer;
