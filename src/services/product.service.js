
import api from "./api.js";

export async function getProducts() {
    const response = await api.get("/products");

    const productos = response.data.products;

    return productos;
}

export async function getProductById(id) {
    const response = await api.get(`/products/${id}`);

    const producto = response.data.product;

    return producto;
}
