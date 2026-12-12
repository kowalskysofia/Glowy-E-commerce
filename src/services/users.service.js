import Swal from "sweetalert2";
import api from "./api.js";


export async function loginUser(data) {
    try {
        const response = await api.post(`/users/login`, data);
        console.log("Respuesta del servidor:", response.data);
        return response;
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Error al iniciar sesión",
            text: `Verifique nuevamente, ocurrió un error al iniciar sesión: ${error}`,
        })
    }
}

export async function getUsers() {
    const response = await api.get(`/users`);

    const usuarios = response.data;

    return usuarios;
}

export async function createUser(usuario) {
    const response = await api.post(`/users`, usuario);

    return response.data;
}

export async function updateUser(id, usuario) {
    const response = await api.put(`/users/${id}`, usuario);

    return response.data;
}

export async function deleteUser(id) {
    const response = await api.delete(`/users/${id}`);

    return response.data;
}
