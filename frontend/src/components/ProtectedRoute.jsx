import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./ProtectedRoute.css";

const UnauthorizedRedirect = () => {
    const [countdown, setCountdown] = useState(3);
    const navigate = useNavigate();

    useEffect(() => {
        if (countdown === 0) {
            navigate("/login", { replace: true });
            return;
        }

        const timer = setTimeout(() => {
            setCountdown((prev) => prev - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [countdown, navigate]);

    return (
        <div className="unauthorized-container">
            <div className="unauthorized-card">
                <h1>403</h1>
                <h2>Unauthorized Access!</h2>
                <p>You don't have permission to access this page.</p>
                <h3>
                    Redirecting to login in <span>{countdown}</span>...
                </h3>
            </div>
        </div>
    );
};

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="loading-container">
                <h3>Loading...</h3>
            </div>
        );
    }

    if (!user) {
        return <UnauthorizedRedirect />;
    }

    if (!allowedRoles.includes(user.role)) {
        return <UnauthorizedRedirect />;
    }

    return children;
};

export default ProtectedRoute;