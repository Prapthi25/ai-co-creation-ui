"use client";
import { Lock, LogIn, Mail, Moon, Sparkles, Sun, User, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { registerUser } from "../lib/api";

const Loader = () => (
  <div className="flex items-center space-x-1">
    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
  </div>
);

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState("light");
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const handleRegister = async () => {
    setLoading(true);
    setMsg("");
    setIsSuccess(false);
    try {
      await registerUser({ username, email, password });
      setMsg("Registered successfully! Redirecting to login...");
      setIsSuccess(true);
      setTimeout(() => router.push("/login"), 1500);
    } catch {
      setMsg("User already exists");
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: any) => {
    if (e.key === 'Enter' && username && email && password) {
      handleRegister();
    }
  };

  if (!mounted) return null;
  const isDark = theme === "dark";

  return (
    <div className={`min-h-screen flex flex-col transition-all duration-500 relative overflow-hidden ${
      isDark 
        ? "bg-gray-950" 
        : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"
    }`}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {isDark ? (
          <>
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          </>
        ) : (
          <>
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          </>
        )}
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b transition-all duration-300 ${
        isDark 
          ? "bg-gray-900/70 border-gray-800/50" 
          : "bg-white/70 border-gray-200/50"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="relative">
                <Sparkles className={`w-8 h-8 transition-all duration-300 group-hover:scale-110 ${
                  isDark ? "text-blue-400" : "text-blue-600"
                }`} />
                <div className={`absolute inset-0 blur-xl opacity-50 group-hover:opacity-75 transition-opacity ${
                  isDark ? "bg-blue-400" : "bg-blue-600"
                }`}></div>
              </div>
              <span className={`text-xl font-bold bg-gradient-to-r bg-clip-text text-transparent ${
                isDark 
                  ? "from-blue-400 to-purple-400" 
                  : "from-blue-600 to-purple-600"
              }`}>
                AI Co-Writer
              </span>
            </div>
            <button
              onClick={toggleTheme}
              className={`p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12 ${
                isDark
                  ? "bg-gradient-to-br from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 text-yellow-400 shadow-lg shadow-yellow-400/20"
                  : "bg-gradient-to-br from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-indigo-600 shadow-lg shadow-indigo-400/20"
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center pt-20 pb-8 px-4 relative z-10">
        <div className="w-full max-w-md animate-fade-in">
          {/* Hero Section */}
          <div className="text-center mb-6 space-y-3">
            <h1 className={`text-4xl font-extrabold bg-gradient-to-r bg-clip-text text-transparent ${
              isDark 
                ? "from-blue-400 via-purple-400 to-pink-400" 
                : "from-blue-600 via-purple-600 to-pink-600"
            }`}>
              Join Us Today
            </h1>
            <p className={`text-base ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              Create your account and start creating amazing content ✨
            </p>
          </div>

          {/* Register Form */}
          <div className={`backdrop-blur-xl rounded-3xl shadow-2xl border overflow-hidden transition-all duration-300 ${
            isDark 
              ? "bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700/50" 
              : "bg-white/80 border-gray-200"
          }`}>
            <div className="p-6 space-y-4">
              {/* Username Input */}
              <div className="space-y-1.5">
                <label className={`text-xs font-semibold flex items-center space-x-2 ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}>
                  <User className="w-3.5 h-3.5" />
                  <span>Username</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Choose a username"
                    className={`w-full p-3 pl-10 rounded-xl border-2 focus:ring-4 outline-none transition-all duration-300 ${
                      isDark
                        ? "bg-gray-900/50 text-white border-gray-700 focus:border-blue-500 focus:ring-blue-500/20 placeholder-gray-500"
                        : "bg-gray-50 text-gray-900 border-gray-200 focus:border-indigo-400 focus:ring-indigo-400/20 placeholder-gray-400"
                    }`}
                  />
                  <User className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                    isDark ? "text-gray-500" : "text-gray-400"
                  }`} />
                </div>
              </div>

              {/* Email Input */}
              <div className="space-y-1.5">
                <label className={`text-xs font-semibold flex items-center space-x-2 ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}>
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Address</span>
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Enter your email"
                    className={`w-full p-3 pl-10 rounded-xl border-2 focus:ring-4 outline-none transition-all duration-300 ${
                      isDark
                        ? "bg-gray-900/50 text-white border-gray-700 focus:border-blue-500 focus:ring-blue-500/20 placeholder-gray-500"
                        : "bg-gray-50 text-gray-900 border-gray-200 focus:border-indigo-400 focus:ring-indigo-400/20 placeholder-gray-400"
                    }`}
                  />
                  <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                    isDark ? "text-gray-500" : "text-gray-400"
                  }`} />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1.5">
                <label className={`text-xs font-semibold flex items-center space-x-2 ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Password</span>
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Create a strong password"
                    className={`w-full p-3 pl-10 rounded-xl border-2 focus:ring-4 outline-none transition-all duration-300 ${
                      isDark
                        ? "bg-gray-900/50 text-white border-gray-700 focus:border-blue-500 focus:ring-blue-500/20 placeholder-gray-500"
                        : "bg-gray-50 text-gray-900 border-gray-200 focus:border-indigo-400 focus:ring-indigo-400/20 placeholder-gray-400"
                    }`}
                  />
                  <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                    isDark ? "text-gray-500" : "text-gray-400"
                  }`} />
                </div>
              </div>

              {/* Message */}
              {msg && (
                <div className={`p-3 rounded-xl border ${
                  isSuccess 
                    ? 'bg-green-50 border-green-200 animate-fade-in' 
                    : isDark 
                    ? 'bg-red-900/20 border-red-700 animate-shake'
                    : 'bg-red-50 border-red-200 animate-shake'
                }`}>
                  <p className={`text-sm font-medium ${
                    isSuccess ? 'text-green-600' : isDark ? 'text-red-400' : 'text-red-600'
                  }`}>
                    {isSuccess ? '✓' : '⚠️'} {msg}
                  </p>
                </div>
              )}

              {/* Register Button */}
              <button
                onClick={handleRegister}
                disabled={loading || !username || !email || !password}
                className={`w-full py-3 rounded-xl font-bold text-base transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                  isDark
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-blue-500/30"
                    : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/30"
                }`}
              >
                {loading ? (
                  <>
                    <Loader />
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    <span>Create Account</span>
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className={`w-full border-t ${isDark ? "border-gray-700" : "border-gray-200"}`}></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className={`px-3 ${
                    isDark ? "bg-gray-800 text-gray-400" : "bg-white text-gray-500"
                  }`}>Already have an account?</span>
                </div>
              </div>

              {/* Login Link */}
              <a
                href="/login"
                className={`w-full py-3 rounded-xl font-semibold text-base transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2 border-2 ${
                  isDark
                    ? "bg-gray-800/50 hover:bg-gray-800 text-gray-300 border-gray-700"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-200 hover:border-gray-300"
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In Instead</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={`border-t backdrop-blur-xl transition-all duration-300 relative z-10 ${
        isDark 
          ? "border-gray-800/50 bg-gray-900/50" 
          : "border-gray-200/50 bg-white/50"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className={`text-xs mb-3 md:mb-0 ${
              isDark ? "text-gray-400" : "text-gray-600"
            }`}>
              © 2025 AI Co-Creation. Build with AI, not just for AI. 🚀
            </div>
            <div className="flex items-center space-x-6">
              {["About", "Privacy", "Terms"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className={`text-xs transition-all duration-300 hover:scale-110 ${
                    isDark
                      ? "text-gray-400 hover:text-white"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}