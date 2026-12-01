import { useEffect, useState } from "react";
import API from "../api/axios";
import "./UserTasks.css";

const UserTasks = () => {
    const [tasks, setTasks] = useState([]);

    const fetchTasks = async () => {
        try {
            const response = await API.get("/tasks/my-tasks");
            setTasks(response.data.tasks);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await API.patch(`/tasks/${id}/status`, { status });
            fetchTasks();
        } catch (error) {
            alert(error.response?.data?.message || "Update failed");
        }
    };

    return (
        <div className="user-tasks-container">
            <div className="user-tasks-inner">
                <h1>My Assigned Tasks</h1>

                <div className="user-tasks-card">
                    <div className="tasks-grid">
                        {tasks.map((task) => (
                            <div key={task._id} className="user-task-card">
                                <h3>{task.title}</h3>
                                <p className="task-description">{task.description}</p>
                                <p>
                                    Priority:{" "}
                                    <span
                                        className={`task-badge priority-${task.priority}`}
                                    >
                                        {task.priority}
                                    </span>
                                </p>
                                <p>Assigned By: {task.assignedBy?.name}</p>
                                <p>
                                    Current Status:{" "}
                                    <span
                                        className={`task-badge status-${task.status}`}
                                    >
                                        {task.status}
                                    </span>
                                </p>

                                <select
                                    value={task.status}
                                    onChange={(e) =>
                                        updateStatus(task._id, e.target.value)
                                    }
                                >
                                    <option value="pending">Pending</option>
                                    <option value="in-progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserTasks;