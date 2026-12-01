import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import API from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check existing login session
    useEffect(() => {

        const checkAuth = async () => {

            try {

                const response = await API.get("/auth/me");

                setUser(response.data.user);

            } catch (error) {

                setUser(null);

            } finally {

                setLoading(false);

            }

        };

        checkAuth();

    }, []);

    // Login
    const login = async (email, password) => {

        const response = await API.post("/auth/login", {
            email,
            password
        });

        setUser(response.data.user);

        return response.data.user;

    };

    // Logout
    const logout = async () => {

        try {

            await API.post("/auth/logout");

        } finally {

            setUser(null);

        }

    };

    return (

        <AuthContext.Provider value={{
            user,
            login,
            logout,
            loading
        }}>

            {children}

        </AuthContext.Provider>

    );

};

export const useAuth = () => useContext(AuthContext);