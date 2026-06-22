"use client";

import React, { useState, useEffect } from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  Tv, 
  Coins, 
  Play, 
  Clock, 
  CheckCircle, 
  Sparkles, 
  Loader2,
  X,
  Volume2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface VideoCampaign {
  id: string;
  title: string;
  brand: string;
  length: number; // in seconds
  reward: number; // points
  thumbnailUrl: string;
}

export const VideosPage: React.FC = () => {
  const { setPoints, setDailyEarnings } = useDemo();
  const [activeVideo, setActiveVideo] = useState<VideoCampaign | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [progress, setProgress] = useState(0);

  const campaigns: VideoCampaign[] = [
    {
      id: "v-c-1",
      title: "Introduce Betway Mobile Cash-Out Campaign",
      brand: "Betway SA",
      length: 12,
      reward: 180,
      thumbnailUrl: "/assets/thumb1.jpg" // mock fallback
    },
    {
      id: "v-c-2",
      title: "Vodacom Shake! Summer Payout Promos",
      brand: "Vodacom SA",
      length: 15,
      reward: 220,
      thumbnailUrl: "/assets/thumb2.jpg"
    },
    {
      id: "v-c-3",
      title: "Castle Lite Extra Cold Summer Concert Trailer",
      brand: "SAB Castle Lite",
      length: 10,
      reward: 150,
      thumbnailUrl: "/assets/thumb3.jpg"
    },
    {
      id: "v-c-4",
      title: "Standard Bank Shabalala Smart Wallet Commercial",
      brand: "Standard Bank Group",
      length: 15,
      reward: 250,
      thumbnailUrl: "/assets/thumb4.jpg"
    }
  ];

  const handleStartWatch = (video: VideoCampaign) => {
    setActiveVideo(video);
    setIsPlaying(true);
    setTimeLeft(video.length);
    setProgress(0);
  };

  useEffect(() => {
    if (!isPlaying || timeLeft <= 0 || !activeVideo) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        setProgress(((activeVideo.length - next) / activeVideo.length) * 100);

        if (next <= 0) {
          clearInterval(timer);
          // Reward completed
          setTimeout(() => {
            setPoints((pts) => pts + activeVideo.reward);
            setDailyEarnings((d) => d + activeVideo.reward);
            setIsPlaying(false);
            setActiveVideo(null);
            
            // Confetti
            confetti({
              particleCount: 70,
              spread: 50,
              origin: { y: 0.6 },
              colors: ["#BFA26F", "#1A253C", "#2D7D5E"]
            });
          }, 300);
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, timeLeft, activeVideo]);

  return (
    <div className="space-y-6 text-left max-w-5xl mx-auto px-1 py-2 font-sans">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
            Rewarded Video Stream
          </h2>
          <p className="text-xs text-slate font-medium">
            Watch short brand trailers to earn points instantly. Ensure your sound is active to qualify.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-premium-gold/15 border border-premium-gold/30 px-3.5 py-1.5 rounded-full text-premium-gold-dark text-xs font-black">
          <Tv className="w-4 h-4 text-premium-gold animate-pulse" />
          <span>Reward Stream Live</span>
        </div>
      </div>

      {/* 2. Grid of Video cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {campaigns.map((video) => (
          <div 
            key={video.id}
            className="premium-card overflow-hidden bg-white border border-sand rounded-2xl flex flex-col justify-between"
          >
            {/* Visual Thumbnail Simulator */}
            <div className="relative h-32 bg-navy flex items-center justify-center overflow-hidden group select-none">
              {/* Luxury gold pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-premium-gold-dark/45 opacity-70 group-hover:scale-105 transition-transform duration-300" />
              <Tv className="w-8 h-8 text-premium-gold/30 group-hover:text-premium-gold transition-colors relative z-10" />
              <div className="absolute bottom-2 left-2 bg-black/60 px-1.5 py-0.5 rounded text-[8px] text-white font-bold flex items-center space-x-1 z-10">
                <Clock className="w-2.5 h-2.5 text-premium-gold" />
                <span>{video.length}s Clip</span>
              </div>
            </div>

            {/* Content info */}
            <div className="p-4 text-left">
              <span className="text-[8px] uppercase tracking-wider font-extrabold text-premium-gold-dark">
                {video.brand} Campaign
              </span>
              <h4 className="text-xs font-extrabold text-navy mt-1 mb-4 line-clamp-2 min-h-[32px]">
                {video.title}
              </h4>

              <div className="flex items-center justify-between pt-3 border-t border-sand">
                <div className="flex flex-col text-left">
                  <span className="text-[8px] uppercase tracking-wider font-bold text-slate">Reward</span>
                  <span className="text-xs font-black text-premium-green flex items-center">
                    <Coins className="w-3 h-3 mr-0.5" />
                    +{video.reward} pts
                  </span>
                </div>
                
                <button
                  onClick={() => handleStartWatch(video)}
                  className="p-2 rounded-lg bg-cream hover:bg-premium-gold/10 border border-premium-gold/20 text-premium-gold-dark hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <Play className="w-4.5 h-4.5 fill-current text-premium-gold-dark" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Non-skippable custom Player Simulator Modal */}
      <AnimatePresence>
        {activeVideo && isPlaying && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg bg-white border border-premium-gold/20 rounded-3xl overflow-hidden shadow-2xl p-4 flex flex-col justify-between"
            >
              
              {/* Header inside player */}
              <div className="flex justify-between items-center pb-3 border-b border-sand mb-4 text-left">
                <div>
                  <span className="text-[8px] font-bold uppercase tracking-widest text-premium-gold-dark">WATCHING AD CAMPAIGN</span>
                  <h4 className="text-xs font-bold text-navy truncate max-w-sm">{activeVideo.title}</h4>
                </div>
                <div className="flex items-center space-x-1 text-slate text-xs font-semibold">
                  <Volume2 className="w-4 h-4 text-slate animate-pulse" />
                  <span>Unmute</span>
                </div>
              </div>

              {/* Cinematic Video playing frame */}
              <div className="relative h-64 bg-black rounded-2xl flex flex-col items-center justify-center overflow-hidden border border-sand">
                {/* Simulated static waves */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-black via-navy to-black opacity-90">
                  <div className="absolute w-44 h-44 border border-premium-gold/10 rounded-full animate-ping opacity-25" />
                  <Loader2 className="w-12 h-12 text-premium-gold animate-spin relative z-10" />
                </div>
                
                {/* Overlay Counter */}
                <div className="absolute top-4 right-4 bg-black/60 px-3 py-1.5 rounded-full text-xs font-black text-white tabular-nums border border-white/10 z-20">
                  {timeLeft}s remaining
                </div>

                <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-1.5 rounded-xl text-left border border-white/10 z-20 text-[10px]">
                  <span className="block font-bold text-premium-gold uppercase tracking-wider">{activeVideo.brand}</span>
                  <span className="text-slate font-medium text-[9px]">Earnings: +{activeVideo.reward} points</span>
                </div>
              </div>

              {/* Progress and control bar (no skip) */}
              <div className="mt-4 space-y-2">
                <div className="h-1.5 w-full bg-sand rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-premium-green transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate font-bold uppercase">
                  <span>Progress: {Math.floor(progress)}%</span>
                  <span className="text-red-600 font-extrabold animate-pulse">Non-Skippable Ad Campaign</span>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
