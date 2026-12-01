import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./UserDashboard.css";

const UserDashboard = () => {
    const { user, logout } = useAuth();

    return (
        <div className="user-dashboard-container">
            <div className="user-dashboard-card">
                <h1>User Dashboard</h1>

                <div className="user-dashboard-info">
                    <h3>Welcome, {user?.name}</h3>
                    <p>Email: {user?.email}</p>
                </div>

                <Link to="/user/tasks">View My Tasks</Link>

                <button onClick={logout}>Logout</button>
            </div>
        </div>
    );
};

export default UserDashboard;