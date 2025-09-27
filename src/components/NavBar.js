import React from "react"; 
import { useNavigate } from "react-router-dom"; 
import logo from "./logo_new.png";

const NavBar = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-gradient-to-r from-white via-sky-200 to-white text-black h-[100px] shadow-md">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <div className="shrink-0">
            <img
              className="h-20 w-auto cursor-pointer" // Adjusted logo height to h-20 for better alignment
              src={logo}
              alt="Logo"
              onClick={() => navigate("/")}
            />
          </div>

          {/* Title */}
          <div className="text-center flex-grow">
            <span
              className="text-2xl sm:text-3xl lg:text-4xl font-semibold cursor-pointer"
              onClick={() => navigate("/")}
            >
              Digital Health Records
            </span>
          </div>

          {/* Navigation buttons */}
          <div className="flex space-x-6">
            <button
              className="text-lg px-4 py-2 rounded-md font-medium transition-transform duration-300 ease-in-out transform hover:scale-110"
              onClick={() => navigate("/")}
            >
              Home
            </button>
            <button
              className="text-lg px-4 py-2 rounded-md font-medium transition-transform duration-300 ease-in-out transform hover:scale-110"
              onClick={() => navigate("/AboutPage")}
            >
              About Us
            </button>
            <button
              className="text-lg px-4 py-2 rounded-md font-medium transition-transform duration-300 ease-in-out transform hover:scale-110"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
            <button
              className="text-lg px-4 py-2 rounded-md font-medium transition-transform duration-300 ease-in-out transform hover:scale-110"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
