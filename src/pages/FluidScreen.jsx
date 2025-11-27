import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
const FluidScreen = () => {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      {/* Animated Waves */}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        className="absolute bottom-0 left-0 w-full"
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <path
          fill="rgba(255,255,255,0.25)"
          d="M0,160L40,170.7C80,181,160,203,240,208C320,213,400,203,480,181.3C560,160,640,128,720,138.7C800,149,880,203,960,192C1040,181,1120,107,1200,69.3C1280,32,1360,32,1400,32L1440,32L1440,320L0,320Z"
        ></path>
      </motion.svg>

      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        className="absolute bottom-0 left-0 w-full"
        animate={{
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <path
          fill="rgba(255,255,255,0.45)"
          d="M0,224L48,213.3C96,203,192,181,288,165.3C384,149,480,139,576,144C672,149,768,171,864,165.3C960,160,1056,128,1152,133.3C1248,139,1344,181,1392,202.7L1440,224L1440,0L0,0Z"
        ></path>
      </motion.svg>

      <motion.div
        className="absolute inset-0 flex items-center justify-center flex-col text-white text-center p-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <h1 className="text-5xl font-extrabold drop-shadow-xl">
          WelCome Admin
        </h1>
        <div className="flex justify-center items-center text-2xl">
          <Link to="/dashboard">Dashboard</Link>
          <span className="text-pink-700 font-bold">|</span>
          <Link to="/details">Details</Link>
        </div>
      </motion.div>
    </div>
  );
};

export default FluidScreen;
