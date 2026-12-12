
import { createContext, useEffect, useState, useCallback } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import api from "../services/api.js";

const UserContext = createContext();

const UserProvider = ({ children }) => {
    const navigate = useNavigate();

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    );

    const [token, setToken] = useState(
        localStorage.getItem("token") || null
    );

    async function login(data) {
        try {
            const response = await api.post("/users/login", data);

            const { user, token, success } = response.data;

            if (!success || !token) {
                throw new Error("No se pudo iniciar sesión");
            }

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            setToken(token);
            setUser(user);

            await Swal.fire({
                icon: "success",
                title: "¡Bienvenida!",
                text: "Iniciaste sesión correctamente.",
                timer: 1500,
                showConfirmButton: false
            });

            navigate("/");

        } catch (error) {
            console.error("Error al iniciar sesión:", error);

            Swal.fire({
                icon: "error",
                title: "Error al iniciar sesión",
                text: error.response?.data?.message ||
                    error.message ||
                    "Ocurrió un error. Intentá nuevamente."
            });
        }
    }

    const logout = useCallback(async () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);

        await Swal.fire({
            title: "Tu sesión ha finalizado",
            text: "Se ha cerrado tu conexión",
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });

        navigate("/login");
    }, [navigate]);

    useEffect(() => {
        window.addEventListener("auth:logout", logout);

        return () => {
            window.removeEventListener("auth:logout", logout);
        };
    }, [logout]);

    return (
        <UserContext.Provider
            value={{
                user,
                token,
                login,
                logout,
                isAdmin: user?.role === "admin"
            }}
        >
            {children}
        </UserContext.Provider>
    );
};

export { UserProvider, UserContext };
