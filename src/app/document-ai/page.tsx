"use client";
import axios from "axios";
import { useState } from "react";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://127.0.0.1:5000";

export default function DocumentAIPage() {
  const [file, setFile] = useState<File | null>(null);
  const [docType, setDocType] = useState("Purchase Order");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) setFile(e.target.files[0]);
  };

  const upload = async () => {
    if (!file) return alert("Please choose a file first!");
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("document_type", docType);

    try {
      const res = await axios.post(`${API_BASE}/api/document-ai`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(JSON.stringify(res.data, null, 2));
    } catch {
      setResult("⚠️ Error: Could not analyze document.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-green-50">
      <Navbar />
      <div className="pt-28 max-w-3xl mx-auto px-4 pb-16">
        <h1 className="text-4xl font-bold text-center text-yellow-700 mb-4">
          📄 Document AI Analyzer
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Extract structured information from business documents using AI.
        </p>

        <div className="flex flex-col items-center gap-4 mb-6">
          <select
            value={docType}
            onChange={(e) => setDocType(e.target.value)}
            className="p-2 border rounded-md"
          >
            <option>Purchase Order</option>
            <option>Bill of Exchange</option>
            <option>Goods Receipt Note</option>
          </select>

          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={handleFile}
            className="border p-2 rounded-md"
          />

          <button
            onClick={upload}
            disabled={loading}
            className="bg-yellow-600 text-white px-6 py-2 rounded-md hover:bg-yellow-700 transition"
          >
            {loading ? <Loader /> : "Analyze Document →"}
          </button>
        </div>

        {result && (
          <div className="p-5 bg-white rounded-md shadow-md overflow-auto">
            <h2 className="text-lg font-semibold text-yellow-700 mb-2">Result</h2>
            <pre className="whitespace-pre-wrap text-gray-800">{result}</pre>
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
