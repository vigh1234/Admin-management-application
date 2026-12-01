import { useEffect, useState } from "react";
import API from "../api/axios";
import "./ManageUsers.css";

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "user",
    });

    const fetchUsers = async () => {
        try {
            const response = await API.get("/users");
            setUsers(response.data.users);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        try {
            await API.post("/users", form);
            alert("User created successfully");
            setForm({ name: "", email: "", password: "", role: "user" });
            fetchUsers();
        } catch (error) {
            alert(error.response?.data?.message || "Failed");
        }
    };

    const deactivateUser = async (id) => {
        try {
            await API.patch(`/users/${id}/deactivate`);
            fetchUsers();
        } catch (error) {
            alert(error.response?.data?.message || "Failed");
        }
    };

    return (
        <div className="manage-users-container">
            <div className="manage-users-inner">
                <h1>Manage Users</h1>

                {/* --- Create User Panel --- */}
                <div className="manage-users-card">
                    <h2>Create User</h2>
                    <form onSubmit={handleCreateUser}>
                        <input
                            name="name"
                            placeholder="Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                        <input
                            name="password"
                            type="password"
                            placeholder="Password"
                            value={form.password}
                            onChange={handleChange}
                            required
                        />
                        <select
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                        <button type="submit">Create User</button>
                    </form>
                </div>

                {/* --- All Users Panel --- */}
                <div className="manage-users-card">
                    <h2>All Users</h2>
                    <div className="users-list">
                        {users.map((user) => (
                            <div key={user._id} className="user-card">
                                <h3>{user.name}</h3>
                                <p>{user.email}</p>
                                <p>
                                    Role:{" "}
                                    <span
                                        className={`user-role ${user.role === "admin" ? "admin" : ""}`}
                                    >
                                        {user.role}
                                    </span>
                                </p>
                                <p>
                                    Status:{" "}
                                    <span
                                        className={`user-status ${user.isActive ? "active" : "inactive"}`}
                                    >
                                        {user.isActive ? "Active" : "Inactive"}
                                    </span>
                                </p>
                                {user.isActive && (
                                    <button onClick={() => deactivateUser(user._id)}>
                                        Deactivate
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageUsers;