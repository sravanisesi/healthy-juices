import React, { createContext, useState } from "react";

export const FavouritesContext = createContext();

export const FavouritesProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  const toggleFavourite = (item) => {
    const exists = favourites.find((p) => p.id === item.id);

    if (exists) {
      setFavourites(favourites.filter((p) => p.id !== item.id));
    } else {
      setFavourites([...favourites, item]);
    }
  };

 const isFavourite = (id) => {
  return favourites.some((item) => item.id === id);
};

  return (
    <FavouritesContext.Provider
      value={{ favourites, toggleFavourite, isFavourite }}
    >
      {children}
    </FavouritesContext.Provider>
  );
};
