"use client";
import axios from "axios";
import { useState } from "react";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://127.0.0.1:5000";

export default function HumanAIPage() {
  const [text, setText] = useState("");
  const [tone, setTone] = useState("creative");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const res = await axios.post(`${API_BASE}/api/human-ai-coCreate`, { text, tone });
      setResult(res.data.response);
    } catch {
      setResult("⚠️ Error: Could not reach backend or Ollama.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100">
      <Navbar />
      <div className="pt-32 max-w-3xl mx-auto px-4 pb-12">
        <h1 className="text-4xl font-bold text-green-700 text-center mb-4">
          Human + AI: Co-Creation for the Future
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Tagline: <b>Build with AI, not just for AI.</b>
        </p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Describe your idea..."
          className="w-full h-44 p-3 border rounded-md mb-4 focus:ring-2 focus:ring-green-400 outline-none"
        />

        <div className="flex items-center justify-between mb-6">
          <select value={tone} onChange={(e) => setTone(e.target.value)} className="p-2 border rounded-md">
            <option value="creative">Creative ✨</option>
            <option value="professional">Professional 💼</option>
            <option value="emotional">Emotional 💖</option>
            <option value="humorous">Humorous 😂</option>
          </select>

          <button
            onClick={generate}
            disabled={loading}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition"
          >
            {loading ? <Loader /> : "Generate Idea →"}
          </button>
        </div>

        {result && (
          <div className="p-5 bg-white rounded-md shadow-md">
            <h2 className="text-lg font-semibold text-green-700 mb-2">AI Suggestion</h2>
            <p className="whitespace-pre-wrap text-gray-800 leading-relaxed">{result}</p>
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
