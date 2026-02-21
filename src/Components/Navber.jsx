"use client";
import { FaShoppingCart } from "react-icons/fa";
import { useState, useContext } from "react";
import Link from "next/link";
import { CartContext } from "@/context/CartContext";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cart } = useContext(CartContext);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 ">
      <div className="container mx-auto">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-orange-500">
            NexStep <span className="text-gray-800 dark:text-gray-100">Shop</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center space-x-8 font-medium text-gray-600">
            <li>
              <Link href="/" className="hover:text-orange-600">
                Home
              </Link>
            </li>

            <li>
              <Link href="/products" className="hover:text-orange-600">
                Products
              </Link>
            </li>

            {/* Cart */}
            <li>
              <Link
                href="/cart"
                className="flex items-center hover:text-orange-600 relative"
              >
                <FaShoppingCart />
                <span className="ml-1 bg-blue-100 text-orange-600 text-xs px-2 py-0.5 rounded-full">
                  {cart.length}
                </span>
              </Link>
            </li>
            <li>
              <ThemeToggle />
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-2xl text-gray-700 focus:outline-none"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } md:hidden bg-white border-t border-gray-100 pb-4 transition-all duration-300`}
        >
          <ul className="flex flex-col space-y-4 px-6 pt-4 text-gray-600 font-medium">
            <li>
              <Link
                href="/"
                onClick={toggleMenu}
                className="block hover:text-orange-600"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/products"
                onClick={toggleMenu}
                className="block hover:text-orange-600"
              >
                Products
              </Link>
            </li>

            {/* Mobile Cart */}
            <li>
              <Link
                href="/cart"
                onClick={toggleMenu}
                className="block hover:text-orange-600"
              >
                <FaShoppingCart /> Cart ({cart.length})
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
