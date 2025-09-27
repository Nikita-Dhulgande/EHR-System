import React from "react";
import NavBar from "./NavBar";
import doctorImage from "./doc.jpg"; // Replace with the path to your doctor image
import { motion } from "framer-motion"; // Install framer-motion for animations: npm install framer-motion

function LandingPage() {
  return (
    <div>
      <NavBar />
      <div
        className="bg-cover bg-center bg-no-repeat min-h-screen flex items-center justify-center text-white relative"
        style={{
          backgroundImage: `url(${doctorImage})`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl text-center px-6">
          {/* Animated Headline */}
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold tracking-wide mb-6"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            Transforming Healthcare with <span className="text-teal-400">Innovation</span>
          </motion.h1>

          {/* Subtext with Hover Effect */}
          <motion.p
            className="text-lg md:text-xl leading-relaxed mb-8 hover:text-teal-300 transition duration-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          >
            Secure, transparent, and accessible medical records powered by
            blockchain technology. Empowering patients and healthcare providers
            with seamless and trustworthy data management.
          </motion.p>

          {/* Call-to-Action Button with Hover & Animation */}
          <motion.button
            className="bg-teal-500 text-white py-3 px-8 rounded-full text-lg shadow-lg font-bold uppercase tracking-wide hover:bg-teal-600 hover:scale-105 transition duration-300"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            whileHover={{ scale: 1.1, transition: { duration: 0.3 } }}
            onClick={() => alert("Explore the Future of Healthcare!")}
          >
            Get Started
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
