import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-black/40 backdrop-blur-md shadow-lg py-4 px-6 flex justify-between items-center sticky top-0 z-50 border-b border-white/10">
      <Link to="/" className="text-2xl font-bold text-pink-500 tracking-wide">
        caspian._143 ❤️
      </Link>

      <div className="flex gap-8 text-sm font-semibold">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `transition hover:text-pink-500 ${
              isActive ? "text-pink-500" : "text-gray-300"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            `transition hover:text-pink-500 ${
              isActive ? "text-pink-500" : "text-gray-300"
            }`
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/special"
          className={({ isActive }) =>
            `transition hover:text-pink-500 ${
              isActive ? "text-pink-500" : "text-gray-300"
            }`
          }
        >
          Special ✨
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            `transition hover:text-pink-500 ${
              isActive ? "text-pink-500" : "text-gray-300"
            }`
          }
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `transition hover:text-pink-500 ${
              isActive ? "text-pink-500" : "text-gray-300"
            }`
          }
        >
          Contact
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
