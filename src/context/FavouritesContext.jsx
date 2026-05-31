import { createContext, useContext, useEffect, useState } from "react";

const FavouritesContext = createContext(null);

export function FavouritesProvider({ children }) {
  const [favourites, setFavourites] = useState(() => {
    const savedFavourites = localStorage.getItem("favourites");

    if (savedFavourites) {
      return JSON.parse(savedFavourites);
    }

    return [];
  });

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const addToFavourites = (product) => {
    setFavourites((prevFavourites) => {
      const isAlreadyFavourite = prevFavourites.some(
        (item) => item.id === product.id
      );

      if (isAlreadyFavourite) {
        return prevFavourites;
      }

      return [...prevFavourites, product];
    });
  };

  const removeFromFavourites = (productId) => {
    setFavourites((prevFavourites) =>
      prevFavourites.filter((item) => item.id !== productId)
    );
  };

  const toggleFavourite = (product) => {
    setFavourites((prevFavourites) => {
      const isAlreadyFavourite = prevFavourites.some(
        (item) => item.id === product.id
      );

      if (isAlreadyFavourite) {
        return prevFavourites.filter((item) => item.id !== product.id);
      }

      return [...prevFavourites, product];
    });
  };

  const isFavourite = (productId) => {
    return favourites.some((item) => item.id === productId);
  };

  const value = {
    favourites,
    addToFavourites,
    removeFromFavourites,
    toggleFavourite,
    isFavourite,
  };

  return (
    <FavouritesContext.Provider value={value}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const context = useContext(FavouritesContext);

  if (!context) {
    throw new Error("useFavourites must be used within FavouritesProvider");
  }

  return context;
}
