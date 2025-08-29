

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaChevronDown,
} from "react-icons/fa";

const Hero = () => {
  const [currentText, setCurrentText] = useState(0);
  const texts = [
    "Blockchain Developer",
    "Hyperledger Fabric Developer",
    "Full Stack (MERN) Developer",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/blockchain-portfolio/public/images/WhatsApp Image 2025-08-11 at 11.28.35 AM.jpeg"
          alt="Hero background"
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6 text-shadow-lg"
        >
          MANEESH MADHUSUDHANAN
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl md:text-3xl mb-8 text-gray-200"
        >
          I'm{" "}
          <span className="text-blue-400 font-semibold">
            {texts[currentText]}
          </span>
          <span className="animate-pulse">|</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex justify-center gap-8 mb-12"
        >
          <motion.a
            href="https://github.com/maneeshmadhusudhanan"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-300 border border-white border-opacity-30"
          >
            <FaGithub size={28} />
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/maneesh-madhusudhanan-50967a132"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-300 border border-white border-opacity-30"
          >
            <FaLinkedin size={28} />
          </motion.a>

          <motion.a
            href="mailto:maneeshroks@gmail.com"
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-300 border border-white border-opacity-30"
          >
            <FaEnvelope size={28} />
          </motion.a>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="space-y-4"
        >
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Building the future of decentralized applications with cutting-edge
            blockchain technology and innovative solutions.
          </p>

          <motion.a
            href="#about"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <span>Explore My Work</span>
            <FaChevronDown />
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white text-center"
        >
          <FaChevronDown size={24} />
          <p className="text-sm mt-2">Scroll to explore</p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
