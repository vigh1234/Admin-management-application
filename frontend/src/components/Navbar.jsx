
import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const isAdmin = user?.role === "admin";

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-brand">
        <div className="navbar-logo">A</div>
        <h2>AdminPanel</h2>
      </div>

      {/* Navigation links */}
      <div className="navbar-links">
        {isAdmin ? (
          <>
            <NavLink to="/admin" end>Dashboard</NavLink>
            <NavLink to="/admin/users">Manage Users</NavLink>
            <NavLink to="/admin/tasks">Manage Tasks</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/user" end>Dashboard</NavLink>
            <NavLink to="/user/tasks">My Tasks</NavLink>
          </>
        )}
      </div>

      {/* User profile */}
      <div className="navbar-right">
        <div className="navbar-user">
          <div className="navbar-avatar">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div className="navbar-user-info">
            <span>{user?.name || "User"}</span>
            <small>{user?.role || "user"}</small>
          </div>
        </div>

        <button
          className="navbar-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
