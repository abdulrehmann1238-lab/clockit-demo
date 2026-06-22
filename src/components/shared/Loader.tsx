"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock } from "lucide-react";

export const Loader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Tick the counter up to 100 over 2.4 seconds with a beautiful ease-out pace
    let startTimestamp: number | null = null;
    const duration = 2200; // 2.2 seconds

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progressPercent = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setProgress(progressPercent);

      if (elapsed < duration) {
        window.requestAnimationFrame(step);
      } else {
        // Complete loading
        setTimeout(() => {
          setIsFadingOut(true);
          setTimeout(() => {
            onComplete();
          }, 600); // Wait for exit animation
        }, 300);
      }
    };

    window.requestAnimationFrame(step);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFadingOut && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-cream"
        >
          {/* Subtle moving particles in the background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: Math.random() * 100 - 50 + "%",
                  y: Math.random() * 100 - 50 + "%",
                  opacity: 0.1 + Math.random() * 0.4,
                  scale: 0.5 + Math.random() * 1.5,
                }}
                animate={{
                  y: ["-10%", "110%"],
                  x: ["0%", `${(Math.random() - 0.5) * 20}%`],
                }}
                transition={{
                  duration: 8 + Math.random() * 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute w-2 h-2 rounded-full bg-premium-gold"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>

          <div className="flex flex-col items-center max-w-md px-6 text-center select-none z-10">
            {/* Logo Assembly Container */}
            <div className="relative mb-8">
              {/* Spinning gold hour outer rim */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: -180 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-center justify-center w-20 h-20 border border-premium-gold/30 rounded-full"
              >
                {/* Simulated ticking hands */}
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                  className="absolute w-1 h-7 bg-premium-gold origin-bottom bottom-[40px] rounded-full"
                />
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 * 12 }}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                  className="absolute w-0.5 h-9 bg-navy origin-bottom bottom-[40px] rounded-full"
                />
                <Clock className="w-8 h-8 text-premium-gold" />
              </motion.div>
            </div>

            {/* Assembling Letter Title */}
            <div className="overflow-hidden flex items-center space-x-1.5 mb-2">
              {"CLOCK-IT".split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.2 + index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`text-4xl font-extrabold tracking-tight ${
                    letter === "-" ? "text-premium-gold" : "text-navy"
                  }`}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Premium Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
              className="text-xs tracking-[0.2em] text-slate font-medium uppercase mb-16"
            >
              The Pinnacle of Value Exchange
            </motion.p>

            {/* Progress Percentage Counter */}
            <div className="w-48 relative">
              {/* Clean loading bar */}
              <div className="h-[2px] w-full bg-premium-gold/10 rounded-full overflow-hidden mb-3">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeInOut", duration: 0.1 }}
                  className="h-full bg-premium-gold"
                />
              </div>

              {/* Progress counter text */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="text-sm font-semibold tabular-nums text-premium-gold-dark"
              >
                {progress}%
              </motion.div>
            </div>
          </div>

          {/* Luxury Bottom Brand Identity */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 1.2, delay: 1.4 }}
            className="absolute bottom-12 text-[10px] tracking-[0.3em] uppercase text-navy font-bold"
          >
            South Africa • Investor Prototype
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
