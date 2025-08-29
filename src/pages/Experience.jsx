import React from "react";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section className="py-20 bg-white" id="experience">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center mb-12"
        >
          Professional Experience
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gray-50 rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-semibold">Blockchain Intern</h3>
          <p className="text-sm text-gray-500">
            Kerala Blockchain Academy | Apr 2025 – Aug 2025
          </p>
          <ul className="mt-4 list-disc pl-6 text-gray-700 space-y-2">
            <li>
              Developed DAO governance UI with React.js & Ethereum smart
              contracts.
            </li>
            <li>
              Created/deployed ERC20 governance and farming tokens (Sepolia).
            </li>
            <li>
              Integrated Uniswap liquidity & explored IoT-aquaponics DAO use
              case.
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
