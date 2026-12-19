export default function Tag({ children }) {
  return (
    <span className="px-4 py-1.5 rounded-full text-sm font-medium border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-black/70 text-gray-800 dark:text-gray-200 shadow-sm hover:border-yellow-500 hover:text-yellow-600 dark:hover:text-yellow-400 transition duration-200">
      {children}
    </span>
  );
}
