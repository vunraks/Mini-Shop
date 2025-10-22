// context/ShopContext.js
import React, { createContext, useState } from "react";

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState([]); // массив объектов товара
  const [user, setUser] = useState(null); // { name: "..." } или null
  const [reviews, setReviews] = useState({}); // { [productId]: [ "rev1", "rev2" ] }

  const addToCart = (product) => {
    // добавляем товар, если такого id нет
    if (!cart.find((p) => p.id === product.id)) {
      setCart((c) => [...c, product]);
    }
  };

  const removeFromCart = (id) => {
    setCart((c) => c.filter((p) => p.id !== id));
  };

  const clearCart = () => setCart([]);

  const addReview = (productId, text) => {
    if (!text || !text.trim()) return;
    setReviews((r) => {
      const prev = r[productId] || [];
      return { ...r, [productId]: [...prev, text.trim()] };
    });
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        user,
        setUser,
        reviews,
        addReview,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
