
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { OrderProvider } from "./context/OrderProvider.jsx";
import { UserProvider } from "./context/UserProvider.jsx";
import { FavoritesProvider } from "./context/FavoritesProvider.jsx";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <StrictMode>
            <UserProvider>
                <OrderProvider>
                    <FavoritesProvider>
                        <App />
                    </FavoritesProvider>
                </OrderProvider>
            </UserProvider>
        </StrictMode>
    </BrowserRouter>
);
