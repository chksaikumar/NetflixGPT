import { useSelector } from "react-redux";
import TitleInfo from "./maicontainer/TitleInfo";
import VideoContainer from "./maicontainer/VideoContainer";

const MainContainer = () => {
  const films = useSelector((store) => store.movies?.nowPlayingMovies);
  if (films == null) return <div className="stage waiting"><p>Loading films.</p></div>;
  if (!films.length) return <div className="stage waiting"><p>The film lists didn't load. Check your connection and refresh.</p></div>;

  const film = films[0];
  return (
    <section className="stage">
      <VideoContainer film={film} />
      <TitleInfo film={film} />
    </section>
  );
};

export default MainContainer;
