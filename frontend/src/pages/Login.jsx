import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

import { useAuth } from "../context/AuthContext";

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const { login } = useAuth();

    const navigate = useNavigate();

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            setError("");

            const user = await login(email, password);

            if (user.role === "admin") {
                navigate("/admin");
            } else {
                navigate("/user");
            }

        } catch (error) {

            setError(
                error.response?.data?.message || "Login failed"
            );

        }

    };

    return (

        <div className="login-container">

            <h2>Admin Management System</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                {error && <p style={{ color: "red" }}>{error}</p>}

                <button type="submit">
                    Login
                </button>

            </form>

        </div>

    );

};

export default Login;