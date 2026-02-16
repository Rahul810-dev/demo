import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import Arena from "./pages/Arena";
import ArenaDetail from "./pages/ArenaDetail";
import About from "./pages/About";
import Rules from "./pages/Rules";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/arena",
    Component: Arena,
  },
  {
    path: "/arena/:arenaId",
    Component: ArenaDetail,
  },
  {
    path: "/about",
    Component: About,
  },
  {
    path: "/rules",
    Component: Rules,
  },
  {
    path: "/contact",
    Component: Contact,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
