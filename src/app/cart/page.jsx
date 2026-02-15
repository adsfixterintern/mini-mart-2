"use client";

import React, { useContext, useMemo } from "react";
import { CartContext } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";

function CartPage() {
  // context theke data nicchi
  const context = useContext(CartContext);

  if (!context) return <p className="text-center py-20">Context not found!</p>;

  const { cart, setCart } = context;

  // Save Cart Helper
  const updateCart = (updatedCart) => {
    if (typeof setCart === "function") {
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    } else {
      console.error("setCart is not a function. Check your Provider value.");
    }
  };

  // Quantity Change
  const handleQty = (id, type) => {
    const updated = cart.map((item) => {
      if (item.id !== id) return item;

      const qty = item.quantity || 1;
      if (type === "plus") return { ...item, quantity: qty + 1 };
      if (type === "minus" && qty > 1) return { ...item, quantity: qty - 1 };

      return item;
    });
    updateCart(updated);
  };

  // Remove Item
  const handleRemove = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    updateCart(updated);
  };

  // Total Price
  const total = useMemo(() => {
    return cart.reduce(
      (acc, item) => acc + item.price * (item.quantity || 1),
      0,
    );
  }, [cart]);

  return (
    <div className="container mx-auto py-10 px-4 min-h-[60vh]">
      <h1 className="text-xl font-bold mb-8 py-3">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl">
          <p className="text-gray-500 text-lg">Your cart is empty!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => {
              const qty = item.quantity || 1;
              return (
                <div
                  key={item.id}
                  className="flex justify-between gap-4 items-center  p-4 rounded-xl shadow-sm bg-white"
                >
                  <div className="flex-1">
                    <h2 className="font-bold text-gray-800">{item.name}</h2>
                    <p className="text-orange-500 font-bold">৳ {item.price}</p>
                  </div>
                  <div className="flex gap-3">
                    {/* Quantity Control */}
                    <div className="flex items-center border rounded-lg bg-gray-50">
                      <button
                        onClick={() => handleQty(item.id, "minus")}
                        className="px-3 py-1 hover:bg-orange-500 hover:text-white transition disabled:opacity-30"
                        disabled={qty <= 1}
                      >
                        {" "}
                        -{" "}
                      </button>
                      <span className="px-4 font-semibold">{qty}</span>
                      <button
                        onClick={() => handleQty(item.id, "plus")}
                        className="px-3 py-1 hover:bg-orange-500 hover:text-white transition"
                      >
                        {" "}
                        +{" "}
                      </button>
                    </div>

                    <button
                      onClick={() => handleRemove(item.id)}
                      className="text-red-500 hover:text-red-700 p-2"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Summary */}
          <div className="bg-gray-50 p-6 rounded-2xl h-fit">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="flex justify-between mb-4 text-lg">
              <span>Subtotal:</span>
              <span className="font-bold">৳ {total.toLocaleString()}</span>
            </div>
            <Link
              href="/Checkout"
              className="block w-full bg-orange-500 hover:bg-orange-600 px-5 py-3 text-white rounded-xl font-bold transition text-center"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
