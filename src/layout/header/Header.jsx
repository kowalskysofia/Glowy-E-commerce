
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCartShopping,
    faUser,
    faBars,
    faXmark,
    faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";

import "./Header.css";
import useOrder from "../../context/useOrder";
import useUser from "../../context/useUser";

// Importación del ícono de envío
import iconDelivery from "../../assets/images/icons/icon-delivery-truck.png";

const NAV_LINKS = [
    { text: "Inicio", path: "/" },
    { text: "Productos", path: "/products" },
    { text: "Sobre Nosotros", path: "/about" },
    { text: "Contacto", path: "/contact" },
];

const ADMIN_LINKS = [
    { text: "Agregar Producto", path: "/admin/products" },
    { text: "Ver usuarios", path: "/admin/users" },
];

function Header() {
    const { user, logout, isAdmin } = useUser();
    const { totalItems } = useOrder();
    const location = useLocation();

    const [menuAbierto, setMenuAbierto] = useState(false);
    const [cuentaAbierta, setCuentaAbierta] = useState(false);

    const esPaginaAdmin = location.pathname.startsWith("/admin");

    useEffect(() => {
        setMenuAbierto(false);
        setCuentaAbierta(false);
    }, [location.pathname, location.search, location.hash]);

    function cerrarMenus() {
        setMenuAbierto(false);
        setCuentaAbierta(false);
    }

    function handleLogout() {
        logout();
        cerrarMenus();
    }

    return (
        <header className="site-header">
            <div className="top-bar">
                <img src={iconDelivery} alt="" />
                <span>Envíos gratis en tu compra mayor a $80.000</span>
            </div>

            <nav className="main-navbar">
                <div className="navbar-top">
                    <button
                        type="button"
                        className="menu-toggle"
                        onClick={() => setMenuAbierto(!menuAbierto)}
                        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={menuAbierto}
                        aria-controls="navbar-links"
                    >
                        <FontAwesomeIcon icon={menuAbierto ? faXmark : faBars} />
                    </button>

                    <NavLink
                        className="logo-container"
                        to="/"
                        onClick={cerrarMenus}
                    >
                        <h1>GLOWY</h1>
                        <p>everyday skincare</p>
                    </NavLink>

                    <div className="header-actions">
                        <div className="account-container">
                            <button
                                type="button"
                                className="header-icon account-button"
                                onClick={() => setCuentaAbierta(!cuentaAbierta)}
                                aria-label="Menú de usuario"
                                aria-expanded={cuentaAbierta}
                                title="Mi cuenta"
                            >
                                <FontAwesomeIcon icon={faUser} />
                            </button>

                            {cuentaAbierta && (
                                <div className="account-menu">
                                    {user ? (
                                        <>
                                            <div className="account-menu-user">
                                                <strong>
                                                    {user.name || user.email || "Mi cuenta"}
                                                </strong>

                                                {user.email && user.name && (
                                                    <span>{user.email}</span>
                                                )}
                                            </div>

                                            <button
                                                type="button"
                                                className="account-menu-link"
                                                onClick={handleLogout}
                                            >
                                                <FontAwesomeIcon icon={faRightFromBracket} />
                                                Cerrar sesión
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <NavLink
                                                to="/login"
                                                className="account-menu-link"
                                                onClick={cerrarMenus}
                                            >
                                                Iniciar sesión
                                            </NavLink>

                                            <NavLink
                                                to="/register"
                                                className="account-menu-link"
                                                onClick={cerrarMenus}
                                            >
                                                Registrarse
                                            </NavLink>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                        {!esPaginaAdmin && (
                            <NavLink
                                to="/carrito"
                                className="header-icon cart-link"
                                aria-label={`Carrito, ${totalItems} productos`}
                                title="Carrito"
                            >
                                <FontAwesomeIcon icon={faCartShopping} />
                                <span className="cart-count">{totalItems}</span>
                            </NavLink>
                        )}
                    </div>
                </div>

                <div
                    id="navbar-links"
                    className={`navbar-links ${menuAbierto ? "menu-abierto" : ""}`}
                >
                    {NAV_LINKS.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className="nav-link"
                            onClick={cerrarMenus}
                        >
                            {link.text}
                        </NavLink>
                    ))}
                </div>

                {isAdmin && (
                    <div className="admin-shortcuts">
                        {ADMIN_LINKS.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className="admin-link"
                                onClick={cerrarMenus}
                            >
                                {link.text}
                            </NavLink>
                        ))}
                    </div>
                )}
            </nav>
        </header>
    );
}

export default Header;
