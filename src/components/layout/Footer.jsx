import { profile } from "../../data/profile.js";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-black text-gray-600 dark:text-gray-400 py-6 md:px-12 max-w-6xl mx-auto px-6 transition-colors duration-300">
      <div className="text-center text-sm text-gray-500 dark:text-gray-500 mt-8 border-t border-gray-200 dark:border-gray-800 pt-6">
        © 2026 {profile.name}. All rights reserved. Crafted with passion and clean code.🌟
      </div>
    </footer>
  );
}
