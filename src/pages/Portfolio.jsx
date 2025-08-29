import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaLink } from "react-icons/fa";

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("*");

  const projects = [
    {
      id: 1,
      title: "VehicleBlacklistChain",
      category: "blockchain",
      image:
        "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&h=300&fit=crop",
      description:
        "Hyperledger Fabric, Go — decentralized vehicle theft reporting and blacklist verification.",
      filter: "filter-blockchain",
    },
    {
      id: 2,
      title: "CryptoLedger Exchange",
      category: "web3",
      image:
        "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=500&h=300&fit=crop",
      description:
        "Ethereum, React — ERC-20 token (2% fee), JWT auth, transaction tracking.",
      filter: "filter-web3",
    },
    {
      id: 3,
      title: "SmartFacebook DApp",
      category: "web3",
      image:
        "https://images.unsplash.com/photo-1639762681057-408e52174e2b?w=500&h=300&fit=crop",
      description:
        "Ethereum, IPFS — decentralized social media with token rewards and content storage.",
      filter: "filter-web3",
    },
    {
      id: 4,
      title: "JobLadder",
      category: "mern",
      image:
        "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&h=300&fit=crop",
      description:
        "MERN Stack — job portal with resume parsing and smart contract-based hiring.",
      filter: "filter-mern",
    },
  ];

  const filters = [
    { key: "*", label: "All" },
    { key: "filter-blockchain", label: "Blockchain" },
    { key: "filter-web3", label: "Web3" },
    { key: "filter-mern", label: "MERN" },
  ];

  const filteredProjects =
    activeFilter === "*"
      ? projects
      : projects.filter((project) => project.filter === activeFilter);

  return (
    <section id="portfolio" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Selected work spanning Hyperledger Fabric networks, Ethereum smart
            contracts, and full-stack DApps.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((filter) => (
              <motion.button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter.key
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="wait">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    {/* Project Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 flex space-x-4">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300"
                          >
                            <FaSearch />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-12 h-12 bg-white text-gray-800 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors duration-300"
                          >
                            <FaLink />
                          </motion.button>
                        </div>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
 