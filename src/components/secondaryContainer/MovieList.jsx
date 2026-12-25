import { useEffect, useRef, useState } from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.1 });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <section ref={ref} id={title.toLowerCase().replace(" ", "-")} className={"row" + (seen ? " seen" : "")}>
      <h2>{title}</h2>
      <div className="strip" tabIndex={0} role="group" aria-label={title}>
        {movies.map((movie, i) => (
          <MovieCard key={movie.id} movie={movie} index={i} />
        ))}
      </div>
    </section>
  );
};

export default MovieList;
