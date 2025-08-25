// src/components/Navbar.js
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, login, logout } = useAuth();

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>🔗 URLShorty</h2>
      <div style={styles.links}>
        {!user && (
          <>
            <Link to="/signup" style={styles.link}>Signup</Link>
            <Link to="/login" style={styles.link}>Login</Link>
          </>
        )}
        {user && (
          <>
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            <button onClick={logout} style={styles.button}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#282c34",
    padding: "10px 20px",
    color: "#fff"
  },
  logo: {
    margin: 0
  },
  links: {
    display: "flex",
    gap: "15px"
  },
  link: {
    color: "#61dafb",
    textDecoration: "none"
  },
  button: {
    backgroundColor: "#61dafb",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer"
  }
};

export default Navbar;
