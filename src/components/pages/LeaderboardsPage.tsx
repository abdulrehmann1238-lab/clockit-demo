"use client";

import React, { useState } from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  Trophy, 
  Coins, 
  Calendar, 
  Sparkles, 
  Clock, 
  ArrowUpRight,
  ShieldCheck,
  TrendingUp,
  Award
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LeaderboardUser {
  rank: number;
  name: string;
  points: number;
  earnings: number; // ZAR
  avatar: string;
  isSelf?: boolean;
}

export const LeaderboardsPage: React.FC = () => {
  const [leaderboardTab, setLeaderboardTab] = useState<"weekly" | "monthly" | "all-time">("weekly");

  const weeklyUsers: LeaderboardUser[] = [
    { rank: 1, name: "Sibusiso Mandela", points: 14500, earnings: 145.00, avatar: "SM" },
    { rank: 2, name: "Lerato Molefe", points: 12400, earnings: 124.00, avatar: "LM" },
    { rank: 3, name: "Liam de Kock", points: 8400, earnings: 84.00, avatar: "LK" },
    { rank: 4, name: "Amara Kunene", points: 6100, earnings: 61.00, avatar: "AK" },
    { rank: 5, name: "Tau Mbeki (You)", points: 4850, earnings: 48.50, avatar: "TM", isSelf: true },
    { rank: 6, name: "Nomvula Dube", points: 4100, earnings: 41.00, avatar: "ND" },
    { rank: 7, name: "Zane Peterson", points: 3800, earnings: 38.00, avatar: "ZP" }
  ];

  const monthlyUsers: LeaderboardUser[] = [
    { rank: 1, name: "Lerato Molefe", points: 58000, earnings: 580.00, avatar: "LM" },
    { rank: 2, name: "Sibusiso Mandela", points: 48500, earnings: 485.00, avatar: "SM" },
    { rank: 3, name: "Zane Peterson", points: 36200, earnings: 362.00, avatar: "ZP" },
    { rank: 4, name: "Liam de Kock", points: 32000, earnings: 320.00, avatar: "LK" },
    { rank: 14, name: "Tau Mbeki (You)", points: 14850, earnings: 148.50, avatar: "TM", isSelf: true }
  ];

  const allTimeUsers: LeaderboardUser[] = [
    { rank: 1, name: "Sibusiso Mandela", points: 420000, earnings: 4200.00, avatar: "SM" },
    { rank: 2, name: "Lerato Molefe", points: 380000, earnings: 3800.00, avatar: "LM" },
    { rank: 3, name: "Nomvula Dube", points: 295000, earnings: 2950.00, avatar: "ND" },
    { rank: 38, name: "Tau Mbeki (You)", points: 94850, earnings: 948.50, avatar: "TM", isSelf: true }
  ];

  const getActiveList = () => {
    if (leaderboardTab === "monthly") return monthlyUsers;
    if (leaderboardTab === "all-time") return allTimeUsers;
    return weeklyUsers;
  };

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return "bg-amber-100 text-amber-800 border-amber-300"; // Gold
    if (rank === 2) return "bg-slate-200 text-slate-800 border-slate-350"; // Silver
    if (rank === 3) return "bg-yellow-700/10 text-yellow-800 border-yellow-700/25"; // Bronze
    return "bg-cream text-navy border-sand";
  };

  const currentList = getActiveList();
  const podiumUsers = currentList.filter(u => u.rank <= 3);
  const listUsers = currentList.filter(u => u.rank > 3);
  const selfUser = currentList.find(u => u.isSelf);

  return (
    <div className="space-y-6 text-left max-w-5xl mx-auto px-1 py-2 font-sans">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
            Ecosystem Leaderboards
          </h2>
          <p className="text-xs text-slate font-medium">
            Stack points and secure top ranks. Top monthly earners receive cash multipliers.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-premium-gold/15 border border-premium-gold/30 px-3.5 py-1.5 rounded-full text-premium-gold-dark text-xs font-black">
          <Trophy className="w-4 h-4 text-premium-gold" />
          <span>Your Rank: #{selfUser?.rank || 5}</span>
        </div>
      </div>

      {/* 2. Leaderboard Tab Filters */}
      <div className="flex space-x-2 border-b border-sand pb-1 select-none">
        {[
          { id: "weekly", label: "Weekly Payout" },
          { id: "monthly", label: "Monthly Grand" },
          { id: "all-time", label: "All-Time Hall" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setLeaderboardTab(tab.id as any)}
            className={`px-4 py-2 text-xs font-bold transition-all relative border-b-2 ${
              leaderboardTab === tab.id 
                ? "border-premium-gold text-premium-gold-dark font-extrabold" 
                : "border-transparent text-slate hover:text-navy"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 3. Top 3 Podium Visual Container */}
      <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto items-end pt-8 pb-4 text-center">
        {/* Rank 2 Podium */}
        {podiumUsers.find(u => u.rank === 2) && (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-slate-200 border-2 border-slate-300 flex items-center justify-center font-extrabold text-navy shadow-md text-sm">
              {podiumUsers.find(u => u.rank === 2)?.avatar}
            </div>
            <div className="mt-2 bg-white border border-sand p-3 rounded-2xl w-full text-xs shadow-sm">
              <span className="font-bold text-navy truncate block">
                {podiumUsers.find(u => u.rank === 2)?.name.split(" ")[0]}
              </span>
              <span className="text-[10px] text-slate block font-mono">
                {podiumUsers.find(u => u.rank === 2)?.points.toLocaleString()} pts
              </span>
              <span className="mt-2 inline-block bg-slate-200 text-slate-800 text-[9px] font-black px-2 py-0.5 rounded-full border border-slate-350">
                2nd Rank
              </span>
            </div>
          </div>
        )}

        {/* Rank 1 Podium */}
        {podiumUsers.find(u => u.rank === 1) && (
          <div className="flex flex-col items-center scale-110 relative -top-3">
            <div className="absolute -top-6 text-premium-gold">
              <Trophy className="w-6 h-6 animate-bounce" />
            </div>
            <div className="w-16 h-16 rounded-full bg-amber-100 border-2 border-amber-300 flex items-center justify-center font-extrabold text-navy shadow-lg text-base">
              {podiumUsers.find(u => u.rank === 1)?.avatar}
            </div>
            <div className="mt-2 bg-navy text-white p-4 rounded-2xl w-full text-xs shadow-md">
              <span className="font-bold text-white truncate block">
                {podiumUsers.find(u => u.rank === 1)?.name.split(" ")[0]}
              </span>
              <span className="text-[10px] text-premium-gold block font-mono">
                {podiumUsers.find(u => u.rank === 1)?.points.toLocaleString()} pts
              </span>
              <span className="mt-2 inline-block bg-premium-gold text-navy text-[9px] font-black px-2 py-0.5 rounded-full border border-premium-gold/30">
                Champion
              </span>
            </div>
          </div>
        )}

        {/* Rank 3 Podium */}
        {podiumUsers.find(u => u.rank === 3) && (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-yellow-100 border-2 border-yellow-250 flex items-center justify-center font-extrabold text-navy shadow-md text-sm">
              {podiumUsers.find(u => u.rank === 3)?.avatar}
            </div>
            <div className="mt-2 bg-white border border-sand p-3 rounded-2xl w-full text-xs shadow-sm">
              <span className="font-bold text-navy truncate block">
                {podiumUsers.find(u => u.rank === 3)?.name.split(" ")[0]}
              </span>
              <span className="text-[10px] text-slate block font-mono">
                {podiumUsers.find(u => u.rank === 3)?.points.toLocaleString()} pts
              </span>
              <span className="mt-2 inline-block bg-yellow-700/10 text-yellow-800 text-[9px] font-black px-2 py-0.5 rounded-full border border-yellow-750">
                3rd Rank
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 4. Ranked users list table */}
      <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-sand text-slate font-bold uppercase text-[9px] tracking-wider">
                <th className="py-2.5">Rank</th>
                <th className="py-2.5">Participant</th>
                <th className="py-2.5 text-right">Points Balance</th>
                <th className="py-2.5 text-right">Rand Value</th>
              </tr>
            </thead>
            <tbody>
              {listUsers.map((user) => (
                <tr 
                  key={user.rank} 
                  className={`border-b border-sand/40 hover:bg-cream/20 ${
                    user.isSelf ? "bg-premium-gold/5" : ""
                  }`}
                >
                  <td className="py-3 font-bold">
                    <span className="px-2 py-0.5 rounded text-[10px] border">
                      #{user.rank}
                    </span>
                  </td>
                  <td className="py-3 font-bold text-navy">
                    {user.name} {user.isSelf && <span className="text-[8px] bg-navy text-white px-1.5 py-0.2 rounded font-normal uppercase ml-1">You</span>}
                  </td>
                  <td className="py-3 text-right font-mono text-navy font-semibold">{user.points.toLocaleString()} pts</td>
                  <td className="py-3 text-right font-mono text-slate">R{user.earnings.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Sticky personal rank summary bar */}
        {selfUser && selfUser.rank > 7 && (
          <div className="mt-4 p-4 bg-navy text-white rounded-2xl flex justify-between items-center text-xs">
            <div className="flex items-center space-x-3">
              <span className="bg-premium-gold text-navy text-[10px] font-black px-2 py-0.5 rounded">
                #{selfUser.rank}
              </span>
              <span className="font-bold">Your active rank placement</span>
            </div>
            <div className="text-right">
              <span className="font-mono text-premium-gold font-bold block">{selfUser.points.toLocaleString()} pts</span>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
