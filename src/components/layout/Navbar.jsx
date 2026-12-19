import { useState } from "react";
import useTheme from "../../hooks/useTheme.js";
import { profile } from "../../data/profile.js";

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <header className="fixed w-full top-0 left-0 z-50 bg-white/95 dark:bg-black/95 backdrop-blur-md shadow-md border-b border-gray-100 dark:border-gray-900 transition-colors duration-300">
      <div className="container mx-auto flex justify-between items-center p-4">
        <a href="#home">
          <h1 className="text-2xl font-bold text-yellow-500 tracking-wider">
            {profile.name.toUpperCase()}
          </h1>
        </a>

        <div className="hidden md:flex items-center space-x-6">
          <ul className="flex space-x-6 text-gray-800 dark:text-white font-medium">
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="hover:text-yellow-500 dark:hover:text-yellow-400 transition duration-200"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={toggle}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-yellow-500 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-500 hover:text-black transition duration-200 text-sm font-semibold cursor-pointer shadow-sm"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        <div className="flex items-center space-x-3 md:hidden">
          <button
            onClick={toggle}
            className="px-2.5 py-1 rounded-full border border-yellow-500 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-500 hover:text-black transition duration-200 text-xs font-semibold"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button
            id="menuBtn"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-yellow-500 text-2xl focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 px-6 py-4 shadow-lg">
          <ul className="space-y-3 font-medium">
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="block text-gray-800 dark:text-white hover:text-yellow-500 dark:hover:text-yellow-400 transition duration-200"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
