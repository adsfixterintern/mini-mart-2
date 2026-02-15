import Link from "next/link";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { IoLogoWhatsapp } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Identity */}
          <div className="space-y-4">
            <Link
              href="/"
              className="text-2xl font-bold text-orange-500 tracking-tight"
            >
              NexStep<span className="text-white"> Shop</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              lorem Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Quaerat aut commodi omnis saepe doloribus consequatur praesentium
              quis corrupti ullam consectetur.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons (Placeholders) */}
              <span className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition cursor-pointer">
               <FaFacebook />
              </span>
              <span className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition cursor-pointer">
                <FaInstagram />
              </span>
              <span className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition cursor-pointer">
                <IoLogoWhatsapp />
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">
              Shop Info
            </h3>
            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:text-orange-500 transition duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-orange-500 transition duration-300"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="hover:text-orange-500 transition duration-300"
                >
                  My Cart
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="hover:text-orange-500 transition duration-300"
                >
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">
              Help Center
            </h3>
            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  href="#"
                  className="hover:text-orange-500 transition duration-300"
                >
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-orange-500 transition duration-300"
                >
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-orange-500 transition duration-300"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-orange-500 transition duration-300"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">
              Newsletter
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe
            </p>
            <div className="flex overflow-hidden rounded-md">
              <input
                type="email"
                placeholder="Email..."
                className="bg-gray-800 border-none px-4 py-2 w-full focus:ring-1 focus:ring-orange-500 outline-none text-sm text-white"
              />
              <button className="bg-orange-500 text-white px-4 py-2 hover:bg-orange-600 transition font-bold text-sm">
                JOIN
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8 mt-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>
              © {new Date().getFullYear()}{" "}
              <span className="text-orange-500 font-semibold">NextStep Shop</span>.
              All Rights Reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <span>We Accept: Visa, Mastercard, BKash</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
