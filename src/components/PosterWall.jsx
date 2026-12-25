// Drawn film posters on five tilted reels that run in opposite directions.
const SHAPES = ["sun", "peaks", "title", "moon", "road"];
const COLOURS = ["#ab9cf0", "#e4bd7d", "#5fd3ea", "#d95d7c", "#3f5fbf"];

const Poster = ({ n }) => (
  <svg viewBox="0 0 100 150" style={{ "--c": COLOURS[n % 5] }}>
    <rect width="100" height="150" rx="6" fill="var(--c)" />
    {SHAPES[n % 4] === "sun" && <circle cx="50" cy="58" r="25" />}
    {SHAPES[n % 4] === "peaks" && <path d="M8 98 38 42l20 34 12-18 22 40z" />}
    {SHAPES[n % 4] === "title" && <path d="M14 24h52v13H14zM14 46h34v13H14zM60 78h26v26H60z" />}
    {SHAPES[n % 4] === "moon" && <path d="M66 28a34 34 0 1 0 14 52 28 28 0 0 1-14-52z" />}
    <path d="M14 122h72v5H14zM14 133h44v5H14z" />
  </svg>
);

const PosterWall = () => (
  <div className="wall" aria-hidden="true">
    <div className="wall-tilt">
      {[0, 1, 2, 3, 4, 5, 6].map((col) => (
        <div className="reel" key={col} style={{ "--t": 46 + ((col * 7) % 5) * 6 + "s" }}>
          {[...Array(12)].map((_, i) => (
            <Poster key={i} n={(i % 6) * 2 + col * 3 + (i % 6 > 2 ? 1 : 0)} />
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default PosterWall;
