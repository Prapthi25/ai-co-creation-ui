"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white/70 backdrop-blur-lg shadow-sm fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl font-bold text-green-700">🤝 Human + AI</Link>
        <div className="flex gap-6 text-gray-700">
          <Link href="/co-writer" className="hover:text-green-700">Co-Writer</Link>
          <Link href="/document-ai" className="hover:text-green-700">Document AI</Link>
          <Link href="/about" className="hover:text-green-700">About</Link>
          <Link href="/contact" className="hover:text-green-700">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
