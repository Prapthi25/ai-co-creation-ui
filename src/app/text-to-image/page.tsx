"use client";
import axios from "axios";
import { Download, Image as ImageIcon, Moon, Sparkles, Sun } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://127.0.0.1:5000";

export default function TextToImagePage() {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState("");
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const username = localStorage.getItem("username");
    const savedTheme = localStorage.getItem("theme") || "dark";

    if (!username) {
      router.push("/login");
    } else {
      setUser(username);
      setTheme(savedTheme);
    }
  }, [router]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const generateImage = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setImageUrl("");

    try {
      // ✅ Send JSON body instead of FormData
      const res = await axios.post(`${API_BASE}/api/generate-image`, {
        prompt,
      });

      // ✅ Use the backend’s returned URL
      setImageUrl(`${API_BASE}${res.data.url}`);
    } catch (err) {
      console.error("⚠️ Image generation failed:", err);
      alert("⚠️ Error: Could not generate image. Check your backend logs.");
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;
  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
          : "bg-gradient-to-br from-blue-50 via-white to-purple-50"
      }`}
    >
      {/* Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 backdrop-blur-lg ${
          isDark
            ? "bg-gray-900/80 border-gray-700"
            : "bg-white/80 border-gray-200"
        } border-b transition-colors duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Sparkles
                className={`w-8 h-8 ${
                  isDark ? "text-green-400" : "text-green-600"
                }`}
              />
              <span
                className={`text-xl font-bold ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                AI Text-to-Image
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <span
                className={`text-sm ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Welcome, <span className="font-semibold">{user}</span> 👋
              </span>

              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  isDark
                    ? "bg-gray-800 hover:bg-gray-700 text-yellow-400"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }`}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-28 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Sparkles
              className={`w-8 h-8 ${
                isDark ? "text-green-400" : "text-green-600"
              }`}
            />
            <h1
              className={`text-4xl font-extrabold ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              🎨 AI Text-to-Image Generator
            </h1>
          </div>
          <p
            className={`text-lg mb-8 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Describe anything you imagine and let AI turn your words into
            stunning visuals!
          </p>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Type your image prompt (e.g. 'A cyberpunk cityscape at night')"
            className={`w-full h-32 p-4 rounded-lg shadow-sm focus:ring-2 outline-none mb-6 ${
              isDark
                ? "bg-gray-800 text-white border border-gray-700 focus:ring-green-500"
                : "bg-white text-gray-900 border border-gray-300 focus:ring-green-400"
            }`}
          />

          <button
            onClick={generateImage}
            disabled={loading}
            className={`px-8 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 mx-auto transition-all duration-300 ${
              isDark
                ? "bg-green-600 hover:bg-green-500 text-white"
                : "bg-green-600 hover:bg-green-700 text-white"
            }`}
          >
            {loading ? (
              <span className="animate-pulse">Generating...</span>
            ) : (
              <>
                <ImageIcon className="w-5 h-5" /> <span>Generate Image</span>
              </>
            )}
          </button>

          {imageUrl && (
            <div
              className={`mt-10 rounded-xl shadow-lg p-6 transition-all ${
                isDark ? "bg-gray-800" : "bg-white"
              }`}
            >
              <img
                src={imageUrl}
                alt="Generated"
                className="rounded-lg shadow-md mx-auto max-h-[400px]"
              />
              <a
                href={imageUrl}
                download
                className="mt-4 inline-flex items-center space-x-2 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
              >
                <Download className="w-5 h-5" /> <span>Download Image</span>
              </a>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer
        className={`border-t backdrop-blur-lg transition-colors duration-300 ${
          isDark
            ? "border-gray-800 bg-gray-900/50"
            : "border-gray-200 bg-white/50"
        }`}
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
                  isDark
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                About
              </a>
              <a
                href="#"
                className={`text-sm transition-colors ${
                  isDark
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Privacy
              </a>
              <a
                href="#"
                className={`text-sm transition-colors ${
                  isDark
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
