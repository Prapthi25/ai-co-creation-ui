"use client";

export default function Footer({ theme }: { theme: string }) {
  const isDark = theme === "dark";

  return (
    <footer
      className={`border-t ${
        isDark ? "border-gray-800 bg-gray-900/50" : "border-gray-200 bg-white/50"
      } backdrop-blur-lg transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div
            className={`text-sm ${
              isDark ? "text-gray-400" : "text-gray-600"
            } mb-4 md:mb-0`}
          >
            © 2025 AI Co-Creation. Build with AI, not just for AI.
          </div>
          <div className="flex items-center space-x-6">
            <a
              href="#"
              className={`text-sm transition-colors ${
                isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              About
            </a>
            <a
              href="#"
              className={`text-sm transition-colors ${
                isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Privacy
            </a>
            <a
              href="#"
              className={`text-sm transition-colors ${
                isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
