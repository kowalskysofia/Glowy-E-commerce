
import { createContext, useState } from "react";

const FavoritesContext = createContext();

function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("favorites")) || [];
        } catch {
            return [];
        }
    });

    function toggleFavorite(productId) {
        setFavorites((prevFavorites) => {
            let nuevosFavoritos;

            if (prevFavorites.includes(productId)) {
                nuevosFavoritos = prevFavorites.filter(
                    (id) => id !== productId
                );
            } else {
                nuevosFavoritos = [...prevFavorites, productId];
            }

            localStorage.setItem(
                "favorites",
                JSON.stringify(nuevosFavoritos)
            );

            return nuevosFavoritos;
        });
    }

    function isFavorite(productId) {
        return favorites.includes(productId);
    }

    return (
        <FavoritesContext.Provider
            value={{
                favorites,
                toggleFavorite,
                isFavorite
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}

export { FavoritesProvider, FavoritesContext };
