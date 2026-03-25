import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import { Link as ScrollLink } from "react-scroll";
import { Link } from "react-router-dom";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <div className="bg-white shadow fixed top-0 left-0 w-full z-50">

      <nav className="flex items-center justify-between px-8 py-4">

        <div className="text-xl font-bold">
          <img
            src="/logo_214805_1773383248-removebg-preview (1).png"
            alt="logo"
            className="w-30"
          />
        </div>

        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">

          <li>
            <ScrollLink
              to="features"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="text-purple-600"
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
              activeClass="text-purple-600"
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
              activeClass="text-purple-600"
              className="cursor-pointer hover:text-purple-600"
            >
              How it Works
            </ScrollLink>
          </li>

          <li>
            <Link
              to="/template"
              className="cursor-pointer hover:text-purple-600"
            >
              Templates
            </Link>
          </li>

        </ul>


        <div className="hidden md:flex items-center space-x-4">

            {user ? (
              <>
                <span className="font-medium text-gray-700">
                  Hi, {user.name}
                </span>

                <button
                  onClick={() => {
                    localStorage.removeItem("user");
                    setUser(null);
                    alert('Logged out successfully')
                  }}
                  className="text-red-500 font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 font-bold">
                  Login
                </Link>

                <Link
                  to="/dashboard"
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg"
                >
                  Get Started
                </Link>
              </>
            )}

          </div>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>

      </nav>

      <Sidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

    </div>
  );
};

export default Navbar;