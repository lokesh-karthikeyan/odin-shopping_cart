import { createContext, useContext, useState } from "react";

export const ShopProvider = ({ children, initialData }) => {
  const [cart, setCart] = useState({});

  const addToCart = (productId, quantity = 1) => {
    setCart((prev) => ({
      ...prev,
      [productId]: prev[productId] ? prev[productId] + quantity : quantity
    }));
  }

  const removeFromCart = (productId, quantity = 1) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (!updated[productId]) return updated;

      if (updated[productId] > quantity) {
        updated[productId] -= quantity;
      } else {
        delete updated[productId];
      }
      return updated;
    });
  }

  const removeProductFromCart = (productId) => {
    setCart((prev) => {
      const updated = { ...prev };
      delete updated[productId];
      return updated;
    })
  }

  const clearCart = () => setCart({});

  const getCartItems = () => {
    return Object.entries(cart)
      .map(([productId, quantity]) => {
        const product = initialData.products.find((product) => String(product.id) === String(productId));
        return product ? { ...product, quantity } : null
      })
      .filter(Boolean);
  }

  const setCartQuantity = (productId, quantity) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (quantity <= 0) {
        delete updated[productId];
      } else {
        updated[productId] = quantity;
      }
      return updated;
    });
  };


  return (
    <ShopContext.Provider value={{
      ...initialData,
      cart,
      addToCart,
      removeFromCart,
      removeProductFromCart,
      clearCart,
      getCartItems,
      setCartQuantity
    }}>
      {children}
    </ShopContext.Provider>
  )
}

const ShopContext = createContext(null);

export const useShop = () => useContext(ShopContext)

export default ShopContext;
