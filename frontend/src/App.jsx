import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Login from "./pages/Login";

import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";

import ManageUsers from "./pages/ManageUsers";
import ManageTasks from "./pages/ManageTasks";
import UserTasks from "./pages/UserTasks";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

    return (

        <AuthProvider>

            <BrowserRouter>

                <Routes>

                    <Route path="/login" element={<Login />} />

                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/users"
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <ManageUsers />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/tasks"
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <ManageTasks />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/user"
                        element={
                            <ProtectedRoute allowedRoles={["user"]}>
                                <UserDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/user/tasks"
                        element={
                            <ProtectedRoute allowedRoles={["user"]}>
                                <UserTasks />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/unauthorized"
                        element={<h1>403 - Access Denied</h1>}
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/login" replace />}
                    />

                </Routes>

            </BrowserRouter>

        </AuthProvider>

    );

}

export default App;