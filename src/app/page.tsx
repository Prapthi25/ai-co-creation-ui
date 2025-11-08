"use client";
import { Moon, Sparkles, Sun } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Landing() {
  const router = useRouter();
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

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" : "bg-gradient-to-br from-blue-50 via-white to-purple-50"
    }`}>
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-lg ${
        isDark ? "bg-gray-900/80 border-gray-700" : "bg-white/80 border-gray-200"
      } border-b transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className={`w-8 h-8 ${isDark ? "text-blue-400" : "text-blue-600"}`} />
              <span className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                AI Co-Creation
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}>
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
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className={`text-5xl md:text-6xl font-bold mb-6 ${
              isDark ? "text-white" : "text-gray-900"
            }`}>
              Human + AI
              <span className={`block mt-2 bg-gradient-to-r ${
                isDark 
                  ? "from-blue-400 to-purple-400" 
                  : "from-blue-600 to-purple-600"
              } bg-clip-text text-transparent`}>
                Co-Creation for the Future
              </span>
            </h1>
            <p className={`text-xl md:text-2xl ${
              isDark ? "text-gray-300" : "text-gray-600"
            } max-w-3xl mx-auto`}>
              Build with AI, not just for AI. Amplify your creativity, productivity, and learning.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* AI Co-Writer Card */}
            <div
             onClick={() => router.push("/copilot")}
              className={`group cursor-pointer rounded-2xl p-8 transition-all duration-300 transform hover:scale-105 ${
                isDark
                  ? "bg-gradient-to-br from-purple-900/50 to-pink-900/50 hover:from-purple-800/60 hover:to-pink-800/60 border border-purple-500/20"
                  : "bg-white hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 border-2 border-gray-200 hover:border-purple-300"
              } shadow-xl hover:shadow-2xl`}
            >
           <h3 className={`text-2xl font-bold mb-4 ${
  isDark ? "text-white" : "text-gray-900"
}`}>
  🤖 AI Co-creation
</h3>

<p className={`text-lg mb-6 ${
  isDark ? "text-gray-300" : "text-gray-600"
}`}>
  Your intelligent companion for coding, creativity, and personalized learning.
</p>

<ul className={`space-y-3 mb-6 ${
  isDark ? "text-gray-400" : "text-gray-600"
}`}>
  <li className="flex items-center space-x-2">
    <span className={`w-1.5 h-1.5 rounded-full ${
      isDark ? "bg-purple-400" : "bg-purple-600"
    }`}></span>
    <span>Code refactor suggestions</span>
  </li>
  <li className="flex items-center space-x-2">
    <span className={`w-1.5 h-1.5 rounded-full ${
      isDark ? "bg-purple-400" : "bg-purple-600"
    }`}></span>
    <span>Creative co-creation</span>
  </li>
  <li className="flex items-center space-x-2">
    <span className={`w-1.5 h-1.5 rounded-full ${
      isDark ? "bg-purple-400" : "bg-purple-600"
    }`}></span>
    <span>Personalized AI tutoring</span>
  </li>
</ul>
              
              
              <div className={`flex items-center text-sm font-semibold ${
                isDark ? "text-purple-400 group-hover:text-purple-300" : "text-purple-600 group-hover:text-purple-700"
              }`}>
                Explore Now
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
            {/* <div
              onClick={() => router.push("/co-writer")}
              className={`group cursor-pointer rounded-2xl p-8 transition-all duration-300 transform hover:scale-105 ${
                isDark
                  ? "bg-gradient-to-br from-blue-900/50 to-purple-900/50 hover:from-blue-800/60 hover:to-purple-800/60 border border-blue-500/20"
                  : "bg-white hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 border-2 border-gray-200 hover:border-blue-300"
              } shadow-xl hover:shadow-2xl`}
            >
              <div className={`inline-flex p-4 rounded-xl mb-6 ${
                isDark ? "bg-blue-500/20" : "bg-blue-100"
              }`}>
                <Sparkles className={`w-8 h-8 ${
                  isDark ? "text-blue-400" : "text-blue-600"
                }`} />
              </div>
              
              <h3 className={`text-2xl font-bold mb-4 ${
                isDark ? "text-white" : "text-gray-900"
              }`}>
                ✍️ AI Co-Writer
              </h3>
              
              <p className={`text-lg mb-6 ${
                isDark ? "text-gray-300" : "text-gray-600"
              }`}>
                Your intelligent writing companion that learns your style and helps you create better content faster.
              </p>
              
              <ul className={`space-y-3 mb-6 ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}>
                <li className="flex items-center space-x-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    isDark ? "bg-blue-400" : "bg-blue-600"
                  }`}></span>
                  <span>Real-time collaboration</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    isDark ? "bg-blue-400" : "bg-blue-600"
                  }`}></span>
                  <span>Style adaptation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    isDark ? "bg-blue-400" : "bg-blue-600"
                  }`}></span>
                  <span>Smart suggestions</span>
                </li>
              </ul>
              
              <div className={`flex items-center text-sm font-semibold ${
                isDark ? "text-blue-400 group-hover:text-blue-300" : "text-blue-600 group-hover:text-blue-700"
              }`}>
                Get Started
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div> */}

            {/* Document AI Card */}
       {/* Text-to-Image Generator Card */}
<div
  onClick={() => router.push("/text-to-image")}
  className={`group cursor-pointer rounded-2xl p-8 transition-all duration-300 transform hover:scale-105 ${
    isDark
      ? "bg-gradient-to-br from-green-900/50 to-blue-900/50 hover:from-green-800/60 hover:to-blue-800/60 border border-green-500/20"
      : "bg-white hover:bg-gradient-to-br hover:from-green-50 hover:to-blue-50 border-2 border-gray-200 hover:border-green-300"
  } shadow-xl hover:shadow-2xl`}
>
  <div className={`inline-flex p-4 rounded-xl mb-6 ${
    isDark ? "bg-green-500/20" : "bg-green-100"
  }`}>
    <Sparkles className={`w-8 h-8 ${
      isDark ? "text-green-400" : "text-green-600"
    }`} />
  </div>

  <h3 className={`text-2xl font-bold mb-4 ${
    isDark ? "text-white" : "text-gray-900"
  }`}>
    🎨 AI Text-to-Image Generator
  </h3>

  <p className={`text-lg mb-6 ${
    isDark ? "text-gray-300" : "text-gray-600"
  }`}>
    Turn your imagination into stunning visuals instantly with AI-powered art generation.
  </p>

  <ul className={`space-y-3 mb-6 ${
    isDark ? "text-gray-400" : "text-gray-600"
  }`}>
    <li className="flex items-center space-x-2">
      <span className={`w-1.5 h-1.5 rounded-full ${
        isDark ? "bg-green-400" : "bg-green-600"
      }`}></span>
      <span>Real-time AI rendering</span>
    </li>
    <li className="flex items-center space-x-2">
      <span className={`w-1.5 h-1.5 rounded-full ${
        isDark ? "bg-green-400" : "bg-green-600"
      }`}></span>
      <span>Download generated art</span>
    </li>
    <li className="flex items-center space-x-2">
      <span className={`w-1.5 h-1.5 rounded-full ${
        isDark ? "bg-green-400" : "bg-green-600"
      }`}></span>
      <span>Locally stored images</span>
    </li>
  </ul>

  <div className={`flex items-center text-sm font-semibold ${
    isDark ? "text-green-400 group-hover:text-green-300" : "text-green-600 group-hover:text-green-700"
  }`}>
    Try Now
    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  </div>
</div>

          </div>

          {/* Stats Section */}
          <div className={`mt-20 grid grid-cols-3 gap-8 max-w-4xl mx-auto text-center`}>
            <div>
              <div className={`text-4xl font-bold mb-2 ${
                isDark ? "text-blue-400" : "text-blue-600"
              }`}>
                10x
              </div>
              <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                Productivity Boost
              </div>
            </div>
            <div>
              <div className={`text-4xl font-bold mb-2 ${
                isDark ? "text-purple-400" : "text-purple-600"
              }`}>
                24/7
              </div>
              <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                AI Assistance
              </div>
            </div>
            <div>
              <div className={`text-4xl font-bold mb-2 ${
                isDark ? "text-pink-400" : "text-pink-600"
              }`}>
                ∞
              </div>
              <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                Possibilities
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={`border-t ${
        isDark ? "border-gray-800 bg-gray-900/50" : "border-gray-200 bg-white/50"
      } backdrop-blur-lg transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"} mb-4 md:mb-0`}>
              © 2025 AI Co-Creation. Build with AI, not just for AI.
            </div>
            <div className="flex items-center space-x-6">
              <a href="#" className={`text-sm transition-colors ${
                isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"
              }`}>
                About
              </a>
              <a href="#" className={`text-sm transition-colors ${
                isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"
              }`}>
                Privacy
              </a>
              <a href="#" className={`text-sm transition-colors ${
                isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"
              }`}>
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}