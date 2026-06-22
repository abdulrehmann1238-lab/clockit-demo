"use client";

import React from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  Coins, 
  Flame, 
  TrendingUp, 
  Calendar, 
  ArrowUpRight, 
  ChevronRight, 
  Sparkles, 
  Clock, 
  Compass, 
  Award,
  AlertTriangle
} from "lucide-react";
import { motion } from "framer-motion";

export const DashboardPage: React.FC = () => {
  const { 
    points, 
    dailyEarnings, 
    streak, 
    vouchers, 
    completedTasks, 
    achievements, 
    setActiveTab,
    vpnActive
  } = useDemo();

  const randsValue = (points / 100).toFixed(2);
  const dailyRands = (dailyEarnings / 100).toFixed(2);

  // Generate GitHub-style heatmap data (35 blocks: 5 weeks x 7 days)
  const heatmapData = [
    2, 0, 4, 1, 3, 0, 2, 
    1, 2, 0, 0, 1, 4, 2, 
    3, 0, 1, 2, 0, 1, 0, 
    2, 4, 1, 3, 2, 0, 1, 
    0, 2, 3, 1, 4, 2, 5
  ];

  // Helper for heatmap colors
  const getHeatmapColor = (completions: number) => {
    if (completions === 0) return "bg-sand";
    if (completions <= 1) return "bg-premium-green/20";
    if (completions <= 2) return "bg-premium-green/45";
    if (completions <= 4) return "bg-premium-green/75";
    return "bg-premium-green"; // 5+ completions
  };

  // Mock charts values for the last 7 days
  const weeklyEarns = [450, 750, 300, 900, 1200, 800, dailyEarnings];
  const chartHeight = 80;
  const chartWidth = 320;
  const pointsString = weeklyEarns.map((val, i) => {
    const x = (i / (weeklyEarns.length - 1)) * chartWidth;
    const maxVal = Math.max(...weeklyEarns, 1000);
    const y = chartHeight - (val / maxVal) * (chartHeight - 10);
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="space-y-6 text-left max-w-6xl mx-auto px-1 py-2">
      
      {/* 1. Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
            Welcome back, Tau
          </h2>
          <p className="text-xs text-slate font-medium">
            Your trust multiplier is currently at <b className="text-premium-gold">1.2x</b>
          </p>
        </div>

        <div className="flex space-x-3">
          <button 
            onClick={() => setActiveTab("tasks")}
            className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg bg-navy hover:bg-navy/95 text-white shadow-sm transition-all"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Discover Tasks</span>
          </button>
          <button 
            onClick={() => setActiveTab("lucky-wheel")}
            className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border border-premium-gold/30 hover:bg-cream text-navy transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-premium-gold" />
            <span>Lucky Spin</span>
          </button>
        </div>
      </div>

      {/* Security alert callout */}
      {vpnActive && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-center space-x-3 text-red-800">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <div className="text-xs">
            <span className="font-bold">VPN/Proxy Connection Active:</span> Our integrity sensors have flagged your IP address. Please deactivate your proxy in the <button onClick={() => setActiveTab("security")} className="underline font-bold hover:text-red-900">Security Dashboard</button> to unlock high-yield payouts.
          </div>
        </div>
      )}

      {/* 2. Top Metric Widgets Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Wallet Balance widget */}
        <div className="premium-card p-5 rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate">Wallet Value</span>
            <div className="p-1 rounded-lg bg-cream text-premium-gold">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold tracking-tight text-navy tabular-nums">
              R{randsValue}
            </div>
            <p className="text-[10px] text-slate font-semibold mt-1">
              {points.toLocaleString()} pts total balance
            </p>
          </div>
        </div>

        {/* Daily Earnings widget */}
        <div className="premium-card p-5 rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate">Daily Earnings</span>
            <div className="p-1 rounded-lg bg-cream text-premium-green">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold tracking-tight text-navy tabular-nums">
              R{dailyRands}
            </div>
            <p className="text-[10px] text-slate font-semibold mt-1">
              +{dailyEarnings.toLocaleString()} pts accrued today
            </p>
          </div>
        </div>

        {/* Streak status widget */}
        <div className="premium-card p-5 rounded-2xl flex flex-col justify-between cursor-pointer" onClick={() => setActiveTab("check-in")}>
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate">Check-in Streak</span>
            <div className="p-1 rounded-lg bg-cream text-premium-gold-dark">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold tracking-tight text-navy tabular-nums flex items-baseline">
              {streak} <span className="text-sm font-bold text-slate ml-1">Days</span>
            </div>
            <p className="text-[10px] text-slate font-semibold mt-1">
              Next reward: +250 points tomorrow
            </p>
          </div>
        </div>

        {/* Vouchers Claimed widget */}
        <div className="premium-card p-5 rounded-2xl flex flex-col justify-between cursor-pointer" onClick={() => setActiveTab("shop")}>
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate">Digital Vouchers</span>
            <div className="p-1 rounded-lg bg-cream text-navy">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold tracking-tight text-navy tabular-nums">
              {vouchers.filter(v => v.status === "active").length}
            </div>
            <p className="text-[10px] text-slate font-semibold mt-1">
              Active vouchers waiting in profile
            </p>
          </div>
        </div>

      </div>

      {/* 3. Main Split Panel: SVG Chart & Heatmap */}
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Left Side: SVG Chart (7 cols) */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-sand shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-bold text-navy">Points Earnings Over Time</h3>
              <p className="text-[10px] text-slate font-medium">Daily accruals over the past 7 days</p>
            </div>
            <span className="text-[10px] font-bold text-premium-green bg-premium-green/10 px-2 py-0.5 rounded">
              Active Session
            </span>
          </div>

          {/* SVG line chart */}
          <div className="w-full h-32 flex items-end justify-center select-none pt-4">
            <svg className="w-full h-full" viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none">
              {/* Gradient stroke fill */}
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#BFA26F" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#BFA26F" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Area path */}
              <path
                d={`M 0,${chartHeight} L ${pointsString} L ${chartWidth},${chartHeight} Z`}
                fill="url(#chartGrad)"
              />

              {/* Line path */}
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                d={`M ${pointsString}`}
                fill="none"
                stroke="#BFA26F"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Dot coordinates */}
              {weeklyEarns.map((val, i) => {
                const x = (i / (weeklyEarns.length - 1)) * chartWidth;
                const maxVal = Math.max(...weeklyEarns, 1000);
                const y = chartHeight - (val / maxVal) * (chartHeight - 10);
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="4"
                    fill="#1A253C"
                    stroke="#BFA26F"
                    strokeWidth="1.5"
                  />
                );
              })}
            </svg>
          </div>

          <div className="flex justify-between text-[9px] font-bold text-slate mt-4 border-t border-sand pt-3 px-1">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span className="text-premium-gold-dark font-extrabold">Sun (Today)</span>
          </div>
        </div>

        {/* Right Side: GitHub-style Activity Heatmap (4 cols) */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-sand shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-navy">Consistency Tracker</h3>
            <p className="text-[10px] text-slate font-medium mb-6">Completed microtasks over 5 weeks</p>

            {/* Heatmap Grid */}
            <div className="grid grid-cols-7 gap-1.5 max-w-[220px] mx-auto">
              {heatmapData.map((val, idx) => (
                <div 
                  key={idx}
                  className={`w-6 h-6 rounded-sm ${getHeatmapColor(val)} hover:scale-110 hover:border hover:border-premium-gold/30 transition-all cursor-pointer`}
                  title={`${val} microtasks completed`}
                />
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-sand flex justify-between items-center text-[10px] text-slate">
            <span>Less</span>
            <div className="flex space-x-1 items-center">
              <div className="w-2.5 h-2.5 bg-sand rounded-sm" />
              <div className="w-2.5 h-2.5 bg-premium-green/20 rounded-sm" />
              <div className="w-2.5 h-2.5 bg-premium-green/45 rounded-sm" />
              <div className="w-2.5 h-2.5 bg-premium-green/75 rounded-sm" />
              <div className="w-2.5 h-2.5 bg-premium-green rounded-sm" />
            </div>
            <span>More</span>
          </div>
        </div>

      </div>

      {/* 4. Split Section: Achievements Progress vs Activity Timeline */}
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Achievements widget */}
        <div className="bg-white p-6 rounded-2xl border border-sand shadow-sm text-left">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-navy">Gamification Milestones</h3>
            <button 
              onClick={() => setActiveTab("achievements")}
              className="text-[10px] font-bold text-premium-gold hover:underline flex items-center"
            >
              <span>View All</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-4">
            {achievements.slice(0, 3).map((ach) => (
              <div key={ach.id} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-navy">
                  <span>{ach.title}</span>
                  <span className="text-[10px] font-bold text-slate">
                    {ach.progress}/{ach.target}
                  </span>
                </div>
                {/* Progress bar */}
                <div className="h-1.5 w-full bg-sand rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      ach.unlocked ? "bg-premium-green" : "bg-premium-gold"
                    }`}
                    style={{ width: `${(ach.progress / ach.target) * 100}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate leading-none">{ach.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Timeline widget */}
        <div className="bg-white p-6 rounded-2xl border border-sand shadow-sm text-left">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-navy">Recent Account History</h3>
            <span className="text-[10px] text-slate font-medium">Real-time ledger updates</span>
          </div>

          <div className="space-y-3.5">
            {completedTasks.slice(0, 3).map((task, idx) => (
              <div key={idx} className="flex items-start space-x-3 text-xs">
                <div className="mt-0.5 p-1 rounded bg-cream border border-sand text-premium-gold flex-shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-navy truncate">{task.title}</p>
                  <p className="text-[10px] text-slate">{task.completedAt} • {task.provider || "System"}</p>
                </div>
                <span className="text-xs font-extrabold text-premium-green tabular-nums">
                  +{task.points.toLocaleString()} pts
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
