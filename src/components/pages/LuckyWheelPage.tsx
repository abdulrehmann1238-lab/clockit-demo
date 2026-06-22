"use client";

import React, { useState, useRef } from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  Dices, 
  Coins, 
  Sparkles, 
  History, 
  CheckCircle,
  HelpCircle,
  Play
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface SpinResult {
  date: string;
  reward: string;
  points: number;
}

export const LuckyWheelPage: React.FC = () => {
  const { setPoints, setDailyEarnings } = useDemo();
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotationDegrees, setRotationDegrees] = useState(0);
  const [spinHistory, setSpinHistory] = useState<SpinResult[]>([
    { date: "2026-06-22 12:40", reward: "150 Points", points: 150 },
    { date: "2026-06-21 16:15", reward: "250 Points", points: 250 },
  ]);
  const [prizeModal, setPrizeModal] = useState<number | null>(null);

  // Wheel configuration
  const sectors = [
    { label: "100 pts", points: 100, color: "#1A253C" }, // Navy
    { label: "500 pts", points: 500, color: "#BFA26F" }, // Gold
    { label: "50 pts", points: 50, color: "#4A5568" },   // Slate
    { label: "1,000 pts", points: 1000, color: "#1E5E48" }, // Green
    { label: "250 pts", points: 250, color: "#1A253C" }, // Navy
    { label: "0 pts", points: 0, color: "#F5F3EF" },     // Sand (Light)
    { label: "150 pts", points: 150, color: "#BFA26F" }, // Gold
    { label: "300 pts", points: 300, color: "#4A5568" }, // Slate
  ];

  const sectorAngle = 360 / sectors.length;

  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setPrizeModal(null);

    // Generate random sector
    const randomSectorIndex = Math.floor(Math.random() * sectors.length);
    const targetPrize = sectors[randomSectorIndex];
    
    // Calculate rotation to make target prize land on top (indicator is at 0 degrees / top)
    // Sector indices go clockwise: index 0 is from 0 to 45 deg, index 1 is 45 to 90 deg, etc.
    // To land index X on top (which points to 270 deg offset in coordinates, or simpler: rotation is cumulative)
    const baseRotations = 360 * 6; // 6 full spins
    const targetAngle = 360 - (randomSectorIndex * sectorAngle) - (sectorAngle / 2);
    const totalRotation = baseRotations + targetAngle;

    setRotationDegrees(totalRotation);

    setTimeout(() => {
      // Completed spin
      setIsSpinning(false);
      setPrizeModal(targetPrize.points);

      // Log to history
      const newSpin: SpinResult = {
        date: new Date().toISOString().replace("T", " ").slice(0, 16),
        reward: targetPrize.points > 0 ? `${targetPrize.points.toLocaleString()} Points` : "Hard Luck",
        points: targetPrize.points
      };
      setSpinHistory((prev) => [newSpin, ...prev]);

      // Credit wallet
      if (targetPrize.points > 0) {
        setPoints((prev) => prev + targetPrize.points);
        setDailyEarnings((prev) => prev + targetPrize.points);

        // Confetti burst
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#BFA26F", "#1A253C", "#2D7D5E"]
        });
      }

      // Reset base rotation to keep angles within 0-360 range for subsequent spins
      setRotationDegrees(targetAngle);
    }, 4000); // Decel takes 4 seconds
  };

  return (
    <div className="space-y-6 text-left max-w-5xl mx-auto px-1 py-2 font-sans">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
            Daily Lucky Wheel
          </h2>
          <p className="text-xs text-slate font-medium">
            Test your luck on the premium wheel. Standard members receive 1 free spin every 24 hours.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-premium-gold/15 border border-premium-gold/30 px-3.5 py-1.5 rounded-full text-premium-gold-dark text-xs font-black">
          <Dices className="w-4 h-4 text-premium-gold animate-bounce" />
          <span>Daily Spin Ready</span>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Wheel Container (7 cols) */}
        <div className="md:col-span-8 bg-white p-8 rounded-3xl border border-sand shadow-sm flex flex-col items-center justify-center">
          
          {/* Wheel Frame */}
          <div className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center">
            
            {/* Top Indicator Triangle Arrow */}
            <div className="absolute top-0 z-20 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[25px] border-t-red-600 drop-shadow-md transform -translate-y-2" />

            {/* Inner spin axis center dot */}
            <div className="absolute z-10 w-12 h-12 rounded-full bg-cream border-2 border-premium-gold shadow-md flex items-center justify-center font-bold text-[10px] text-navy">
              CLOCK
            </div>

            {/* SVG Wheel Spinner */}
            <div 
              className="w-full h-full rounded-full border-[8px] border-navy shadow-xl overflow-hidden transition-transform"
              style={{
                transform: `rotate(${rotationDegrees}deg)`,
                transition: isSpinning ? "transform 4s cubic-bezier(0.16, 1, 0.3, 1)" : "none"
              }}
            >
              <svg className="w-full h-full" viewBox="0 0 200 200">
                {sectors.map((sec, idx) => {
                  const angleStart = idx * sectorAngle;
                  const angleEnd = angleStart + sectorAngle;
                  
                  // Convert angles to polar coordinates for path arcs
                  const radStart = ((angleStart - 90) * Math.PI) / 180;
                  const radEnd = ((angleEnd - 90) * Math.PI) / 180;
                  
                  const x1 = 100 + 100 * Math.cos(radStart);
                  const y1 = 100 + 100 * Math.sin(radStart);
                  const x2 = 100 + 100 * Math.cos(radEnd);
                  const y2 = 100 + 100 * Math.sin(radEnd);

                  // Center coordinates
                  const textAngle = angleStart + sectorAngle / 2;
                  const radText = ((textAngle - 90) * Math.PI) / 180;
                  const tx = 100 + 65 * Math.cos(radText);
                  const ty = 100 + 65 * Math.sin(radText);

                  return (
                    <g key={idx}>
                      {/* Sector wedge */}
                      <path
                        d={`M 100,100 L ${x1},${y1} A 100,100 0 0,1 ${x2},${y2} Z`}
                        fill={sec.color}
                        stroke="#FCFBF9"
                        strokeWidth="1.5"
                      />
                      {/* Label Text */}
                      <text
                        x={tx}
                        y={ty}
                        transform={`rotate(${textAngle}, ${tx}, ${ty})`}
                        fill={sec.color === "#F5F3EF" ? "#1A253C" : "#FFFFFF"}
                        fontSize="7"
                        fontWeight="bold"
                        textAnchor="middle"
                        alignmentBaseline="middle"
                      >
                        {sec.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

          </div>

          {/* Spin Control Button */}
          <button
            onClick={handleSpin}
            disabled={isSpinning}
            className="mt-8 px-10 py-4 bg-navy hover:bg-navy/95 disabled:bg-slate/30 text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all active:scale-95 border border-premium-gold/30 flex items-center space-x-2 shadow-lg cursor-pointer"
          >
            <Play className="w-4 h-4 text-premium-gold fill-current" />
            <span>{isSpinning ? "Spinning Wheel..." : "Spin the Wheel"}</span>
          </button>
        </div>

        {/* Right Side: History and Details (4 cols) */}
        <div className="md:col-span-4 space-y-6">
          
          {/* Wheel Tiers description */}
          <div className="bg-white p-6 rounded-2xl border border-sand shadow-sm text-left">
            <h3 className="text-sm font-bold text-navy mb-4">Reward Breakdown</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center py-1.5 border-b border-sand/40">
                <span className="text-slate">Mega Reward</span>
                <span className="font-bold text-premium-green font-mono">1,000 pts (12.5% odds)</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-sand/40">
                <span className="text-slate">High Reward</span>
                <span className="font-bold text-premium-gold-dark font-mono">500 pts (12.5% odds)</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-sand/40">
                <span className="text-slate">Standard Win</span>
                <span className="font-bold text-navy font-mono">100 - 300 pts (62.5% odds)</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-slate">Hard Luck</span>
                <span className="font-bold text-slate font-mono">0 pts (12.5% odds)</span>
              </div>
            </div>
          </div>

          {/* History ledger */}
          <div className="bg-white p-6 rounded-2xl border border-sand shadow-sm text-left">
            <div className="flex items-center space-x-2 mb-4">
              <History className="w-4.5 h-4.5 text-premium-gold" />
              <h3 className="text-sm font-bold text-navy">Spin History Ledger</h3>
            </div>
            
            <div className="space-y-3">
              {spinHistory.map((h, i) => (
                <div key={i} className="flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-navy block">{h.reward}</span>
                    <span className="text-[10px] text-slate">{h.date}</span>
                  </div>
                  <span className={`text-[10px] font-bold ${
                    h.points > 0 ? "text-premium-green" : "text-red-500"
                  }`}>
                    {h.points > 0 ? `+${h.points} pts` : "Try Again"}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Prize payout Modal popup */}
      <AnimatePresence>
        {prizeModal !== null && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm bg-white border border-premium-gold/20 rounded-2xl shadow-2xl p-6 text-center space-y-6"
            >
              <div className="w-12 h-12 bg-premium-gold/10 border border-premium-gold/30 text-premium-gold rounded-full flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              
              <div>
                <h4 className="font-black text-navy text-lg">
                  {prizeModal > 0 ? "Congratulations!" : "Hard Luck!"}
                </h4>
                <p className="text-xs text-slate mt-1">
                  {prizeModal > 0 
                    ? `You spun the wheel and secured a reward payout of:`
                    : "You hit the 0 segment. Don't worry, free spins recur daily!"}
                </p>
                {prizeModal > 0 && (
                  <div className="mt-4 inline-flex items-center space-x-1.5 px-4 py-2 bg-cream border border-premium-gold/25 rounded-full text-premium-gold-dark text-xs font-black">
                    <Coins className="w-4 h-4 text-premium-gold" />
                    <span>+{prizeModal.toLocaleString()} Points</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => setPrizeModal(null)}
                className="w-full py-3 bg-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-navy/90 border border-premium-gold/30 transition-colors cursor-pointer"
              >
                Continue Earning
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
