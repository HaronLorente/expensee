import {
  createRouter,
  createRootRoute,
  createRoute,
  createBrowserHistory,
} from "@tanstack/react-router";
import { Root } from "./root";
import { Home } from "./routes/Home";
import { SignIn } from "./routes/SignIn";
import { Register } from "./routes/Register";

const rootRoute = createRootRoute({ component: Root });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const signInRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signin",
  component: SignIn,
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: Register,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  signInRoute,
  registerRoute,
]);

export const router = createRouter({
  routeTree,
  history: createBrowserHistory(),
});
