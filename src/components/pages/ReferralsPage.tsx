"use client";

import React, { useState } from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  Users2, 
  Coins, 
  Copy, 
  Check, 
  Share2, 
  Sliders, 
  ArrowRight,
  UserCheck,
  TrendingUp
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const ReferralsPage: React.FC = () => {
  const { referrals } = useDemo();
  const [copied, setCopied] = useState(false);
  
  // Commission simulator state
  const [friendsCount, setFriendsCount] = useState(5);
  const [friendEarnings, setFriendEarnings] = useState(2500); // points daily

  const inviteLink = "https://clock-it.co.za/join?ref=TAU9281M";
  const commissionRate = 0.10; // 10% lifetime commission

  const handleCopyLink = () => {
    setCopied(true);
    navigator.clipboard.writeText(inviteLink).catch(() => {});
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  // Calculator projections
  const dailyPointsCommission = Math.floor(friendsCount * friendEarnings * commissionRate);
  const monthlyPointsCommission = dailyPointsCommission * 30;
  const monthlyRandsCommission = (monthlyPointsCommission / 100).toFixed(2);
  const yearlyRandsCommission = ((dailyPointsCommission * 365) / 100).toFixed(2);

  return (
    <div className="space-y-6 text-left max-w-5xl mx-auto px-1 py-2 font-sans">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
            Referral & Network Dashboard
          </h2>
          <p className="text-xs text-slate font-medium">
            Acquire lifetime 10% commission on all points earned by your referred network.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-premium-gold/15 border border-premium-gold/30 px-3.5 py-1.5 rounded-full text-premium-gold-dark text-xs font-black">
          <Users2 className="w-4 h-4 text-premium-gold" />
          <span>Active Invites: {referrals.length} Members</span>
        </div>
      </div>

      {/* 2. Top Overview & Invite Link Copy */}
      <div className="grid md:grid-cols-12 gap-6">
        
        {/* Invite link copying box (7 cols) */}
        <div className="md:col-span-7 bg-white p-6 rounded-3xl border border-sand shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-navy mb-2">Invite Your Network</h3>
            <p className="text-xs text-slate leading-relaxed mb-6">
              Distribute your exclusive invite token. When new participants enter surveys or redeem voucher rewards, 10% of their earnings sync directly to your balance.
            </p>

            <div className="flex items-center space-x-2 bg-cream border border-sand p-2.5 rounded-2xl">
              <input
                type="text"
                readOnly
                value={inviteLink}
                className="flex-1 bg-transparent text-navy text-xs font-semibold focus:outline-none pl-2 select-all"
              />
              <button
                onClick={handleCopyLink}
                className="px-4 py-2 bg-navy text-white text-[10px] uppercase font-extrabold tracking-wider rounded-xl transition-all active:scale-95 flex items-center space-x-1.5 cursor-pointer shadow-sm"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-premium-green" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-premium-gold" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-sand flex items-center space-x-3 text-xs text-slate font-medium">
            <Share2 className="w-4 h-4 text-premium-gold" />
            <span>SMS or WhatsApp to instantly grow your tree network.</span>
          </div>
        </div>

        {/* Network Metrics Stats (5 cols) */}
        <div className="md:col-span-5 grid grid-cols-2 gap-4">
          
          {/* Lifetime Commission points */}
          <div className="premium-card p-5 rounded-2xl bg-white border border-sand shadow-sm text-left flex flex-col justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate block mb-4">Total Commission</span>
            <div>
              <div className="text-2xl font-extrabold text-navy font-mono">24,000 pts</div>
              <span className="text-[10px] font-semibold text-premium-gold-dark mt-1 block">R240.00 accrued ZAR</span>
            </div>
          </div>

          {/* Average yield referral */}
          <div className="premium-card p-5 rounded-2xl bg-white border border-sand shadow-sm text-left flex flex-col justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate block mb-4">Direct Referred</span>
            <div>
              <div className="text-2xl font-extrabold text-navy font-mono">{referrals.length} Users</div>
              <span className="text-[10px] font-semibold text-premium-green mt-1 block">3 active network nodes</span>
            </div>
          </div>

        </div>

      </div>

      {/* 3. Interactive Commission Projection Calculator */}
      <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm">
        <div className="flex items-center space-x-2 mb-6">
          <Sliders className="w-5 h-5 text-premium-gold" />
          <h3 className="text-sm font-bold text-navy">Interactive Commission Projections</h3>
        </div>

        <div className="grid md:grid-cols-12 gap-8 items-stretch">
          
          {/* Sliders Input column (7 cols) */}
          <div className="md:col-span-7 space-y-6">
            
            {/* Friends Count Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-navy">
                <label>Number of Referred Friends</label>
                <span className="font-extrabold text-premium-gold-dark font-mono">{friendsCount} referred</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={friendsCount}
                onChange={(e) => setFriendsCount(Number(e.target.value))}
                className="w-full h-1 bg-sand rounded-lg appearance-none cursor-pointer accent-premium-gold"
              />
              <div className="flex justify-between text-[8px] font-bold text-slate">
                <span>1 Friend</span>
                <span>50 Friends</span>
                <span>100 Friends</span>
              </div>
            </div>

            {/* Friend Daily Earnings Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-navy">
                <label>Average Daily Earnings per Friend</label>
                <span className="font-extrabold text-premium-gold-dark font-mono">{(friendEarnings / 100).toFixed(0)} Rand ({(friendEarnings).toLocaleString()} pts)</span>
              </div>
              <input
                type="range"
                min="500"
                max="10000"
                step="500"
                value={friendEarnings}
                onChange={(e) => setFriendEarnings(Number(e.target.value))}
                className="w-full h-1 bg-sand rounded-lg appearance-none cursor-pointer accent-premium-gold"
              />
              <div className="flex justify-between text-[8px] font-bold text-slate">
                <span>R5.00 daily</span>
                <span>R50.00 daily</span>
                <span>R100.00 daily</span>
              </div>
            </div>

          </div>

          {/* Calculator projections displays (5 cols) */}
          <div className="md:col-span-5 bg-navy text-white p-6 rounded-2xl border border-navy shadow-lg flex flex-col justify-between text-left">
            <div>
              <h4 className="text-[10px] uppercase font-bold tracking-wider text-premium-gold mb-4">Calculated Commission Yield</h4>
              
              <div className="space-y-4">
                <div>
                  <span className="text-[8px] uppercase tracking-wider text-slate/85">Monthly Passive Payout</span>
                  <div className="text-3xl font-extrabold text-premium-gold flex items-baseline">
                    <span className="text-lg font-bold mr-0.5">R</span>
                    <span className="tabular-nums font-black">{monthlyRandsCommission}</span>
                    <span className="text-[10px] font-medium text-slate ml-1">/ month</span>
                  </div>
                </div>

                <div>
                  <span className="text-[8px] uppercase tracking-wider text-slate/85">Yearly Yield Estimate</span>
                  <div className="text-xl font-bold text-sky-blue flex items-baseline font-mono">
                    <span>R</span>
                    <span>{yearlyRandsCommission}</span>
                    <span className="text-[9px] font-medium text-slate ml-1">/ year</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-slate italic mt-4 pt-3 border-t border-slate/15">
              Assumes 10% commission rate applied directly to all points earnings daily.
            </div>
          </div>

        </div>
      </div>

      {/* 4. Visual Tree structure diagram */}
      <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm text-left">
        <h3 className="text-sm font-bold text-navy mb-4">Your Tree Network Map</h3>

        {/* Tree branch grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {referrals.map((ref) => (
            <div 
              key={ref.id}
              className="p-4 border border-sand rounded-2xl flex items-center space-x-3 bg-cream/35 relative overflow-hidden"
            >
              <div className="w-9 h-9 rounded-full bg-navy text-premium-gold flex items-center justify-center font-bold text-xs">
                {ref.name[0]}
              </div>
              <div className="text-left flex-1 min-w-0">
                <span className="font-bold text-navy text-xs truncate block">{ref.name}</span>
                <span className="text-[9px] text-slate block">{ref.joinedDate} • Joined</span>
                <span className="text-[9px] font-extrabold text-premium-green mt-1 block font-mono">
                  +{(ref.pointsEarned * commissionRate).toLocaleString()} pts comm
                </span>
              </div>
              <div className="absolute top-2 right-2 flex items-center space-x-1">
                <div className="w-1.5 h-1.5 rounded-full bg-premium-green" />
                <span className="text-[8px] text-slate font-semibold uppercase">Active</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
