import React, { useEffect, useState } from "react";
import {
  SunIcon,
  MoonIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import Logo from "../logo.svg";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
  );
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const closeMenuAndScroll = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="fixed w-full z-50 bg-white/80 dark:bg-gray-900/70 backdrop-blur border-b border-gray-200/60 dark:border-white/10 transition-colors">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => closeMenuAndScroll("#home")}
          className="flex items-center gap-2"
        >
          <img src={Logo} alt="Logo" className="h-8 w-8 rounded-md" />
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            MyPortfolio
          </span>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-8 text-gray-800 dark:text-gray-200 font-medium">
          <li>
            <button
              onClick={() => closeMenuAndScroll("#home")}
              className="hover:text-blue-500"
            >
              Home
            </button>
          </li>
          <li>
            <button
              onClick={() => closeMenuAndScroll("#about")}
              className="hover:text-blue-500"
            >
              About
            </button>
          </li>
          <li>
            <button
              onClick={() => closeMenuAndScroll("#portfolio")}
              className="hover:text-blue-500"
            >
              Portfolio
            </button>
          </li>
          <li>
            <button
              onClick={() => closeMenuAndScroll("#contact")}
              className="hover:text-blue-500"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Actions */}
        <div className="flex items-center space-x-3">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode((v) => !v)}
            aria-label="Toggle theme"
            aria-pressed={darkMode}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition-transform"
          >
            {darkMode ? (
              <SunIcon className="h-6 w-6 text-yellow-400" />
            ) : (
              <MoonIcon className="h-6 w-6 text-gray-800 dark:text-gray-200" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-800 dark:text-gray-200"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <XMarkIcon className="h-7 w-7" />
            ) : (
              <Bars3Icon className="h-7 w-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col space-y-4 bg-white dark:bg-gray-900 px-6 py-4 text-gray-800 dark:text-gray-200 font-medium border-t border-gray-200/60 dark:border-white/10">
          <li>
            <button onClick={() => closeMenuAndScroll("#home")}>Home</button>
          </li>
          <li>
            <button onClick={() => closeMenuAndScroll("#about")}>About</button>
          </li>
          <li>
            <button onClick={() => closeMenuAndScroll("#portfolio")}>
              Portfolio
            </button>
          </li>
          <li>
            <button onClick={() => closeMenuAndScroll("#contact")}>
              Contact
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
}
