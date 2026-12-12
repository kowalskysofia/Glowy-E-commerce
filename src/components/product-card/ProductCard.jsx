
import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCartShopping,
    faEye,
    faHeart
} from "@fortawesome/free-solid-svg-icons";

import "./ProductCard.css";
import useOrder from "../../context/useOrder";
import useFavorites from "../../context/useFavorites.jsx";

function ProductCard({ product }) {
    const { addItemToOrder } = useOrder();
    const { toggleFavorite, isFavorite } = useFavorites();

    const favorito = isFavorite(product._id);
    const sinStock = Number(product.stock) <= 0;

    return (
        <div className="product-card">
            <div className="product-image-container">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                />
            </div>

            <div className="product-info">
                <h3 className="product-title">{product.name}</h3>

                <span className="product-category">
                    {product.category}
                </span>

                <div className="product-price">
                    ${Number(product.price).toLocaleString("es-AR")}
                </div>

                <span className={sinStock ? "product-stock out-of-stock" : "product-stock"}>
                    {sinStock
                        ? "Sin stock"
                        : `Stock disponible: ${product.stock}`}
                </span>
            </div>

            <div className="product-actions">
                <button
                    type="button"
                    className="product-action-button"
                    onClick={() => addItemToOrder(product)}
                    title="Agregar al carrito"
                    aria-label={`Agregar ${product.name} al carrito`}
                    disabled={sinStock}
                >
                    <FontAwesomeIcon icon={faCartShopping} />
                </button>

                <Link
                    to={`/product-detail/${product._id}`}
                    className="product-action-button"
                    title="Ver más"
                    aria-label={`Ver más sobre ${product.name}`}
                >
                    <FontAwesomeIcon icon={faEye} />
                </Link>

                <button
                    type="button"
                    className={`product-action-button favorite-button ${favorito ? "active" : ""}`}
                    onClick={() => toggleFavorite(product._id)}
                    title={favorito ? "Quitar de favoritos" : "Agregar a favoritos"}
                    aria-label={
                        favorito
                            ? `Quitar ${product.name} de favoritos`
                            : `Agregar ${product.name} a favoritos`
                    }
                    aria-pressed={favorito}
                >
                    <FontAwesomeIcon icon={faHeart} />
                </button>
            </div>
        </div>
    );
}

export default ProductCard;
