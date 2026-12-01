import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AdminDashboard.css";

const AdminDashboard = () => {
    const { user, logout } = useAuth();

    return (
        <div className="dashboard-container">
            <div className="dashboard-card">
                <h1>Admin Dashboard</h1>

                <div className="dashboard-welcome">
                    <h3>Welcome, {user?.name}</h3>
                    <p>Role: <span>{user?.role}</span></p>
                </div>

                <nav>
                    <ul>
                        <li>
                            <Link to="/admin/users">Manage Users</Link>
                        </li>
                        <li>
                            <Link to="/admin/tasks">Manage Tasks</Link>
                        </li>
                    </ul>
                </nav>

                <button onClick={logout}>Logout</button>
            </div>
        </div>
    );
};

export default AdminDashboard;