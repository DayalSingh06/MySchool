// Login.jsx
import { Link } from "react-router-dom";
import DarkNavLogo from "../assets/DarkNavLogo.svg";
import RegisterPageBg from "../assets/RegisterPageBg.jpg";

import {
  MailIcon,
  EyeOnIcon,
  EyeOffIcon,
  RegisterUser,
} from "../Components/Navbars/SvgIcons";

import { useState } from "react";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-white lg:overflow-hidden">
      {/* ================= LEFT SECTION ================= */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden h-screen">
        <img
          src={RegisterPageBg}
          alt="loginPageBg"
          className="absolute inset-0 h-full w-full object-cover object-top blur-sm"
        />

        <div className="absolute inset-0 bg-linear-to-b from-[#9bb6ff]/70 via-[#8f82f5]/60 to-[#6f7df2]/70" />

        <div className="relative z-10 flex items-center justify-center w-full">
          <div className="bg-white/20 backdrop-blur-2xl rounded-2xl p-6 w-full max-w-xl text-white border border-white/20">
            <h3 className="text-md font-semibold mb-3">
              What's New on MySchool !!!
            </h3>

            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-3 mb-4 text-gray-800"
              >
                <h4 className="font-medium">School Update Title</h4>
                <p className="text-sm text-gray-500">
                  Short description about update...
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= RIGHT SECTION ================= */}
      <div className="w-full lg:w-1/2 flex-1 min-h-0 mt-2 overflow-y-auto hide-scrollbar flex flex-col items-center px-4 sm:px-6 md:px-10">
        {/* Logo */}
        <img
          src={DarkNavLogo}
          alt="Logo"
          className="sm:h-20 sm:w-35  mb-3 mt-5"
        />

        {/* Card */}
        <div className="w-full max-w-sm mt-10 border border-gray-200 rounded-md p-6">
          <h2 className="text-2xl sm:text-2xl font-semibold mb-1 text-[#202c4a]">
            Register
          </h2>
          <p className="text-sm sm:text-md text-gray-500 mb-6">
            Please enter your details to sign up
          </p>

          <label className="text-sm sm:text-md block mb-1">Name</label>
          <div className="relative w-full mb-4">
            <input
              type="text"
              className="w-full px-4 pr-11 py-2 sm:py-1.5 border border-gray-200 rounded-md 
               focus:outline-none"
            />

            {/* Right Icon */}
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#505b73] pointer-events-none">
              <RegisterUser />
            </span>
          </div>

          {/* Email */}
          <label className="text-sm sm:text-md block mb-1">Email Address</label>
          <div className="relative w-full mb-4">
            <input
              type="email"
              className="w-full px-4 pr-11 py-2 sm:py-1.5 border border-gray-200 rounded-md 
               focus:outline-none"
            />

            {/* Right Icon */}
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#505b73] pointer-events-none">
              <MailIcon />
            </span>
          </div>

          {/* Password */}
          <label className="text-sm sm:text-md block mb-1">Password</label>
          <div className="relative w-full mb-4">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full px-4 pr-11 py-2 sm:py-1.5 border border-gray-200 rounded-md 
               focus:outline-none"
            />

            {/* Eye Button */}
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#505b73] cursor-pointer"
            >
              {showPassword ? <EyeOnIcon /> : <EyeOffIcon />}
            </button>
          </div>

          <label className="text-sm sm:text-md block mb-1">
            Conform Password
          </label>
          <div className="relative w-full mb-4">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full px-4 pr-11 py-2 sm:py-1.5 border border-gray-200 rounded-md 
               focus:outline-none"
            />

            {/* Eye Button */}
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#505b73] cursor-pointer"
            >
              {showConfirmPassword ? <EyeOnIcon /> : <EyeOffIcon />}
            </button>
          </div>

          {/* Options */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
            <label className="flex text-md sm:text-md items-center gap-2 text-[#202c4a]">
              <input type="checkbox" className="w-4 h-4 accent-indigo-500 " />I
              Agree to
              <Link
                to="/Term&Privacy"
                className="relative text-[#3d5de0] font-medium
              after:absolute after:left-0 after:-bottom-1 
              after:h-0.5 after:w-0 after:bg-[#3d5de0] 
              after:transition-all after:duration-300 
              hover:after:w-full"
              >
                Term & Privacy
              </Link>
            </label>{" "}
          </div>

          {/* Button */}
          <button className="w-full text-sm sm:text-md bg-[#4f6de3] hover:bg-indigo-700 cursor-pointer text-white py-2 sm:py-2.5 rounded-md transition">
            Sign Up
          </button>

          <p className="text-md sm:text-md text-center mt-6 cursor-pointer">
            Already have an account?{" "}
            <Link
              to="/login"
              className="relative text-[#3d5de0] font-medium
              after:absolute after:left-0 after:-bottom-1 
              after:h-0.5 after:w-0 after:bg-[#3d5de0] 
              after:transition-all after:duration-300 
              hover:after:w-full"
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Footer */}
        <span className="sm:mt-10 mb-5 text-sm sm:text-md text-[#6b7387]">
          Copyright © 2024 - Preskool
        </span>
      </div>
    </div>
  );
}
