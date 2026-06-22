"use client";

import React, { useState } from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  User, 
  Coins, 
  Settings, 
  Bell, 
  Lock, 
  History, 
  CheckCircle, 
  ShieldCheck, 
  Flame, 
  Dices,
  Tv
} from "lucide-react";
import { motion } from "framer-motion";

export const ProfilePage: React.FC = () => {
  const { points, completedTasks, vouchers } = useDemo();
  
  // Settings forms mock state
  const [userName, setUserName] = useState("Tau Mbeki");
  const [userEmail, setUserEmail] = useState("tau.mbeki@example.co.za");
  const [userPhone, setUserPhone] = useState("+27 82 901 2840");
  const [userRegion, setUserRegion] = useState("Gauteng, ZA");

  // Notifications state
  const [prefSms, setPrefSms] = useState(true);
  const [prefEmail, setPrefEmail] = useState(true);
  const [prefInstantPayout, setPrefInstantPayout] = useState(true);

  // Group all user ledger actions into a single timeline sorted chronologically
  const timelineLedger = [
    { type: "survey", title: "Retail Habits Questionnaire Survey", value: "+450 pts", date: "2026-06-22 17:45", category: "Survey" },
    { type: "redeem", title: "Hollywoodbets R50 Voucher Purchase", value: "-5,000 pts", date: "2026-06-21 14:32", category: "Store" },
    { type: "install", title: "Easybet App Download Campaign", value: "+750 pts", date: "2026-06-21 11:20", category: "App Install" },
    { type: "wheel", title: "Lucky Spin Wheel Bonus Day 3", value: "+250 pts", date: "2026-06-21 10:15", category: "Game" },
    { type: "checkin", title: "Daily Check-in Day 3 Streak Check", value: "+200 pts", date: "2026-06-21 09:30", category: "Streak" },
    { type: "redeem", title: "Betway R20 Voucher Purchase", value: "-2,000 pts", date: "2026-06-18 09:15", category: "Store" }
  ];

  return (
    <div className="space-y-6 text-left max-w-5xl mx-auto px-1 py-2 font-sans">
      
      {/* 1. Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
          Profile Settings & Logs
        </h2>
        <p className="text-xs text-slate font-medium">
          Modify your security options and audit historical transaction history.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Forms Settings (7 cols) */}
        <div className="md:col-span-7 bg-white p-6 rounded-3xl border border-sand shadow-sm space-y-6 text-left">
          
          {/* Section: User info settings */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate border-b border-sand pb-3 flex items-center space-x-1.5">
              <Settings className="w-4 h-4 text-premium-gold" />
              <span>Identity Profile Settings</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate block">Display Username</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full p-2.5 border border-sand rounded-xl text-xs bg-cream/45 text-navy font-semibold focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate block">Email Destination</label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="w-full p-2.5 border border-sand rounded-xl text-xs bg-cream/45 text-navy font-semibold focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate block">Mobile Verification</label>
                <input
                  type="text"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  className="w-full p-2.5 border border-sand rounded-xl text-xs bg-cream/45 text-navy font-semibold focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate block">Region / Province</label>
                <input
                  type="text"
                  value={userRegion}
                  onChange={(e) => setUserRegion(e.target.value)}
                  className="w-full p-2.5 border border-sand rounded-xl text-xs bg-cream/45 text-navy font-semibold focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section: Alerts settings */}
          <div className="space-y-4 pt-4 border-t border-sand/40">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate flex items-center space-x-1.5">
              <Bell className="w-4 h-4 text-premium-gold" />
              <span>Ecosystem Alerts Preferences</span>
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-1">
                <div>
                  <span className="text-xs font-bold text-navy block">Voucher Code PIN delivery via SMS</span>
                  <span className="text-[10px] text-slate">Deliver digital gaming and OTT codes directly to cell.</span>
                </div>
                <button
                  onClick={() => setPrefSms(!prefSms)}
                  className={`w-10 h-5 rounded-full p-1 transition-colors ${
                    prefSms ? "bg-navy" : "bg-sand"
                  }`}
                >
                  <div className={`bg-white w-3 h-3 rounded-full shadow transform transition-transform duration-200 ${
                    prefSms ? "translate-x-5" : "translate-x-0"
                  }`} />
                </button>
              </div>

              <div className="flex justify-between items-center py-1 border-t border-sand/40 pt-3">
                <div>
                  <span className="text-xs font-bold text-navy block">Weekly analytics reports via Email</span>
                  <span className="text-[10px] text-slate">Stack points performance ledger details in your inbox.</span>
                </div>
                <button
                  onClick={() => setPrefEmail(!prefEmail)}
                  className={`w-10 h-5 rounded-full p-1 transition-colors ${
                    prefEmail ? "bg-navy" : "bg-sand"
                  }`}
                >
                  <div className={`bg-white w-3 h-3 rounded-full shadow transform transition-transform duration-200 ${
                    prefEmail ? "translate-x-5" : "translate-x-0"
                  }`} />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Ledger Timeline (5 cols) */}
        <div className="md:col-span-5 bg-white p-6 rounded-3xl border border-sand shadow-sm text-left">
          <div className="flex items-center space-x-2 border-b border-sand pb-3 mb-6">
            <History className="w-4.5 h-4.5 text-premium-gold" />
            <h3 className="text-sm font-bold text-navy">Chronological Points Ledger</h3>
          </div>

          {/* Timeline Nodes */}
          <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-sand/65">
            {timelineLedger.map((node, i) => {
              const isPositive = node.value.startsWith("+");
              
              return (
                <div key={i} className="flex items-start space-x-4 relative">
                  {/* Timeline dot */}
                  <div className={`w-6.5 h-6.5 rounded-full flex items-center justify-center border z-10 ${
                    isPositive 
                      ? "bg-green-50 text-premium-green border-green-200" 
                      : "bg-red-50 text-red-700 border-red-200"
                  }`}>
                    <Coins className="w-3.5 h-3.5" />
                  </div>

                  <div className="flex-1 min-w-0 text-xs">
                    <div className="flex justify-between font-bold text-navy">
                      <span className="truncate pr-2">{node.title}</span>
                      <span className={`font-mono text-right ${isPositive ? "text-premium-green" : "text-red-500"}`}>
                        {node.value}
                      </span>
                    </div>
                    <div className="flex justify-between text-[9px] text-slate mt-0.5">
                      <span>{node.category} Transaction</span>
                      <span>{node.date}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
