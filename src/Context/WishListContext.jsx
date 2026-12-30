import React, { createContext, useContext, useState } from "react";

const WishListContext = createContext();

const WishListProvider = ({ children }) => {
  const [wishList, setWishList] = useState([]);

  const addToWishList = (product) => {
    setWishList((prevWishList) => {
      const existingProduct = prevWishList.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return prevWishList;
      }

      return [...prevWishList, product];
    });
  };

  const removeFromWishList = (productId) => {
    setWishList((prevWishList) =>
      prevWishList.filter((item) => item.id !== productId)
    );
  };

  const wishListCount = wishList.length;

  const wishListTotal = wishList.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <WishListContext.Provider
      value={{
        wishList,
        wishListCount,
        wishListTotal,
        addToWishList,
        removeFromWishList,
      }}
    >
      {children}
    </WishListContext.Provider>
  );
};

export { WishListProvider };

export const useWishList = () => {
  return useContext(WishListContext);
};