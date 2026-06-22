"use client";

import React from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  Award, 
  Coins, 
  Sparkles, 
  CheckCircle, 
  Flame, 
  Users2,
  Calendar,
  Gift
} from "lucide-react";
import { motion } from "framer-motion";

export const AchievementsPage: React.FC = () => {
  const { achievements } = useDemo();

  // Experience points calculation
  const currentXp = 1450;
  const targetXp = 2000;
  const level = 4;

  const getBadgeIcon = (iconName: string) => {
    if (iconName === "Sparkles") return Sparkles;
    if (iconName === "CalendarRange") return Calendar;
    if (iconName === "Gift") return Gift;
    return Users2;
  };

  return (
    <div className="space-y-6 text-left max-w-5xl mx-auto px-1 py-2 font-sans">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
            Gamification Achievements
          </h2>
          <p className="text-xs text-slate font-medium">
            Unlock reward milestones through high consistency and survey completions.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-premium-gold/15 border border-premium-gold/30 px-3.5 py-1.5 rounded-full text-premium-gold-dark text-xs font-black">
          <Award className="w-4 h-4 text-premium-gold" />
          <span>XP Multiplier Active</span>
        </div>
      </div>

      {/* 2. Top Level Tier Progress */}
      <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate block">Current Tier Placement</span>
            <h3 className="text-base font-extrabold text-navy">Level {level} Elite Earner</h3>
          </div>
          <span className="text-xs font-bold text-navy font-mono">{currentXp}/{targetXp} XP</span>
        </div>

        {/* XP Progress bar */}
        <div className="h-3 w-full bg-sand rounded-full overflow-hidden mb-2">
          <div 
            className="h-full bg-navy rounded-full transition-all duration-1000"
            style={{ width: `${(currentXp / targetXp) * 100}%` }}
          />
        </div>
        <p className="text-[10px] text-slate font-medium">Accumulate {(targetXp - currentXp)} more XP to level up to Level 5 and unlock a 1.3x multipliers multiplier.</p>
      </div>

      {/* 3. Achievements Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((ach) => {
          const BadgeIcon = getBadgeIcon(ach.icon);
          const pct = Math.floor((ach.progress / ach.target) * 100);
          
          return (
            <div 
              key={ach.id}
              className={`premium-card p-6 rounded-2xl bg-white border border-sand shadow-sm flex items-start space-x-4 relative ${
                ach.unlocked ? "border-premium-green/35 bg-green-50/5" : ""
              }`}
            >
              {/* Unlocked tag */}
              {ach.unlocked && (
                <span className="absolute top-2 right-2 bg-premium-green/10 text-premium-green text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                  Unlocked
                </span>
              )}

              {/* Badge Icon circle */}
              <div className={`p-3 rounded-xl border flex-shrink-0 ${
                ach.unlocked 
                  ? "bg-premium-green text-white border-premium-green" 
                  : "bg-cream text-premium-gold border-sand"
              }`}>
                <BadgeIcon className="w-6 h-6" />
              </div>

              {/* Info details */}
              <div className="text-left flex-1 min-w-0">
                <h4 className="font-extrabold text-navy text-sm leading-snug">{ach.title}</h4>
                <p className="text-xs text-slate mt-0.5 leading-relaxed">{ach.description}</p>
                
                {/* Progress bar inside card */}
                <div className="mt-4 space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate">
                    <span>Progress: {pct}%</span>
                    <span>{ach.progress}/{ach.target}</span>
                  </div>
                  <div className="h-1.5 w-full bg-sand rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        ach.unlocked ? "bg-premium-green" : "bg-premium-gold"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-sand/40 flex justify-between text-[10px] font-semibold">
                  <div className="flex items-center space-x-1 text-premium-gold-dark">
                    <Coins className="w-3.5 h-3.5 text-premium-gold" />
                    <span>+{ach.pointsReward} Pts</span>
                  </div>
                  <span className="text-slate">+{ach.xp} XP</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
