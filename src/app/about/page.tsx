"use client";
import { Shield, Sparkles, Users, Zap } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useTheme } from "../context/ThemeContext";

export default function About() {
  const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "dark"
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
          : "bg-gradient-to-br from-emerald-50 via-white to-teal-50"
      }`}
    >
      <Navbar />

      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1
              className={`text-5xl font-bold mb-6 ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              About{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                Human+AI
              </span>
            </h1>
            <p
              className={`text-xl ${
                theme === "dark" ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Empowering creativity through seamless human-AI collaboration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <InfoCard
              theme={theme}
              icon={<Sparkles className="w-8 h-8 text-emerald-500" />}
              title="Our Mission"
              description="To bridge the gap between human creativity and AI capabilities, creating tools that enhance productivity without replacing the human touch."
            />
            <InfoCard
              theme={theme}
              icon={<Users className="w-8 h-8 text-teal-500" />}
              title="Collaborative Approach"
              description="We believe in augmenting human abilities, not replacing them. Our tools are designed to work alongside you, learning and adapting to your needs."
            />
            <InfoCard
              theme={theme}
              icon={<Zap className="w-8 h-8 text-purple-500" />}
              title="Cutting-Edge Technology"
              description="Leveraging the latest advances in AI and machine learning to provide intelligent assistance that truly understands context and intent."
            />
            <InfoCard
              theme={theme}
              icon={<Shield className="w-8 h-8 text-blue-500" />}
              title="Privacy First"
              description="Your data and creations are yours alone. We prioritize security and privacy in everything we build."
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function InfoCard({
  theme,
  icon,
  title,
  description,
}: {
  theme: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div
      className={`p-6 rounded-2xl transition-all hover:scale-105 ${
        theme === "dark"
          ? "bg-gray-800/50 border border-gray-700"
          : "bg-white/50 border border-gray-200 shadow-sm"
      }`}
    >
      <div className="mb-4">{icon}</div>
      <h3
        className={`text-xl font-semibold mb-3 ${
          theme === "dark" ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h3>
      <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
        {description}
      </p>
    </div>
  );
}