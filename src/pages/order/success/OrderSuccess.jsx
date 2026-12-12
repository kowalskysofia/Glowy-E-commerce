
import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import Swal from "sweetalert2";
import api from "../../../services/api";

function OrderSuccess() {
    const { id } = useParams();
    const [searchParams] = useSearchParams();

    const paymentStatus = searchParams.get("status");

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        getOrderPayments();
    }, [id]);

    async function getOrderPayments() {
        try {
        setLoading(true);
        setError(false);

        const { data } = await api.get(`/orders/payments/${id}`);

         setOrder(data.order);

        } catch (error) {
            console.error("Error al consultar el pago:", error);

            setError(true);

            Swal.fire(
                "Error",
                "No se pudo verificar el estado del pago.",
                "error"
            );
        } finally {
            setLoading(false);
        }
    }
    if (loading) {
        return <p>Verificando el estado de tu pago...</p>;
    }
    if (error) {
        return (
            <div>
                <h1>No pudimos verificar tu pago</h1>
                <p>Intentá consultar nuevamente más tarde.</p>
                <Link to="/">Volver al inicio</Link>
            </div>
        );
    }
    if (order?.status === "paid") {
        return (
            <div>
                <h1>¡Compra realizada con éxito!</h1>
                <p>Tu pago fue aprobado correctamente. ¡Gracias por comprar en Glowy!</p>
                <Link to="/">Volver al inicio</Link>
            </div>
        );
    }

    if (paymentStatus === "failure") {
        return (
            <div>
                <h1>El pago no pudo realizarse</h1>
                <p>Tu pago no fue aprobado. Podés volver a intentarlo.</p>
                <Link to="/products">Volver a productos</Link>
            </div>
        );
    }
    if (paymentStatus === "pending") {
        return (
            <div>
                <h1>Pago pendiente</h1>
                <p>Tu pago todavía está pendiente de confirmación.</p>
                <Link to="/">Volver al inicio</Link>
            </div>
        );
    }
    return (
        <div>
            <h1>Pago aún no confirmado</h1>
            <p>Todavía no pudimos confirmar el pago de tu pedido.</p>
            <Link to="/">Volver al inicio</Link>
        </div>
    );
}

export default OrderSuccess;
