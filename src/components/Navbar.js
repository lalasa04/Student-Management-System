import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="navbar">
      <h2>🎓 B.Tech Student Portal</h2>

      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/add">Add Student</Link>
        <Link to="/search">Search</Link>
        <Link to="/student-profile">Profiles</Link>

        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}