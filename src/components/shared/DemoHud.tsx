"use client";

import React, { useState } from "react";
import { useDemo } from "@/context/DemoContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sliders, 
  Coins, 
  ShieldAlert, 
  Compass, 
  LayoutDashboard, 
  CheckSquare, 
  Tv, 
  Users2, 
  ShoppingBag, 
  HelpCircle, 
  AlertOctagon, 
  Trophy, 
  Award, 
  User, 
  Lock,
  ArrowRight,
  Flame,
  Dices,
  Eye
} from "lucide-react";
import confetti from "canvas-confetti";

export const DemoHud: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { 
    activeTab, 
    setActiveTab, 
    setPoints, 
    setDailyEarnings, 
    vpnActive, 
    setVpnActive, 
    emulatorDetected, 
    setEmulatorDetected,
    points
  } = useDemo();

  const handleAddPoints = () => {
    setPoints((p) => p + 2500); // Add R25.00
    setDailyEarnings((d) => d + 2500);
    
    // Confetti burst
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.9 },
      colors: ["#BFA26F", "#1A253C", "#1E5E48"]
    });
  };

  const tabsList = [
    { id: "landing", label: "1. Landing Page", icon: Compass },
    { id: "dashboard", label: "2. Dashboard", icon: LayoutDashboard },
    { id: "tasks", label: "3. Tasks Center", icon: CheckSquare },
    { id: "offerwalls", label: "4. Offerwalls", icon: Eye },
    { id: "check-in", label: "5. Streak Tracker", icon: Flame },
    { id: "lucky-wheel", label: "6. Spin Wheel", icon: Dices },
    { id: "videos", label: "7. Video Center", icon: Tv },
    { id: "referrals", label: "8. Referrals", icon: Users2 },
    { id: "shop", label: "9. Voucher Store", icon: ShoppingBag },
    { id: "checkout", label: "10. Checkout Engine", icon: ArrowRight },
    { id: "security", label: "11. Security Center", icon: ShieldAlert },
    { id: "leaderboards", label: "12. Leaderboards", icon: Trophy },
    { id: "achievements", label: "13. Achievements", icon: Award },
    { id: "profile", label: "14. User Profile", icon: User },
    { id: "admin", label: "15. Enterprise Admin", icon: Lock },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[999] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-80 max-h-[500px] overflow-hidden flex flex-col bg-white border border-premium-gold/30 rounded-2xl shadow-2xl backdrop-blur-md bg-opacity-95"
          >
            {/* Header */}
            <div className="p-4 border-b border-sand bg-cream flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-premium-gold" />
                <span className="font-bold text-xs tracking-wider uppercase text-navy">Demo Control Deck</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate hover:text-navy text-xs font-semibold px-2 py-0.5 rounded hover:bg-sand"
              >
                Close
              </button>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2 p-3 border-b border-sand bg-sand/30">
              <button
                onClick={handleAddPoints}
                className="flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg text-xs font-semibold bg-navy text-white hover:bg-navy/90 active:scale-95 transition-all shadow-sm"
              >
                <Coins className="w-3.5 h-3.5 text-premium-gold" />
                <span>+2,500 Pts (R25)</span>
              </button>
              <button
                onClick={() => setVpnActive(!vpnActive)}
                className={`flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg text-xs font-semibold active:scale-95 transition-all border shadow-sm ${
                  vpnActive 
                    ? "bg-red-50 border-red-200 text-red-700" 
                    : "bg-white border-sand text-navy hover:bg-cream"
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
                <span>{vpnActive ? "VPN: ON" : "VPN: OFF"}</span>
              </button>
            </div>

            {/* Pages Navigation List */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1 max-h-[300px]">
              <div className="text-[10px] uppercase font-bold tracking-widest text-slate px-2 py-1">
                Jump to Screens ({tabsList.length})
              </div>
              {tabsList.map((tab) => {
                const IconComponent = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-left rounded-lg text-xs font-medium transition-all ${
                      isActive 
                        ? "bg-premium-gold/15 text-premium-gold-dark font-semibold border-l-2 border-premium-gold" 
                        : "text-navy hover:bg-cream hover:text-premium-gold-dark"
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <IconComponent className={`w-4 h-4 ${isActive ? "text-premium-gold-dark" : "text-slate"}`} />
                      <span>{tab.label}</span>
                    </div>
                    {isActive && (
                      <span className="text-[9px] uppercase tracking-wider bg-premium-gold/25 px-1.5 py-0.5 rounded text-premium-gold-dark">
                        Active
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Footer status info */}
            <div className="p-3 bg-cream border-t border-sand text-[10px] text-slate flex justify-between">
              <span>Points Balance: <b className="text-navy">{points.toLocaleString()} pts</b></span>
              <span>Rate: 100 Pts = R1.00</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center space-x-2 px-4 py-3 rounded-full bg-navy text-white shadow-xl hover:shadow-2xl border border-premium-gold/30 cursor-pointer"
      >
        <Sliders className="w-4 h-4 text-premium-gold animate-pulse" />
        <span className="text-xs font-bold uppercase tracking-wider select-none">Demo Deck</span>
      </motion.button>
    </div>
  );
};
