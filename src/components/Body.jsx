import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Login } from "./Login";
import Browse from "./Browse";
import ErrorPage from "./Error";

const appRouter = createBrowserRouter(
  [
    { path: "/", element: <Login />, errorElement: <ErrorPage /> },
    { path: "/browse", element: <Browse />, errorElement: <ErrorPage /> },
  ],
  { basename: import.meta.env.BASE_URL }
);

const Body = () => <RouterProvider router={appRouter} />;

export default Body;
