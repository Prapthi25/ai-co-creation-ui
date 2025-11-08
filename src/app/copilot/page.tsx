"use client";
import { BookOpen, Code, Moon, Palette, Sparkles, Sun, Wand2, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://127.0.0.1:5000";

const Loader = () => (
  <div className="flex items-center space-x-1">
    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
  </div>
);

type CopilotMode = 'code' | 'creative' | 'tutor';

export default function AICopilotPage() {
  const router = useRouter();
  const [mode, setMode] = useState<CopilotMode>('code');
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState("");
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const username = localStorage.getItem("username");
    const savedTheme = localStorage.getItem("theme") || "dark";
    if (!username) router.push("/login");
    else setUser(username);
    setTheme(savedTheme);
  }, [router]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const generate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult("");

    try {
      const prompts = {
        code: `You are an AI coding assistant that learns coding style and suggests refactors.
Analyze this code and provide:
1. Code style observations
2. Suggested refactors for better performance/readability
3. Best practices recommendations

Code: ${input}`,
        
        creative: `You are a co-creative AI companion for art, stories, and design.
Help expand this creative idea with:
1. Creative enhancements
2. Story/design elements
3. Artistic suggestions

Idea: ${input}`,
        
        tutor: `You are a personalized AI tutor that adapts to the learner's pace.
Provide a clear, adaptive explanation for:
Topic: ${input}

Include:
1. Simple explanation
2. Examples
3. Practice questions
4. Tips for understanding`
      };

      const response = await fetch(`${API_BASE}/api/coWrite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: prompts[mode] })
      });

      const data = await response.json();
      setResult(data.response);
    } catch {
      setResult("⚠️ Error: Could not connect to AI service.");
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;
  const isDark = theme === "dark";

  const modes = [
    {
      id: 'code' as CopilotMode,
      name: 'Code Refactor',
      icon: Code,
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500',
      description: 'AI learns your coding style',
      placeholder: 'Paste your code here...\n\nfunction example() {\n  // Your code\n}'
    },
    {
      id: 'creative' as CopilotMode,
      name: 'Creative Companion',
      icon: Palette,
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500',
      description: 'Co-create art, stories, designs',
      placeholder: 'Describe your creative idea...\n\nExample: "A sci-fi story about..."'
    },
    {
      id: 'tutor' as CopilotMode,
      name: 'AI Tutor',
      icon: BookOpen,
      color: 'green',
      gradient: 'from-green-500 to-emerald-500',
      description: 'Personalized learning companion',
      placeholder: 'What would you like to learn?\n\nExample: "Explain quantum computing..."'
    }
  ];

  const currentMode = modes.find(m => m.id === mode)!;

  return (
    <div className={`min-h-screen flex flex-col transition-all duration-500 relative overflow-hidden ${
      isDark 
        ? "bg-gray-950" 
        : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"
    }`}>
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {isDark ? (
          <>
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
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
            <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => router.push("/")}>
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
                AI Co-creation
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`px-4 py-2 rounded-full transition-all duration-300 ${
                isDark 
                  ? "bg-gray-800/50 text-gray-300" 
                  : "bg-gray-100/50 text-gray-700"
              }`}>
                <span className="text-sm">Welcome, <span className="font-semibold">{user}</span> 👋</span>
              </div>
              <button
                onClick={toggleTheme}
                className={`p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12 ${
                  isDark
                    ? "bg-gradient-to-br from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 text-yellow-400 shadow-lg shadow-yellow-400/20"
                    : "bg-gradient-to-br from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-indigo-600 shadow-lg shadow-indigo-400/20"
                }`}
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-32 pb-24 max-w-6xl mx-auto px-4 w-full relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-12 space-y-4 animate-fade-in">
          <h1 className={`text-5xl md:text-6xl font-extrabold bg-gradient-to-r bg-clip-text text-transparent ${
            isDark 
              ? "from-blue-400 via-purple-400 to-pink-400" 
              : "from-blue-600 via-purple-600 to-pink-600"
          }`}>
            AI Co-Creation
          </h1>
          <p className={`text-lg md:text-xl max-w-2xl mx-auto ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}>
            Build with AI, not just for AI. Choose your companion! ✨
          </p>
        </div>

        {/* Mode Selection */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {modes.map((m) => {
              const Icon = m.icon;
              const isActive = mode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`relative p-6 rounded-2xl transition-all duration-300 transform hover:scale-105 text-left ${
                    isActive
                      ? `bg-gradient-to-br ${m.gradient} text-white shadow-xl`
                      : isDark
                      ? "bg-gray-800/50 hover:bg-gray-800 text-gray-300 border border-gray-700"
                      : "bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 shadow-md"
                  }`}
                >
                  <Icon className={`w-8 h-8 mb-3 ${isActive ? 'text-white' : isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                  <div className={`font-bold text-lg mb-1 ${isActive ? 'text-white' : ''}`}>
                    {m.name}
                  </div>
                  <div className={`text-sm ${isActive ? 'text-white/80' : isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    {m.description}
                  </div>
                  {isActive && (
                    <div className="absolute inset-0 rounded-2xl bg-white/10 animate-pulse"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Input Section */}
        <div className={`relative rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 mb-6 ${
          isDark 
            ? "bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-gray-700/50" 
            : "bg-white/80 backdrop-blur-xl border border-gray-200 shadow-xl"
        }`}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <label className={`text-sm font-semibold flex items-center space-x-2 ${
                isDark ? "text-gray-300" : "text-gray-700"
              }`}>
                <Wand2 className="w-4 h-4" />
                <span>{currentMode.name}</span>
              </label>
              <div className={`text-xs px-3 py-1 rounded-full ${
                isDark ? "bg-gray-700/50 text-gray-400" : "bg-gray-100 text-gray-600"
              }`}>
                {input.length} characters
              </div>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={currentMode.placeholder}
              className={`w-full h-64 p-4 rounded-2xl border-2 focus:ring-4 outline-none transition-all duration-300 resize-none font-mono text-sm ${
                isDark
                  ? "bg-gray-900/50 text-white border-gray-700 focus:border-blue-500 focus:ring-blue-500/20 placeholder-gray-500"
                  : "bg-gray-50 text-gray-900 border-gray-200 focus:border-indigo-400 focus:ring-indigo-400/20 placeholder-gray-400"
              }`}
            />
          </div>

          {/* Generate Button */}
          <div className="px-6 pb-6">
            <button
              onClick={generate}
              disabled={loading || !input.trim()}
              className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r ${currentMode.gradient} text-white shadow-lg`}
            >
              {loading ? (
                <>
                  <Loader />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  <span>Generate with AI</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Result Section */}
        {result && (
          <div className={`rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 animate-fade-in ${
            isDark 
              ? "bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-gray-700/50" 
              : "bg-white/80 backdrop-blur-xl border border-gray-200"
          }`}>
            <div className={`px-6 py-4 border-b ${
              isDark ? "border-gray-700/50 bg-gray-800/30" : "border-gray-200 bg-gray-50/50"
            }`}>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full animate-pulse bg-gradient-to-r ${currentMode.gradient}`}></div>
                <h2 className={`text-lg font-bold bg-gradient-to-r bg-clip-text text-transparent ${
                  isDark 
                    ? "from-blue-400 to-purple-400" 
                    : "from-indigo-600 to-purple-600"
                }`}>
                  ✨ AI Response
                </h2>
              </div>
            </div>
            <div className="p-6">
              <pre className={`whitespace-pre-wrap leading-relaxed text-base font-sans ${
                isDark ? "text-gray-200" : "text-gray-700"
              }`}>
                {result}
              </pre>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className={`border-t backdrop-blur-xl transition-all duration-300 relative z-10 ${
        isDark 
          ? "border-gray-800/50 bg-gray-900/50" 
          : "border-gray-200/50 bg-white/50"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className={`text-sm mb-4 md:mb-0 ${
              isDark ? "text-gray-400" : "text-gray-600"
            }`}>
              © 2025 AI Co-Creation. Build with AI, not just for AI. 🚀
            </div>
            <div className="flex items-center space-x-6">
              {["About", "Privacy", "Terms"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className={`text-sm transition-all duration-300 hover:scale-110 ${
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
      `}</style>
    </div>
  );
}