import { Link } from "react-router-dom";
import PosterWall from "./PosterWall";

const ErrorPage = () => (
  <main className="door">
    <PosterWall />
    <div className="panel">
      <h1>This page isn't showing</h1>
      <p>The address may be wrong, or something failed to load.</p>
      <Link className="go" to="/">Back to the start</Link>
    </div>
  </main>
);

export default ErrorPage;
