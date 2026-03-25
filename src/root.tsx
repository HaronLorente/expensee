import { Outlet, Link } from "@tanstack/react-router";

export function Root() {
  return (
    <>
      {/* <nav>
        <Link to="/">Home</Link> | <Link to="/signin">Sign In</Link> |{" "}
        <Link to="/register">Register</Link>
      </nav>
      <hr /> */}
      <Outlet />
    </>
  );
}
