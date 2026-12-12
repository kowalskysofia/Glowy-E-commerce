
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import api from "../../services/api";

function PaymentResult() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function getOrder() {
            try {
            setLoading(true);
                setError(false);
                const { data } = await api.get(`/orders/${id}`);
                setOrder(data.order);
            } catch (error) {
                console.error("Error al consultar la orden:", error);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        getOrder();
    }, [id]);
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
    if (order?.status === "cancelled") {
        return (
            <div>
                <h1>El pago no pudo realizarse</h1>
                <p>Tu pago no fue aprobado. Podés volver a intentarlo.</p>
                <Link to="/products">Volver a productos</Link>
            </div>
        );
    }
    return (
        <div>
            <h1>Pago pendiente</h1>
            <p>Tu pago todavía está pendiente de confirmación.</p>
            <Link to="/">Volver al inicio</Link>
        </div>
    );
}

export default PaymentResult;
