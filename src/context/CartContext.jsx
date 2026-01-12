import React, { createContext, useContext, useState, useCallback } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastVisited, setLastVisited] = useState("/"); // <-- Track last product page

  const addToCart = useCallback((product, quantity = 1, size = null, color = null) => {
    setItems((prev) => {
      const existingItem = prev.find(
        (item) =>
          item.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
      );

      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...prev,
        { ...product, quantity, selectedSize: size, selectedColor: color },
      ];
    });

    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((productId, size = null, color = null) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(item.id === productId && item.selectedSize === size && item.selectedColor === color)
      )
    );
  }, []);

  const updateQuantity = useCallback(
    (productId, quantity, size = null, color = null) => {
      if (quantity <= 0) {
        removeFromCart(productId, size, color);
        return;
      }

      setItems((prev) =>
        prev.map((item) =>
          item.id === productId && item.selectedSize === size && item.selectedColor === color
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
        lastVisited,      // <-- expose lastVisited
        setLastVisited,   // <-- expose setter
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
