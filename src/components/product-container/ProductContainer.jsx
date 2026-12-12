
import "./ProductContainer.css";
import { useEffect, useState } from "react";

import ProductCard from "../product-card/ProductCard";
import { getProducts } from "../../services/product.service.js";
import useFavorites from "../../context/useFavorites.jsx";

const CATEGORIAS = {
    hidratacion: ["hidrat"],
    serums: ["serum"],
    limpieza: ["limpieza", "limpiador", "cleanser", "cleansing"],
    "proteccion-solar": [
        "proteccion solar",
        "protector solar",
        "solar",
        "proteccion",
        "protector"
    ],
    mascarillas: ["mascarilla", "mascarillas", "mask"]
};

const PRODUCTOS_POR_PAGINA = 20;

function normalizarTexto(texto) {
    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLowerCase();
}

function ProductContainer({
    limit,
    category = "",
    search = "",
    sort = "default"
}) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [paginaActual, setPaginaActual] = useState(1);

    const { favorites } = useFavorites();

    useEffect(() => {
        async function obtenerProductos() {
            try {
                const productos = await getProducts();
                setProducts(productos);
            } catch (error) {
                console.error("Error al obtener productos:", error);
                setHasError(true);
            } finally {
                setLoading(false);
            }
        }

        obtenerProductos();
    }, []);

    // Volver a la primera página cuando cambian los filtros.
    useEffect(() => {
        setPaginaActual(1);
    }, [category, search, sort]);

    let productosFiltrados = [...products];

    // Filtrar por categoría o favoritos.
    if (category === "favoritos") {
        productosFiltrados = productosFiltrados.filter((product) =>
            favorites.includes(product._id)
        );
    } else if (category) {
        const categoriasBuscadas = CATEGORIAS[category] || [
            normalizarTexto(category)
        ];

        productosFiltrados = productosFiltrados.filter((product) => {
            const categoriaProducto = normalizarTexto(
                product.category ?? product.categoria
            );

            return categoriasBuscadas.some((categoria) =>
                categoriaProducto.includes(categoria)
            );
        });
    }

    // Buscar por nombre o descripción.
    if (search.trim()) {
        const busquedaNormalizada = normalizarTexto(search);

        productosFiltrados = productosFiltrados.filter((product) => {
            const nombre = normalizarTexto(product.name);
            const descripcion = normalizarTexto(product.description);

            return (
                nombre.includes(busquedaNormalizada) ||
                descripcion.includes(busquedaNormalizada)
            );
        });
    }

    // Ordenar productos.
    if (sort === "price-asc") {
        productosFiltrados.sort(
            (a, b) => Number(a.price) - Number(b.price)
        );
    } else if (sort === "price-desc") {
        productosFiltrados.sort(
            (a, b) => Number(b.price) - Number(a.price)
        );
    } else if (sort === "name-asc") {
        productosFiltrados.sort((a, b) =>
            String(a.name ?? "").localeCompare(
                String(b.name ?? ""),
                "es",
                { sensitivity: "base" }
            )
        );
    } else if (sort === "name-desc") {
        productosFiltrados.sort((a, b) =>
            String(b.name ?? "").localeCompare(
                String(a.name ?? ""),
                "es",
                { sensitivity: "base" }
            )
        );
    }

    // Calcular las páginas.
    const totalPaginas = Math.ceil(
        productosFiltrados.length / PRODUCTOS_POR_PAGINA
    );

    const paginaSegura = Math.min(
        paginaActual,
        Math.max(totalPaginas, 1)
    );

    // Ajustar la página si la cantidad de productos disminuye.
    useEffect(() => {
        if (paginaActual > Math.max(totalPaginas, 1)) {
            setPaginaActual(Math.max(totalPaginas, 1));
        }
    }, [paginaActual, totalPaginas]);

    // Mostrar productos según la página o el límite indicado.
    let productsToShow;

    if (typeof limit === "number") {
        productsToShow = productosFiltrados.slice(0, limit);
    } else {
        const inicio = (paginaSegura - 1) * PRODUCTOS_POR_PAGINA;
        const final = inicio + PRODUCTOS_POR_PAGINA;

        productsToShow = productosFiltrados.slice(inicio, final);
    }

    if (loading) {
        return <p>Cargando productos...</p>;
    }

    if (hasError) {
        return (
            <p className="error">
                No se pudieron cargar los productos. Intentá nuevamente.
            </p>
        );
    }

    if (productosFiltrados.length === 0) {
        let mensaje = "Todavía no hay productos para mostrar.";

        if (category === "favoritos") {
            mensaje = "Todavía no guardaste productos en favoritos.";
        } else if (category || search.trim()) {
            mensaje = "No encontramos productos que coincidan con tu búsqueda.";
        }

        return <p>{mensaje}</p>;
    }

    return (
        <>
            <div className="products-container">
                {productsToShow.map((product) => (
                    <ProductCard
                        key={product._id}
                        product={product}
                    />
                ))}
            </div>

            {typeof limit !== "number" && totalPaginas > 1 && (
                <div className="products-pagination">
                    <p className="pagination-info">
                        Mostrando {(paginaSegura - 1) * PRODUCTOS_POR_PAGINA + 1}
                        {" - "}
                        {Math.min(
                            paginaSegura * PRODUCTOS_POR_PAGINA,
                            productosFiltrados.length
                        )}
                        {" de "}
                        {productosFiltrados.length} productos
                    </p>

                    <div className="pagination-buttons">
                        <button
                            type="button"
                            className="pagination-button"
                            onClick={() =>
                                setPaginaActual((pagina) => pagina - 1)
                            }
                            disabled={paginaSegura === 1}
                            aria-label="Página anterior"
                        >
                            &lt;
                        </button>

                        {Array.from(
                            { length: totalPaginas },
                            (_, index) => index + 1
                        ).map((pagina) => (
                            <button
                                key={pagina}
                                type="button"
                                className={
                                    paginaSegura === pagina
                                        ? "pagination-button active"
                                        : "pagination-button"
                                }
                                onClick={() => setPaginaActual(pagina)}
                                aria-label={`Página ${pagina}`}
                                aria-current={
                                    paginaSegura === pagina ? "page" : undefined
                                }
                            >
                                {pagina}
                            </button>
                        ))}

                        <button
                            type="button"
                            className="pagination-button"
                            onClick={() =>
                                setPaginaActual((pagina) => pagina + 1)
                            }
                            disabled={paginaSegura === totalPaginas}
                            aria-label="Página siguiente"
                        >
                            &gt;
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

export default ProductContainer;
