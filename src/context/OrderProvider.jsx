
import { createContext, useEffect, useState } from "react";
import api from "../services/api";

const OrderContext = createContext();

const OrderProvider = ({ children }) => {
    const [order, setOrder] = useState([]);
    const [total, setTotal] = useState(0);
    const [totalItems, setTotalItems] = useState(0);

    // Calcular el total y la cantidad de productos
    useEffect(() => {
        let totalAcumulado = 0;
        let totalItemsAcumulados = 0;
        for (const producto of order) {
            totalAcumulado += Number(producto.price) * producto.quantity;
            totalItemsAcumulados += producto.quantity;
        }
        setTotal(totalAcumulado);
        setTotalItems(totalItemsAcumulados);
    }, [order]);
    // Agregar un producto al carrito
    function addItemToOrder(producto) {
        const productoExistente = order.find(
            (item) => String(item._id) === String(producto._id)
        );

        const stock = Number(producto.stock);
        if (!productoExistente) {
            if (Number.isFinite(stock) && stock <= 0) {
                alert("Este producto no tiene stock disponible.");
                return;
            }
            setOrder([
                ...order,
                {
                    ...producto,
                    quantity: 1
                }
            ]);

            return;
        }
        if (
            Number.isFinite(stock) &&
            productoExistente.quantity >= stock
        ) {
            alert("No se puede agregar más de este producto, stock insuficiente.");
            return;
        }

        setOrder(
            order.map((item) =>
                String(item._id) === String(producto._id)
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    }

    // Disminuir la cantidad de un producto
    function decreaseItemQuantity(productoId) {
        setOrder(
            order.map((item) =>
                String(item._id) === String(productoId) && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    }

    // Eliminar un producto del carrito
    function removeItemFromOrder(productoId) {
        setOrder(
            order.filter(
                (item) => String(item._id) !== String(productoId)
            )
        );
    }

    function clearCart() {
        setOrder([]);
        setTotal(0);
        setTotalItems(0);
    }



// Crear una orden, generar la preferencia y redirigir a MP
async function createOrder() {
    if (order.length === 0) {
        alert("El carrito está vacío.");
        return;
    }
    const items = order.map((producto) => ({
        product: producto._id,
        quantity: producto.quantity
    }));

    try {
        const response = await api.post("/payments/create-preference", {
            items,
            total
        });
        const checkoutUrl = response.data.init_point;
        if (!checkoutUrl) {
            throw new Error("No se recibió el link de pago de Mercado Pago.");
        }

        clearCart();

        window.location.href = checkoutUrl;

    } catch (error) {
        console.error("Error al crear la preferencia de pago:", error);

        alert(
            error.response?.data?.message ||
            error.message ||
            "No se pudo iniciar el pago. Intentá nuevamente."
        );

        throw error;
    }
}


    return (
        <OrderContext.Provider
            value={{
                order,
                addItemToOrder,
                decreaseItemQuantity,
                removeItemFromOrder,
                clearCart,
                createOrder,
                total,
                totalItems
            }}
        >
            {children}
        </OrderContext.Provider>
    );
};

export { OrderProvider, OrderContext };
