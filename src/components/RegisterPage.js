import React from "react"; 
import { useNavigate } from "react-router-dom";
import NavBar from "./NavBar";

const RegisterPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-r from-white via-sky-200 to-white min-h-screen"> {/* Gradient background matching header/footer */}
      <NavBar />
      <div className="min-h-screen flex items-center justify-center font-mono">
        <div className="space-y-6 mt-[-50px] w-full max-w-xs mx-auto">
          <button
            className="bg-sky-500 text-white font-bold py-2 px-4 rounded w-full transition duration-300 ease-in-out transform hover:scale-105 hover:bg-sky-400 shadow-lg"
            onClick={() => {
              navigate("/doctor_registration");
            }}
          >
            Doctor Registration
          </button>
          <button
            className="bg-sky-500 text-white font-bold py-2 px-4 rounded w-full transition duration-300 ease-in-out transform hover:scale-105 hover:bg-sky-400 shadow-lg"
            onClick={() => {
              navigate("/patient_registration");
            }}
          >
            Patient Registration
          </button>
          <button
            className="bg-sky-500 text-white font-bold py-2 px-4 rounded w-full transition duration-300 ease-in-out transform hover:scale-105 hover:bg-sky-400 shadow-lg"
            onClick={() => {
              navigate("/diagnostic_registration");
            }}
          >
            Diagnostics Registration
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
