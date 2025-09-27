import React from "react";
import { useNavigate } from "react-router-dom";
import "../CSS/./AboutUs.css";
import NavBar from "./NavBar";
import hospitalImage from "../images/hospital.png"; // Import the hospital image

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-r from-white via-sky-200 to-white min-h-screen"> {/* Set background gradient to match header/footer */}
      <NavBar />
      <div className="hospital-image-container">
        <img
          src={hospitalImage} // Use the imported hospital image
          alt="Hospital"
          className="hospital-image"
        />
      </div>

      <div className="flex justify-center items-center min-h-screen">
        <div className="flex flex-col text-custom-blue space-y-8 w-3/5 p-8 bg-white shadow-lg rounded-lg transition-transform duration-10000 ease-in-out transform hover:scale-105">
          <div className="space-y-4">
            <h1 className="text-2xl font-semibold text-center text-black">About Us</h1> {/* Adjusted heading styles */}
            <div className="about-content text-left"> {/* Left align the content */}
              <h2 className="text-xl font-semibold text-black">Who We Are</h2>
              <p className="text-gray-700">
                We are a dedicated team of healthcare professionals and
                technologists committed to revolutionizing the way Electronic
                Health Records (EHR) are managed. Our mission is to provide a
                secure, efficient, and user-friendly platform for managing EHR.
              </p>

              <h2 className="text-xl font-semibold text-black">What We Do</h2>
              <p className="text-gray-700">
                Our EHR management system provides a comprehensive solution for
                Doctors, Patients, and Diagnostic Centers. We leverage the
                power of Ethereum blockchain for secure data storage and smart
                contracts for access control and data management.
              </p>

              <h3 className="text-lg font-semibold text-black">For Doctors</h3>
              <p className="text-gray-700">
                Doctors can access the patient list assigned to them, view
                patient records and medical history, and write comments and
                treatment plans for treating patients.
              </p>

              <h3 className="text-lg font-semibold text-black">For Patients</h3>
              <p className="text-gray-700">
                Patients can view their own medical records and history, upload
                new medical records, test reports, and other documents, and
                grant access to doctors.
              </p>

              <h3 className="text-lg font-semibold text-blacke">For Diagnostic Centers</h3>
              <p className="text-gray-700">
                Diagnostic Centers can view comments and treatment plans from
                doctors and upload EHR reports to patient records.
              </p>

              <h2 className="text-xl font-semibold text-black">Our Commitment</h2>
              <p className="text-gray-700">
                We are committed to ensuring the integrity and security of
                patient data. Our system ensures that only authorized users
                have access to patient records. Patients have control over who
                can access their medical records and can grant or revoke access
                as needed.
              </p>

              <h2 className="text-xl font-semibold text-black">Contact Us</h2>
              <p className="text-gray-700">
                We'd love to hear from you! If you have any questions or
                feedback, please feel free to contact us on Phone: +123 456 7890, Email: example@company.com.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-8">
        <button
          className="bg-sky-500 text-white font-bold py-2 px-4 rounded transition duration-300 ease-in-out transform hover:scale-110 hover:bg-sky-400"
          onClick={() => {
            navigate("/");
          }}
        >
          Back to Home Page
        </button>
      </div>
    </div>
  );
};

export default AboutUs;
