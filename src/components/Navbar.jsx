import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav style={styles.nav}>
      <h2>ComplexBookings</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/shops">Shops</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        {!user ? (
          <Link to="/login">Login</Link>
        ) : (
          <button onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "1rem",
    background: "#111",
    color: "#fff",
  },
};

export default Navbar;
