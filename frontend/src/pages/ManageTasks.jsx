import { useEffect, useState } from "react";
import API from "../api/axios";
import "./ManageTasks.css";

const ManageTasks = () => {
    const [users, setUsers] = useState([]);
    const [tasks, setTasks] = useState([]);

    const [form, setForm] = useState({
        title: "",
        description: "",
        assignedTo: "",
        priority: "medium",
        dueDate: "",
    });

    const fetchData = async () => {
        const [usersResponse, tasksResponse] = await Promise.all([
            API.get("/users"),
            API.get("/tasks"),
        ]);

        setUsers(
            usersResponse.data.users.filter(
                (user) => user.role === "user" && user.isActive
            )
        );

        setTasks(tasksResponse.data.tasks);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const assignTask = async (e) => {
        e.preventDefault();
        try {
            await API.post("/tasks", form);
            alert("Task assigned successfully");
            setForm({
                title: "",
                description: "",
                assignedTo: "",
                priority: "medium",
                dueDate: "",
            });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || "Failed");
        }
    };

    const deleteTask = async (id) => {
        try {
            await API.delete(`/tasks/${id}`);
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || "Failed");
        }
    };

    return (
        <div className="manage-tasks-container">
            <div className="manage-tasks-inner">
                <h1>Manage Tasks</h1>

                {/* --- Assign Task Panel --- */}
                <div className="manage-tasks-card">
                    <h2>Assign New Task</h2>
                    <form onSubmit={assignTask}>
                        <input
                            name="title"
                            placeholder="Task Title"
                            value={form.title}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="description"
                            placeholder="Task Description"
                            value={form.description}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="assignedTo"
                            value={form.assignedTo}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select User</option>
                            {users.map((user) => (
                                <option key={user._id} value={user._id}>
                                    {user.name}
                                </option>
                            ))}
                        </select>

                        <select
                            name="priority"
                            value={form.priority}
                            onChange={handleChange}
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>

                        <input
                            type="date"
                            name="dueDate"
                            value={form.dueDate}
                            onChange={handleChange}
                        />

                        <button type="submit">Assign Task</button>
                    </form>
                </div>

                {/* --- All Tasks Panel --- */}
                <div className="manage-tasks-card">
                    <h2>All Tasks</h2>
                    <div className="tasks-list">
                        {tasks.map((task) => (
                            <div key={task._id} className="task-card">
                                <h3>{task.title}</h3>
                                <p className="task-description">{task.description}</p>
                                <p>Assigned to: {task.assignedTo?.name}</p>
                                <p>
                                    Status:{" "}
                                    <span
                                        className={`task-badge status-${task.status}`}
                                    >
                                        {task.status}
                                    </span>
                                </p>
                                <p>
                                    Priority:{" "}
                                    <span
                                        className={`task-badge priority-${task.priority}`}
                                    >
                                        {task.priority}
                                    </span>
                                </p>
                                <button onClick={() => deleteTask(task._id)}>
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageTasks;