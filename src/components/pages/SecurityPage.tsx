"use client";

import React, { useState } from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  ShieldCheck, 
  ShieldAlert, 
  RefreshCw, 
  Eye, 
  Activity, 
  Lock, 
  UserCheck, 
  Smartphone,
  Cpu,
  Fingerprint
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const SecurityPage: React.FC = () => {
  const { 
    securityScore, 
    vpnActive, 
    setVpnActive, 
    deviceVerified, 
    setDeviceVerified, 
    emulatorDetected, 
    setEmulatorDetected 
  } = useDemo();

  const [isScanning, setIsScanning] = useState(false);
  const [scanSteps, setScanSteps] = useState<string[]>([]);
  const [activeStepIdx, setActiveStepIdx] = useState(-1);

  const runDiagnostics = () => {
    setIsScanning(true);
    setScanSteps([]);
    setActiveStepIdx(-1);

    const steps = [
      "Analyzing residential ISP connection markers...",
      "Resolving proxy headers and DNS leaks...",
      "Validating emulator virtual hardware hooks...",
      "Verifying cryptographic user signature checks...",
      "Validating postback handshake authenticity...",
      "Integrity diagnostic check complete."
    ];

    let current = 0;
    const interval = setInterval(() => {
      setScanSteps(prev => [...prev, steps[current]]);
      setActiveStepIdx(current);
      current++;

      if (current >= steps.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIsScanning(false);
        }, 800);
      }
    }, 600);
  };

  // Helper for status classes
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-premium-green border-premium-green";
    if (score >= 60) return "text-premium-gold-dark border-premium-gold";
    return "text-red-600 border-red-200";
  };

  return (
    <div className="space-y-6 text-left max-w-5xl mx-auto px-1 py-2 font-sans">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
            Secured Integrity Protocol
          </h2>
          <p className="text-xs text-slate font-medium">
            Proactively monitor platform health metrics and run local device diagnostics.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-navy text-white px-3.5 py-1.5 rounded-full text-xs font-bold border border-premium-gold/30">
          <Lock className="w-4 h-4 text-premium-gold" />
          <span>Postback Verification Secure</span>
        </div>
      </div>

      {/* 2. Score Meter and Switches (Grid layout) */}
      <div className="grid md:grid-cols-12 gap-6 items-stretch">
        
        {/* Circle Gauge Meter (4 cols) */}
        <div className="md:col-span-5 bg-white p-6 rounded-3xl border border-sand shadow-sm flex flex-col items-center justify-center text-center">
          <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate mb-6">Device Integrity Score</h3>
          
          <div className="relative w-40 h-40 flex items-center justify-center">
            {/* SVG circle track */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#F5F3EF"
                strokeWidth="6"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke={securityScore >= 90 ? "#1E5E48" : securityScore >= 60 ? "#BFA26F" : "#DC2626"}
                strokeWidth="6"
                strokeDasharray="251.2"
                initial={{ strokeDashoffset: 251.2 }}
                animate={{ strokeDashoffset: 251.2 - (251.2 * securityScore) / 100 }}
                transition={{ duration: 1, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold text-navy tabular-nums">{securityScore}%</span>
              <span className="text-[9px] font-bold text-slate uppercase mt-0.5">Rating</span>
            </div>
          </div>

          <div className="mt-6 text-xs font-semibold text-slate">
            Status: {securityScore >= 90 ? (
              <span className="text-premium-green font-bold flex items-center justify-center space-x-1">
                <ShieldCheck className="w-4 h-4" />
                <span>EXCELLENT INTEGRITY</span>
              </span>
            ) : (
              <span className="text-red-600 font-bold flex items-center justify-center space-x-1">
                <ShieldAlert className="w-4 h-4 animate-bounce" />
                <span>INTEGRITY THREAT FLAGGED</span>
              </span>
            )}
          </div>
        </div>

        {/* Input Switch Toggles (7 cols) */}
        <div className="md:col-span-7 bg-white p-6 rounded-3xl border border-sand shadow-sm space-y-6 text-left flex flex-col justify-between">
          <div>
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate mb-6">Integrity Check Switches (Demo Controller)</h3>

            <div className="space-y-4">
              
              {/* VPN Toggle */}
              <div className="flex justify-between items-center py-2 border-b border-sand/40">
                <div className="flex items-center space-x-3">
                  <Fingerprint className="w-5 h-5 text-premium-gold" />
                  <div>
                    <label className="text-xs font-bold text-navy block">Residential ISP Proxy Check</label>
                    <span className="text-[10px] text-slate block">Flags commercial VPNs and data centers.</span>
                  </div>
                </div>
                {/* Switch inputs */}
                <button
                  onClick={() => setVpnActive(!vpnActive)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                    vpnActive ? "bg-red-500" : "bg-sand"
                  }`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                    vpnActive ? "translate-x-6" : "translate-x-0"
                  }`} />
                </button>
              </div>

              {/* Emulator Toggle */}
              <div className="flex justify-between items-center py-2 border-b border-sand/40">
                <div className="flex items-center space-x-3">
                  <Cpu className="w-5 h-5 text-premium-gold" />
                  <div>
                    <label className="text-xs font-bold text-navy block">Anti-Emulator virtual hardware sensors</label>
                    <span className="text-[10px] text-slate block">Blocks virtual machines and simulated phones.</span>
                  </div>
                </div>
                <button
                  onClick={() => setEmulatorDetected(!emulatorDetected)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                    emulatorDetected ? "bg-red-500" : "bg-sand"
                  }`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                    emulatorDetected ? "translate-x-6" : "translate-x-0"
                  }`} />
                </button>
              </div>

              {/* Device Verification */}
              <div className="flex justify-between items-center py-2">
                <div className="flex items-center space-x-3">
                  <Smartphone className="w-5 h-5 text-premium-gold" />
                  <div>
                    <label className="text-xs font-bold text-navy block">Hardware Fingerprint Handshake</label>
                    <span className="text-[10px] text-slate block">Verifies secure cryptographic cookies.</span>
                  </div>
                </div>
                <button
                  onClick={() => setDeviceVerified(!deviceVerified)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                    deviceVerified ? "bg-premium-green" : "bg-red-500"
                  }`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                    deviceVerified ? "translate-x-6" : "translate-x-0"
                  }`} />
                </button>
              </div>

            </div>
          </div>

          <div className="text-[9px] text-slate italic border-t border-sand pt-4 mt-6">
            Toggling these controls will dynamically recalculate your platform credibility ratings and update dashboards.
          </div>
        </div>

      </div>

      {/* 3. System Diagnostic scanner */}
      <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm text-left">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-premium-gold" />
            <h3 className="text-sm font-bold text-navy">Integrity Diagnostic Logs</h3>
          </div>
          <button
            onClick={runDiagnostics}
            disabled={isScanning}
            className="px-4 py-2 bg-navy disabled:bg-slate/30 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-navy/95 border border-premium-gold/30 transition-all flex items-center space-x-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? "animate-spin" : ""}`} />
            <span>{isScanning ? "Scanning..." : "Execute Integrity Check"}</span>
          </button>
        </div>

        {/* Scan Diagnostics list output */}
        <div className="p-4 bg-cream border border-sand rounded-2xl min-h-[140px] font-mono text-[10px] text-navy space-y-1.5 select-none">
          {scanSteps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex items-center space-x-2 ${
                idx === 5 
                  ? "text-premium-green font-bold pt-2 border-t border-sand/40" 
                  : "text-slate"
              }`}
            >
              <span>{idx === 5 ? "✓" : "▶"}</span>
              <span>{step}</span>
            </motion.div>
          ))}
          {scanSteps.length === 0 && (
            <div className="text-slate flex items-center justify-center h-28 italic font-sans text-xs">
              Click "Execute Integrity Check" to run secure diagnostics.
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
