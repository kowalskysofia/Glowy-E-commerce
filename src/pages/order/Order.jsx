
import { useState } from "react";
import "./Order.css";
import useOrder from "../../context/useOrder";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faTrash,
    faPlus,
    faMinus,
    faShoppingBag
} from "@fortawesome/free-solid-svg-icons";

function Order() {
    const {
        order,
        decreaseItemQuantity,
        removeItemFromOrder,
        addItemToOrder,
        clearCart,
        createOrder,
        total
    } = useOrder();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const formatoPrecio = (precio) =>
        Number(precio).toLocaleString("es-AR");

    // Finalizar compra.
    async function handleCreateOrder() {
        setIsSubmitting(true);

        try {
            const respuesta = await createOrder();

            if (respuesta?.success) {
                alert("¡Tu orden se creó correctamente!");
            }
        } catch (error) {
            console.error("Error al finalizar la compra:", error);
            alert(
                error.message ||
                "No se pudo finalizar la compra. Intentá nuevamente."
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    // Vaciar carrito.
    function handleClearCart() {
        const confirmar = window.confirm(
            "¿Estás seguro de que querés vaciar el carrito?"
        );

        if (confirmar) {
            clearCart();
        }
    }

    return (
        <section className="order-container">
            <h1>Mi carrito</h1>

            {order.length === 0 ? (
                <div className="empty-cart">
                    <FontAwesomeIcon
                        icon={faShoppingBag}
                        className="empty-cart-icon"
                    />

                    <h2>Tu carrito está vacío</h2>

                    <p>
                        Todavía no agregaste productos. Explorá nuestro catálogo
                        y encontrá tus favoritos.
                    </p>
                </div>
            ) : (
                <>
                    <div className="order-table-wrapper">
                        <table className="order-table">
                            <thead>
                                <tr>
                                    <th>Imagen</th>
                                    <th>Producto</th>
                                    <th>Cantidad</th>
                                    <th>Precio</th>
                                    <th>Subtotal</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>

                            <tbody>
                                {order.map((item) => (
                                    <tr key={item._id}>
                                        <td data-label="Imagen">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                            />
                                        </td>

                                        <td
                                            className="order-product-name"
                                            data-label="Producto"
                                        >
                                            {item.name}
                                        </td>

                                        <td data-label="Cantidad">
                                            <div className="quantity-controls">
                                                <button
                                                    className="quantity-button"
                                                    type="button"
                                                    aria-label={`Restar una unidad de ${item.name}`}
                                                    disabled={item.quantity <= 1}
                                                    onClick={() =>
                                                        decreaseItemQuantity(item._id)
                                                    }
                                                >
                                                    <FontAwesomeIcon icon={faMinus} />
                                                </button>

                                                <span className="quantity-number">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    className="quantity-button"
                                                    type="button"
                                                    aria-label={`Agregar una unidad de ${item.name}`}
                                                    disabled={
                                                        Number.isFinite(Number(item.stock)) &&
                                                        item.quantity >= Number(item.stock)
                                                    }
                                                    onClick={() => addItemToOrder(item)}
                                                >
                                                    <FontAwesomeIcon icon={faPlus} />
                                                </button>
                                            </div>
                                        </td>

                                        <td data-label="Precio">
                                            ${formatoPrecio(item.price)}
                                        </td>

                                        <td
                                            className="order-subtotal"
                                            data-label="Subtotal"
                                        >
                                            ${formatoPrecio(
                                                item.quantity * Number(item.price)
                                            )}
                                        </td>

                                        <td
                                            className="order-remove-cell"
                                            data-label="Acciones"
                                        >
                                            <button
                                                className="remove-item-button"
                                                type="button"
                                                title="Eliminar producto"
                                                aria-label={`Eliminar ${item.name} del carrito`}
                                                onClick={() =>
                                                    removeItemFromOrder(item._id)
                                                }
                                            >
                                                <FontAwesomeIcon icon={faTrash} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                            <tfoot>
                                <tr>
                                    <td colSpan="6">
                                        <span>Total de la compra</span>
                                        <strong>${formatoPrecio(total)}</strong>
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div className="order-actions">
                        <button
                            className="clear-cart-button"
                            type="button"
                            onClick={handleClearCart}
                            disabled={isSubmitting}
                        >
                            <FontAwesomeIcon icon={faTrash} />
                            Vaciar carrito
                        </button>

                        <button
                            className="checkout-button"
                            type="button"
                            onClick={handleCreateOrder}
                            disabled={isSubmitting}
                        >
                            {isSubmitting
                                ? "Procesando..."
                                : "Finalizar compra"}
                        </button>
                    </div>
                </>
            )}
        </section>
    );
}

export default Order;
