import { useEffect, useRef, useState } from "react";
import { SunIcon, MoonIcon } from "./SvgIcons";
import { useNavigate, Link } from "react-router-dom";

import Darklogo from "../../assets/DarkNavlogo.svg";
import Lightlogo from "../../assets/LightNavlogo.svg";

import "../../styles/PublicNavbar.css";

// ---------------- Component ----------------
const Navbar = () => {
  const [isDark, setIsDark] = useState(false);

  const buttonRef = useRef(null);
  const popupRef = useRef(null);

  const navigate = useNavigate();

  // Click outside (future dropdown ready)
  useEffect(() => {
    const handleClickOutside = (e) => {
      const clickedOnButton = buttonRef.current?.contains(e.target);
      const clickedOnPopup = popupRef.current?.contains(e.target);

      if (!clickedOnButton && !clickedOnPopup) {
        // future dropdown close logic
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Dark mode toggle
  useEffect(() => {
    document.body.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <>
      <nav
        className={`Navbar h-16 w-full flex items-center justify-between px-6 
  fixed top-0 z-50 transition-colors duration-300
  ${isDark ? "bg-[#0f0c1c]" : "bg-gray-300"} NavBackground`}
      >
        {/* Left */}
        <div className="flex items-center gap-6">
          <img
            src={isDark ? Lightlogo : Darklogo}
            alt="Logo"
            onClick={() => navigate("/")}
            className="h-12 w-35 cursor-pointer transition-transform hover:scale-105"
          />

          <div className="hidden md:flex items-center gap-8 text-lg font-normal ml-30">
            <Link to="/" className="relative group">
              Home
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-indigo-500 transition-all group-hover:w-full"></span>
            </Link>

            <Link to="/features" className="relative group ml-5">
              Features
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-indigo-500 transition-all group-hover:w-full"></span>
            </Link>

            <Link to="/services" className="relative group ml-5">
              Services
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-indigo-500 transition-all group-hover:w-full"></span>
            </Link>

            <Link to="/contact" className="relative group ml-5">
              Contact
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-indigo-500 transition-all group-hover:w-full"></span>
            </Link>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* Dark Mode */}
          <button
            onClick={() => setIsDark((prev) => !prev)}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-400  transition Login"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Login */}
          <button
            onClick={() => navigate("/login")}
            className="px-4 h-10 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-400 transition Login"
          >
            Login
          </button>

          {/* Signup */}
          <button
            onClick={() => navigate("/register")}
            className="px-5 h-10 rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 shadow-md transition"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-16"></div>
    </>
  );
};

export default Navbar;
