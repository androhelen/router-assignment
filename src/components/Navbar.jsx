import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      style={{
        padding: "15px",
        background: "#222",
        textAlign: "center",
      }}
    >
      <NavLink
        to="/"
        style={({ isActive }) => ({
          color: isActive ? "yellow" : "white",
          marginRight: "20px",
          textDecoration: "none",
          fontWeight: "bold",
        })}
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        style={({ isActive }) => ({
          color: isActive ? "yellow" : "white",
          marginRight: "20px",
          textDecoration: "none",
          fontWeight: "bold",
        })}
      >
        About
      </NavLink>

      <NavLink
        to="/users"
        style={({ isActive }) => ({
          color: isActive ? "yellow" : "white",
          marginRight: "20px",
          textDecoration: "none",
          fontWeight: "bold",
        })}
      >
        Users
      </NavLink>
    </nav>
  );
};

export default Navbar;
