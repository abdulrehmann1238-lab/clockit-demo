"use client";

import React, { useState } from "react";
import { useDemo, Task } from "@/context/DemoContext";
import { 
  Flame, 
  Coins, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Loader2, 
  AlertCircle,
  HelpCircle,
  TrendingUp,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export const OfferwallsPage: React.FC = () => {
  const { completeTask } = useDemo();
  const [activeWall, setActiveWall] = useState<string | null>(null);
  const [surveyStep, setSurveyStep] = useState<"idle" | "searching" | "screener" | "completing" | "success">("idle");
  const [selectedAge, setSelectedAge] = useState<string>("");
  const [selectedGender, setSelectedGender] = useState<string>("");
  const [simPoints, setSimPoints] = useState(0);

  const offerwallsList = [
    {
      id: "cpx",
      name: "CPX Research",
      tag: "Best for Surveys",
      desc: "Industry-leading global survey inventory with high screen-out compensation rewards.",
      multiplier: "1.2x Boost",
      payoutSpeed: "Instant",
      rating: 4.9,
      completions: 96,
    },
    {
      id: "cint",
      name: "CINT Research Panel",
      tag: "High Yields",
      desc: "Premium, verified consumer insights offering higher points per minute metrics.",
      multiplier: "1.5x Boost",
      payoutSpeed: "Instant",
      rating: 4.8,
      completions: 92,
    },
    {
      id: "lootably",
      name: "Lootably Offerwall",
      tag: "Multi-Task",
      desc: "Download mobile apps, register on partner sites, and play games to capture massive yields.",
      multiplier: "1.0x Base",
      payoutSpeed: "10 min",
      rating: 4.7,
      completions: 89,
    },
    {
      id: "ayet",
      name: "Ayet Studios",
      tag: "Video & Apps",
      desc: "High-paying reward actions and daily engagement tasks for mobile-first audiences.",
      multiplier: "1.3x Boost",
      payoutSpeed: "Instant",
      rating: 4.6,
      completions: 85,
    },
    {
      id: "toro",
      name: "OfferToro Router",
      tag: "App Rewards",
      desc: "Engaging app downloads, surveys, and multi-tier milestone quests.",
      multiplier: "1.0x Base",
      payoutSpeed: "15 min",
      rating: 4.5,
      completions: 82,
    }
  ];

  const handleLaunchWall = (wallName: string) => {
    setActiveWall(wallName);
    setSurveyStep("searching");
    
    // Simulate searching for 2 seconds
    setTimeout(() => {
      setSurveyStep("screener");
    }, 1800);
  };

  const handleScreenerSubmit = () => {
    if (!selectedAge || !selectedGender) return;
    
    setSurveyStep("completing");
    const pointsValue = Math.floor(1000 + Math.random() * 2500); // Random points R10 to R25
    setSimPoints(pointsValue);

    // Simulate completion load
    setTimeout(() => {
      setSurveyStep("success");
      
      // Inject to points
      completeTask({
        id: `t-survey-wall-${Date.now()}`,
        title: `Completed ${activeWall} Demographics Survey`,
        category: "Survey",
        points: pointsValue,
        provider: activeWall || "Offerwall",
        status: "completed"
      });

      // Blast confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#BFA26F", "#1A253C", "#2D7D5E"]
      });
    }, 2500);
  };

  const resetSimulator = () => {
    setActiveWall(null);
    setSurveyStep("idle");
    setSelectedAge("");
    setSelectedGender("");
    setSimPoints(0);
  };

  return (
    <div className="space-y-6 text-left max-w-6xl mx-auto px-1 py-2">
      
      {/* 1. Header banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
            Offerwall Portals
          </h2>
          <p className="text-xs text-slate font-medium">
            Connect to external advertising routers to access high-volume reward campaigns.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-premium-gold/10 border border-premium-gold/25 px-3 py-1.5 rounded-full text-premium-gold-dark text-xs font-bold">
          <TrendingUp className="w-4 h-4 text-premium-gold" />
          <span>Multiplier Multi-Feed Active</span>
        </div>
      </div>

      {/* 2. Grid of Offerwalls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {offerwallsList.map((wall) => (
          <div 
            key={wall.id}
            className="premium-card p-6 rounded-2xl bg-white border border-sand shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-extrabold text-navy tracking-widest bg-sand border border-premium-gold/20 px-2 py-0.5 rounded uppercase">
                  {wall.tag}
                </span>
                <span className="text-xs font-bold text-premium-green bg-premium-green/10 px-2.5 py-0.5 rounded-full">
                  {wall.multiplier}
                </span>
              </div>

              <h3 className="text-base font-extrabold text-navy mb-2">{wall.name}</h3>
              <p className="text-xs text-slate leading-relaxed mb-6">{wall.desc}</p>

              <div className="grid grid-cols-3 gap-2 py-2 px-3 border border-sand rounded-xl text-center text-[10px] font-semibold text-slate mb-6">
                <div>
                  <span className="block text-[8px] uppercase tracking-wider text-slate/75 mb-0.5">Rating</span>
                  <span className="text-navy font-bold">★ {wall.rating}</span>
                </div>
                <div>
                  <span className="block text-[8px] uppercase tracking-wider text-slate/75 mb-0.5">Comp Rate</span>
                  <span className="text-navy font-bold">{wall.completions}%</span>
                </div>
                <div>
                  <span className="block text-[8px] uppercase tracking-wider text-slate/75 mb-0.5">Speed</span>
                  <span className="text-navy font-bold">{wall.payoutSpeed}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleLaunchWall(wall.name)}
              className="w-full py-3 bg-navy hover:bg-navy/95 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors active:scale-98 shadow-sm flex items-center justify-center space-x-2 cursor-pointer border border-premium-gold/30"
            >
              <span>Launch Router</span>
              <ArrowRight className="w-3.5 h-3.5 text-premium-gold" />
            </button>
          </div>
        ))}
      </div>

      {/* 3. Interactive Survey Router Modal */}
      <AnimatePresence>
        {activeWall && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg bg-white border border-premium-gold/20 rounded-3xl shadow-2xl p-6 overflow-hidden relative"
            >
              
              {/* Searching State */}
              {surveyStep === "searching" && (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <Loader2 className="w-10 h-10 text-premium-gold animate-spin mb-4" />
                  <h4 className="font-extrabold text-navy text-sm uppercase tracking-wider">Connecting to {activeWall} API...</h4>
                  <p className="text-xs text-slate mt-1.5 max-w-xs">Initializing secure sandbox channel. Scanning profile demographics for matches.</p>
                </div>
              )}

              {/* Demographics Screener Question state */}
              {surveyStep === "screener" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b border-sand">
                    <div className="flex items-center space-x-2">
                      <HelpCircle className="w-5 h-5 text-premium-gold" />
                      <span className="font-bold text-xs uppercase text-navy">Demographic Screener Questionnaire</span>
                    </div>
                    <button onClick={resetSimulator} className="p-1 rounded hover:bg-cream text-slate">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <p className="text-xs text-slate">
                      Research partners require demographic profiles to allocate survey inventory. Please complete this basic qualification check:
                    </p>

                    {/* Age Selection */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-navy block">1. Select your age category</label>
                      <div className="grid grid-cols-2 gap-2">
                        {["18 - 24 years", "25 - 34 years", "35 - 44 years", "45+ years"].map((age) => (
                          <button
                            key={age}
                            onClick={() => setSelectedAge(age)}
                            className={`py-2 px-3 border rounded-xl text-xs font-medium text-left transition-all ${
                              selectedAge === age 
                                ? "bg-navy/5 border-navy text-navy font-bold" 
                                : "bg-white border-sand text-slate hover:bg-cream"
                            }`}
                          >
                            {age}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Gender Selection */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-navy block">2. Select your gender profile</label>
                      <div className="grid grid-cols-3 gap-2">
                        {["Male", "Female", "Prefer not to disclose"].map((gender) => (
                          <button
                            key={gender}
                            onClick={() => setSelectedGender(gender)}
                            className={`py-2 px-3 border rounded-xl text-xs font-medium text-center transition-all ${
                              selectedGender === gender 
                                ? "bg-navy/5 border-navy text-navy font-bold" 
                                : "bg-white border-sand text-slate hover:bg-cream"
                            }`}
                          >
                            {gender}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-4 border-t border-sand">
                    <button
                      onClick={resetSimulator}
                      className="flex-1 py-3 border border-sand rounded-xl text-xs font-bold uppercase tracking-wider text-navy hover:bg-cream transition-colors cursor-pointer"
                    >
                      Close Router
                    </button>
                    <button
                      onClick={handleScreenerSubmit}
                      disabled={!selectedAge || !selectedGender}
                      className="flex-1 py-3 bg-navy disabled:bg-slate/30 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-navy/95 transition-colors cursor-pointer border border-premium-gold/30 flex items-center justify-center space-x-2"
                    >
                      <span>Find Surveys</span>
                      <ArrowRight className="w-3.5 h-3.5 text-premium-gold" />
                    </button>
                  </div>
                </div>
              )}

              {/* Complete simulation loader */}
              {surveyStep === "completing" && (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <Loader2 className="w-16 h-16 text-premium-green animate-spin absolute" />
                    <Coins className="w-6 h-6 text-premium-gold animate-bounce" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-navy text-sm uppercase tracking-wider">Matching Survey Found!</h4>
                    <p className="text-xs text-slate mt-1.5 max-w-xs">Simulating survey completion. Exchanging secure postback response handshake...</p>
                  </div>
                </div>
              )}

              {/* Success layout */}
              {surveyStep === "success" && (
                <div className="py-8 flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-12 h-12 bg-premium-green/10 border border-premium-green/30 text-premium-green rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-black text-navy text-lg">Points Credited Successfully!</h4>
                    <p className="text-xs text-slate mt-1">
                      Your demographical screener yielded a payout.
                    </p>
                    <div className="mt-4 inline-flex items-center space-x-1.5 px-4 py-2 bg-cream border border-premium-gold/25 rounded-full text-premium-gold-dark text-xs font-black">
                      <Coins className="w-4 h-4 text-premium-gold" />
                      <span>+{simPoints.toLocaleString()} Points</span>
                    </div>
                  </div>
                  <button
                    onClick={resetSimulator}
                    className="w-full py-3 bg-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-navy/90 border border-premium-gold/30 transition-colors cursor-pointer"
                  >
                    Return to Marketplace
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
