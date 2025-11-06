import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "../AuthContext";

const CartContext = createContext();

export function CartProvider({ children }) {
  const { token, isLoggedIn } = useAuth();
  const [cartItems, setCartItems] = useState([]);

  // ✅ Load giỏ hàng khi login
  useEffect(() => {
    const loadCart = async () => {
      if (!isLoggedIn) {
        setCartItems([]);
        return;
      }

      try {
        const res = await fetch("http://localhost:3001/cart", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        setCartItems(data); // mỗi item có: cart_item_id, product_id, title, price, image, quantity
      } catch (err) {
        console.error("Load cart fail:", err);
      }
    };

    loadCart();
  }, [token, isLoggedIn]);

  // ✅ Add to cart
  const addToCart = async (product) => {
    if (!isLoggedIn) {
      // Giỏ hàng local (offline)
      setCartItems((prev) => {
        const exist = prev.find((i) => i.product_id === product.id);
        if (exist) {
          return prev.map((i) =>
            i.product_id === product.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, { ...product, product_id: product.id, quantity: 1 }];
      });
      return;
    }

    await fetch("http://localhost:3001/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        product_id: product.id,
        quantity: 1,
      }),
    });

    // Load lại cho chính xác
    const res = await fetch("http://localhost:3001/cart", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setCartItems(await res.json());
  };

  // ✅ Update quantity (dùng cart_item_id)
  const updateQuantity = async (cart_item_id, quantity) => {
    if (isLoggedIn) {
      await fetch(`http://localhost:3001/cart/item/${cart_item_id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ quantity }),
      });
    }

    setCartItems((prev) =>
      prev.map((i) =>
        i.cart_item_id === cart_item_id ? { ...i, quantity } : i
      )
    );
  };

  // ✅ Remove item (dùng cart_item_id)
  const removeFromCart = async (cart_item_id) => {
    if (isLoggedIn) {
      await fetch(`http://localhost:3001/cart/item/${cart_item_id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
    }

    setCartItems((prev) => prev.filter((i) => i.cart_item_id !== cart_item_id));
  };

  // ✅ Clear toàn bộ giỏ
  const clearCart = async () => {
    if (isLoggedIn) {
      await fetch(`http://localhost:3001/cart`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
    }
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, updateQuantity, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
