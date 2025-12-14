import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Error = () => {
  // Parallax Mouse Effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const elements = document.querySelectorAll(".parallax");
      elements.forEach((el) => {
        const speed = el.getAttribute("data-speed");
        const x = (window.innerWidth - e.pageX * speed) / 200;
        const y = (window.innerHeight - e.pageY * speed) / 200;
        el.style.transform = `translateX(${x}px) translateY(${y}px)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-gray-800">

      {/* Floating Gradient Blobs (Animation Background) */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500 opacity-20 blur-3xl rounded-full parallax" data-speed="3"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-yellow-500 opacity-20 blur-3xl rounded-full parallax" data-speed="2"></div>
      <div className="absolute top-1/2 right-1/2 w-64 h-64 bg-blue-500 opacity-20 blur-3xl rounded-full parallax" data-speed="4"></div>

      {/* Main UI */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="backdrop-blur-xl bg-white/10 p-10 rounded-2xl shadow-2xl border border-white/20 max-w-lg w-full text-center"
      >
        {/* Neon Glow 404 */}
        <h1 className="text-7xl md:text-8xl font-extrabold text-white drop-shadow-[0_0_15px_#f7b80a]">
          404
        </h1>

        {/* Funny Broken Robot */}
        <img
          src="https://cdn-icons-png.flaticon.com/512/4712/4712105.png"
          alt="Robot"
          className="w-32 mx-auto my-4 animate-bounce"
        />

        {/* Typewriter Text */}
        <motion.p
          className="text-xl text-gray-300 h-8 overflow-hidden border-r-2 border-yellow-400 whitespace-nowrap mx-auto w-fit"
          initial={{ width: 0 }}
          animate={{ width: "30.5ch" }}
          transition={{ duration: 2, ease: "linear" }}
        >
          Oops! This page seems lost in space.
        </motion.p>

        <p className="text-gray-400 mt-4">
          The page you are looking for doesn't exist or has been moved.
        </p>

        {/* Back Home Button */}
        <Link to="/">
          <button className="mt-6 px-6 py-3 bg-yellow-500 text-black font-semibold rounded-full hover:bg-yellow-600 shadow-xl hover:shadow-yellow-500/50 transition-all duration-300">
            Go Back Home
          </button>
        </Link>
      </motion.div>
    </div>
  );
};

export default Error;
