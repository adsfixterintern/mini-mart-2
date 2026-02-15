

"use client";

import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);


  // loead korar somoy local storage theke data nicchi
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  
  //card product add kora
  const addToCart = (product) => {
    let updatedCart;

    
    //cheack duplicate product ache ki na
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
   
      // thakle qty bariye bano hocche
      updatedCart = cart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: (item.quantity || 1) + (product.quantity || 1),
            }
          : item,
      );
    } else {
      // na thakle new add hobe
      updatedCart = [...cart, { ...product, quantity: product.quantity || 1 }];
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert("Product added to cart!");
  };

  return (
   
    <CartContext.Provider value={{ cart, setCart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};
