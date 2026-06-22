"use client";

import React, { useState } from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  Flame, 
  Coins, 
  Sparkles, 
  CheckCircle2, 
  CalendarDays, 
  Award,
  ChevronRight,
  TrendingUp
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export const StreakPage: React.FC = () => {
  const { 
    streak, 
    setStreak, 
    streak30, 
    setStreak30, 
    hasCheckedInToday, 
    setHasCheckedInToday, 
    setPoints, 
    setDailyEarnings 
  } = useDemo();

  const [isAnimating, setIsAnimating] = useState(false);

  const daysOfWeek = [
    { day: 1, label: "Mon", reward: 100, claimed: streak >= 1 },
    { day: 2, label: "Tue", reward: 150, claimed: streak >= 2 },
    { day: 3, label: "Wed", reward: 200, claimed: streak >= 3 },
    { day: 4, label: "Thu", reward: 250, claimed: streak >= 4 },
    { day: 5, label: "Fri", reward: 300, claimed: streak >= 5 },
    { day: 6, label: "Sat", reward: 400, claimed: streak >= 6 },
    { day: 7, label: "Sun", reward: 1000, claimed: streak >= 7, isMega: true }
  ];

  const handleCheckIn = () => {
    if (hasCheckedInToday) return;

    setIsAnimating(true);
    
    // Find reward for current day (based on next day in streak)
    const nextDayIndex = (streak % 7);
    const dayReward = daysOfWeek[nextDayIndex]?.reward || 150;

    setTimeout(() => {
      setPoints((prev) => prev + dayReward);
      setDailyEarnings((prev) => prev + dayReward);
      setStreak((prev) => prev + 1);
      setStreak30((prev) => prev + 1);
      setHasCheckedInToday(true);
      setIsAnimating(false);

      // Trigger Confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#BFA26F", "#1A253C", "#2D7D5E"]
      });
    }, 1200);
  };

  return (
    <div className="space-y-6 text-left max-w-4xl mx-auto px-1 py-2 font-sans">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
            Daily Reward Protocol
          </h2>
          <p className="text-xs text-slate font-medium">
            Lock in consistency to stack points multipliers. Check in daily to maintain streaks.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-premium-gold/15 border border-premium-gold/30 px-3.5 py-1.5 rounded-full text-premium-gold-dark text-xs font-black">
          <Flame className="w-4 h-4 text-premium-gold animate-bounce" />
          <span>Active Streak: {streak} Days</span>
        </div>
      </div>

      {/* 2. Primary 7-Day Timeline */}
      <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm">
        <h3 className="text-sm font-bold text-navy mb-6">7-Day Streak Calendar</h3>

        <div className="grid grid-cols-2 sm:grid-cols-7 gap-3 mb-8">
          {daysOfWeek.map((d) => {
            const isToday = streak + 1 === d.day && !hasCheckedInToday;
            const isCompleted = d.claimed;
            return (
              <div 
                key={d.day}
                className={`p-4 rounded-2xl border text-center flex flex-col justify-between items-center transition-all ${
                  isToday 
                    ? "bg-premium-gold/10 border-premium-gold shadow-sm scale-105" 
                    : isCompleted
                      ? "bg-premium-green/5 border-premium-green/20"
                      : "bg-cream/45 border-transparent"
                }`}
              >
                <span className={`text-[10px] font-bold uppercase tracking-wider ${
                  isToday ? "text-premium-gold-dark" : "text-slate"
                }`}>
                  {d.label}
                </span>

                <div className={`my-4 flex items-center justify-center w-10 h-10 rounded-full border ${
                  isCompleted 
                    ? "bg-premium-green text-white border-premium-green"
                    : isToday
                      ? "bg-white border-premium-gold text-premium-gold"
                      : "bg-white border-sand text-slate"
                }`}>
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <Coins className="w-5 h-5" />
                  )}
                </div>

                <div className="text-center">
                  <span className="text-[10px] font-bold text-navy block">+{d.reward} pts</span>
                  {d.isMega && (
                    <span className="text-[8px] bg-premium-gold/20 text-premium-gold-dark px-1.5 py-0.2 rounded font-extrabold uppercase mt-1 inline-block">
                      Mega
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Claim check in Button */}
        <div className="flex flex-col items-center max-w-sm mx-auto text-center">
          {hasCheckedInToday ? (
            <div className="p-4 bg-green-50 border border-green-200 text-green-800 rounded-2xl text-xs font-semibold w-full">
              ✓ Daily check-in complete. Come back tomorrow!
            </div>
          ) : (
            <button
              onClick={handleCheckIn}
              disabled={isAnimating}
              className="w-full py-4 bg-navy disabled:bg-slate/30 text-white rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-navy/95 active:scale-98 transition-all border border-premium-gold/30 flex items-center justify-center space-x-2 cursor-pointer shadow-lg"
            >
              {isAnimating ? (
                <span>Registering Consistency...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-premium-gold" />
                  <span>Claim Day {streak + 1} Reward</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* 3. Monthly 30-Day Check-in calendar grid */}
      <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm text-left">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-2">
            <CalendarDays className="w-5 h-5 text-premium-gold" />
            <h3 className="text-sm font-bold text-navy">30-Day Consistency Milestone</h3>
          </div>
          <span className="text-[10px] font-bold text-slate uppercase">Monthly Progress: {streak30}/30</span>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 mb-6">
          {[...Array(30)].map((_, index) => {
            const dayNum = index + 1;
            const isClaimed = streak30 >= dayNum;
            const isNextMilestone = dayNum % 10 === 0;

            return (
              <div 
                key={index}
                className={`p-2.5 rounded-lg border text-center relative flex flex-col justify-between items-center transition-all ${
                  isClaimed 
                    ? "bg-premium-green/5 border-premium-green/20 text-premium-green"
                    : isNextMilestone
                      ? "bg-premium-gold/5 border-premium-gold/20 text-premium-gold-dark font-extrabold"
                      : "bg-cream/45 border-transparent text-slate"
                }`}
              >
                <span className="text-[10px] font-bold block mb-1">D{dayNum}</span>
                {isClaimed ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : isNextMilestone ? (
                  <Award className="w-3.5 h-3.5 text-premium-gold" />
                ) : (
                  <Coins className="w-3.5 h-3.5 opacity-30" />
                )}
              </div>
            );
          })}
        </div>

        {/* Milestone cards */}
        <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-sand">
          {[
            { milestone: 10, bonus: 1000, title: "Level 1 Bronze Tracker", unlocked: streak30 >= 10 },
            { milestone: 20, bonus: 2500, title: "Level 2 Silver Tracker", unlocked: streak30 >= 20 },
            { milestone: 30, bonus: 5000, title: "Level 3 Gold Tracker", unlocked: streak30 >= 30 }
          ].map((m, i) => (
            <div key={i} className={`p-4 border rounded-2xl flex justify-between items-center ${
              m.unlocked 
                ? "bg-green-50/50 border-green-200" 
                : "bg-cream/35 border-sand/40"
            }`}>
              <div className="text-xs">
                <h5 className="font-bold text-navy leading-none mb-0.5">{m.title}</h5>
                <span className="text-[10px] text-slate font-medium">Day {m.milestone} Milestone</span>
              </div>
              <span className={`text-xs font-black px-2 py-0.5 rounded ${
                m.unlocked ? "bg-premium-green/10 text-premium-green" : "bg-sand text-slate"
              }`}>
                +{m.bonus} pts
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
