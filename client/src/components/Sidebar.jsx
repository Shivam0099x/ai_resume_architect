import React from "react";
import { Link } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";

const Sidebar = ({ menuOpen, setMenuOpen }) => {
  return (
    <>
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/30 md:hidden"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 md:hidden
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-end p-4">
          <button
            onClick={() => setMenuOpen(false)}
            className="text-2xl"
          >
            ✕
          </button>
        </div>

        <ul className="flex flex-col space-y-6 px-6 text-gray-700 font-medium">

          <li>
            <ScrollLink
              to="features"
              smooth={true}
              duration={500}
              spy={true}
              onClick={() => setMenuOpen(false)}
              className="cursor-pointer hover:text-purple-600"
            >
              Features
            </ScrollLink>
          </li>

          <li>
            <ScrollLink
              to="pricing"
              smooth={true}
              duration={500}
              spy={true}
              onClick={() => setMenuOpen(false)}
              className="cursor-pointer hover:text-purple-600"
            >
              Pricing
            </ScrollLink>
          </li>

          <li>
            <ScrollLink
              to="howitworks"
              smooth={true}
              duration={500}
              spy={true}
              onClick={() => setMenuOpen(false)}
              className="cursor-pointer hover:text-purple-600"
            >
              How it Works
            </ScrollLink>
          </li>

          <li>
            <Link
              to="/template"
              onClick={() => setMenuOpen(false)}
              className="cursor-pointer hover:text-purple-600"
            >
              Templates
            </Link>
          </li>

        </ul>

        <div className="flex flex-col px-6 mt-8 space-y-4">

          <Link
            to="/login"
            className="text-gray-700 font-bold"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>

          <Link
            to="/dashboard"
            className="bg-purple-600 text-white px-4 py-2 rounded-lg
            transform transition-all duration-300
            hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/60"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
          </Link>

        </div>

      </div>
    </>
  );
};

export default Sidebar;