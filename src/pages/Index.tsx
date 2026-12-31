import React, { useState, useEffect } from "react";
import { Terminal } from "@/components/Terminal";
import { PortfolioPopup } from "@/components/PortfolioPopup";
import { ExperiencePopup } from "@/components/ExperiencePopup";
import { GlitchText } from "@/components/GlitchText";
import { TypeWriter } from "@/components/TypeWriter";
import CalBookingButtons from "@/components/CalBookingButtons";

const Index = () => {
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [showExperience, setShowExperience] = useState(false);
  const [terminalReady, setTerminalReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTerminalReady(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="min-h-screen bg-black text-green-400 font-mono overflow-hidden relative"
      style={{
        minHeight: "100dvh",
        backgroundColor: "#000000",
      }}
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 to-blue-900/20" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(34, 197, 94, 0.3) 1px, transparent 0)`,
            backgroundSize: "20px 20px",
            animation: "pulse 4s ease-in-out infinite alternate",
          }}
        />
      </div>

      <CalBookingButtons />

      {/* Live journal shortcut */}
      <div className="relative z-20 flex justify-end gap-3 px-6 pt-3">
        <a
          href="/visuals"
          className="inline-flex items-center gap-3 rounded-full border border-green-500/50 bg-black/90 px-5 py-3 text-xs font-bold tracking-widest text-green-300 shadow-lg shadow-green-950/40 transition hover:border-green-300 hover:bg-green-950/40"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
          </span>
          LIVE VISUALS
          <span className="text-green-600">↗</span>
        </a>
        <a
          href="/blog"
          className="inline-flex items-center gap-3 rounded-full border border-green-500/50 bg-black/90 px-5 py-3 text-xs font-bold tracking-widest text-green-300 shadow-lg shadow-green-950/40 transition hover:border-green-300 hover:bg-green-950/40"
        >
          JOURNAL
          <span className="text-green-600">↗</span>
        </a>
      </div>

      {/* Main content */}
      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="mb-8">
          <GlitchText
            text="ALYSSA GABLE"
            className="text-4xl md:text-6xl font-bold mb-2"
          />
          <TypeWriter
            text="Creative Technologist | Automation & Web Dev Tech Consultant "
            className="text-lg md:text-xl text-green-300"
            delay={2000}
          />
        </div>

        {/* Terminal component */}
        <div className="max-w-4xl mx-auto">
          <Terminal
            onPortfolioCommand={() => setShowPortfolio(true)}
            onExperienceCommand={() => setShowExperience(true)}
            ready={terminalReady}
          />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-green-400 rounded-full opacity-60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Portfolio popup */}
      <PortfolioPopup
        isOpen={showPortfolio}
        onClose={() => setShowPortfolio(false)}
      />

      {/* Experience popup */}
      <ExperiencePopup
        isOpen={showExperience}
        onClose={() => setShowExperience(false)}
      />
    </div>
  );
};

export default Index;
