import { useSelector } from "react-redux";

const TitleInfo = ({ film }) => {
  const trailer = useSelector((store) => store.movies?.TrailerVideo);
  return (
    <div className="headline">
      <h1>{film.title}</h1>
      <p>{film.overview}</p>
      <div>
        {trailer && <a className="go" href={`https://www.youtube.com/watch?v=${trailer.key}`} target="_blank" rel="noreferrer">Play with sound</a>}
        <a className="quiet" href={`https://www.themoviedb.org/movie/${film.id}`} target="_blank" rel="noreferrer">More about it</a>
      </div>
    </div>
  );
};

export default TitleInfo;
