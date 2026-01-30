import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar">
      <NavLink className="nav-link" to="/ex1">
        Exercise 1
      </NavLink>
      <NavLink className="nav-link" to="/ex2">
        Exercise 2
      </NavLink>
      <NavLink className="nav-link" to="/ex3">
        Exercise 3
      </NavLink>
      <NavLink className="nav-link" to="/ex4">
        Exercise 4
      </NavLink>
    </nav>
  );
}

export default NavBar;
