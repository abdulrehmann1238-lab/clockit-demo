"use client";

import React, { useState, useEffect } from "react";
import { useDemo, Voucher } from "@/context/DemoContext";
import { 
  ArrowRight, 
  Coins, 
  ShieldCheck, 
  ShieldAlert,
  Loader2, 
  CheckCircle,
  XCircle,
  FileText,
  Clock,
  ArrowLeft
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export const CheckoutPage: React.FC = () => {
  const { points, addVoucher, vpnActive, securityScore } = useDemo();
  const [step, setStep] = useState<"select" | "review" | "processing" | "success" | "blocked">("select");
  const [selectedBrand, setSelectedBrand] = useState<Voucher["brand"]>("Hollywoodbets");
  const [selectedValue, setSelectedValue] = useState<number>(50);
  const [selectedCost, setSelectedCost] = useState<number>(5000);
  const [voucherPinResult, setVoucherPinResult] = useState<{ code: string; pin: string } | null>(null);

  // Check if we have pre-populated checkout choices in Session Storage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const b = sessionStorage.getItem("checkout_brand");
      const v = sessionStorage.getItem("checkout_value");
      const c = sessionStorage.getItem("checkout_points");
      
      if (b && v && c) {
        setSelectedBrand(b as Voucher["brand"]);
        setSelectedValue(Number(v));
        setSelectedCost(Number(c));
        setStep("review");
        
        // Clean session storage
        sessionStorage.removeItem("checkout_brand");
        sessionStorage.removeItem("checkout_value");
        sessionStorage.removeItem("checkout_points");
      }
    }
  }, []);

  const handleValueChange = (val: number) => {
    setSelectedValue(val);
    setSelectedCost(val * 100);
  };

  const handleStartProcessing = () => {
    setStep("processing");

    setTimeout(() => {
      // If VPN is active, we simulate fraud protection BLOCK
      if (vpnActive) {
        setStep("blocked");
        return;
      }

      // Add to digital wallet
      addVoucher(selectedBrand, selectedValue);
      
      // Generate immediate code for receipt layout
      const randCode = `${selectedBrand.slice(0,2).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
      const randPin = `${Math.floor(1000 + Math.random() * 9000)}`;
      setVoucherPinResult({ code: randCode, pin: randPin });

      setStep("success");
      
      // Confetti burst
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#BFA26F", "#1A253C", "#2D7D5E"]
      });
    }, 2800); // 2.8 seconds processing check
  };

  const isAffordable = points >= selectedCost;

  return (
    <div className="space-y-6 text-left max-w-2xl mx-auto px-1 py-2 font-sans">
      
      {/* 1. Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
          Secure Redemption Engine
        </h2>
        <p className="text-xs text-slate font-medium">
          Convert your points to digital cash vouchers via our high-fidelity postback system.
        </p>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: Select Denomination */}
          {step === "select" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <h3 className="text-sm font-bold text-navy border-b border-sand pb-3">Redeemable Options</h3>

              {/* Brand Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-navy block">Select Voucher Brand</label>
                <div className="grid grid-cols-2 gap-3">
                  {(["Hollywoodbets", "Betway", "Easybet", "OTT Voucher"] as Voucher["brand"][]).map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all text-left ${
                        selectedBrand === brand 
                          ? "bg-navy/5 border-navy text-navy" 
                          : "bg-white border-sand text-slate hover:bg-cream"
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Value Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-navy block">Select Denomination</label>
                <div className="grid grid-cols-4 gap-2">
                  {[10, 20, 50, 100, 250].map((val) => (
                    <button
                      key={val}
                      onClick={() => handleValueChange(val)}
                      className={`p-2.5 rounded-lg border text-xs font-bold transition-all text-center ${
                        selectedValue === val 
                          ? "bg-premium-gold/15 border-premium-gold text-premium-gold-dark" 
                          : "bg-white border-sand text-slate hover:bg-cream"
                      }`}
                    >
                      R{val}
                    </button>
                  ))}
                </div>
              </div>

              {/* Transaction Cost Card */}
              <div className="p-4 bg-cream border border-sand rounded-2xl flex justify-between items-center text-xs">
                <div>
                  <span className="text-slate block font-semibold">Points Cost</span>
                  <span className="text-base font-black text-navy flex items-center mt-0.5">
                    <Coins className="w-4 h-4 text-premium-gold mr-1" />
                    {selectedCost.toLocaleString()} pts
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-slate block">Current Wallet</span>
                  <span className="text-xs font-bold text-navy">{points.toLocaleString()} pts</span>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={() => setStep("review")}
                disabled={!isAffordable}
                className="w-full py-4 bg-navy disabled:bg-slate/30 text-white text-xs font-bold uppercase tracking-wider rounded-2xl hover:bg-navy/95 border border-premium-gold/30 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>{isAffordable ? "Review Exchange" : "Insufficient Wallet Points"}</span>
                {isAffordable && <ArrowRight className="w-4 h-4 text-premium-gold" />}
              </button>
            </motion.div>
          )}

          {/* STEP 2: Review screen */}
          {step === "review" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-2 border-b border-sand pb-3">
                <button onClick={() => setStep("select")} className="p-1 rounded hover:bg-cream text-slate mr-1">
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <h3 className="text-sm font-bold text-navy">Review Order Summary</h3>
              </div>

              {/* Order breakdown */}
              <div className="space-y-3.5 text-xs text-navy">
                <div className="flex justify-between items-center py-2 border-b border-sand/40">
                  <span className="text-slate">Voucher Brand</span>
                  <span className="font-extrabold">{selectedBrand}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-sand/40">
                  <span className="text-slate">Denomination Value</span>
                  <span className="font-extrabold text-lg">R{selectedValue}.00 ZAR</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-sand/40">
                  <span className="text-slate">Deducted Points</span>
                  <span className="font-extrabold text-premium-green font-mono">{selectedCost.toLocaleString()} Points</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate">Remaining Points</span>
                  <span className="font-bold font-mono">{(points - selectedCost).toLocaleString()} pts</span>
                </div>
              </div>

              {/* Secure Trust indicators badge */}
              <div className="p-4 bg-green-50/50 border border-green-200/50 rounded-2xl flex items-start space-x-3 text-green-800 text-xs">
                <ShieldCheck className="w-5 h-5 text-premium-green flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Encrypted Security Tunnel Active:</span>
                  <p className="text-[10px] text-slate mt-0.5">
                    Integrity Rating: {securityScore}%. Emulators blocked, postback hooks verified, device signature matches.
                  </p>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={handleStartProcessing}
                className="w-full py-4 bg-navy text-white text-xs font-bold uppercase tracking-wider rounded-2xl hover:bg-navy/95 border border-premium-gold/30 transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-lg"
              >
                <span>Authorize secure redemption</span>
                <ArrowRight className="w-4 h-4 text-premium-gold" />
              </button>
            </motion.div>
          )}

          {/* STEP 3: Processing loading */}
          {step === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center justify-center text-center space-y-4"
            >
              <Loader2 className="w-12 h-12 text-premium-gold animate-spin" />
              <div>
                <h4 className="font-extrabold text-navy text-sm uppercase tracking-wider">Verifying transaction integrity...</h4>
                <p className="text-xs text-slate mt-1.5 max-w-xs mx-auto">Connecting to postback provider. Running VPN sensor scan diagnostics...</p>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Success Receipt */}
          {step === "success" && voucherPinResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6 text-center"
            >
              <div className="w-12 h-12 bg-premium-green/10 border border-premium-green/30 text-premium-green rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-6 h-6" />
              </div>

              <div>
                <h4 className="font-black text-navy text-lg">Order Processed Instantly!</h4>
                <p className="text-xs text-slate mt-1">Your secure pin voucher voucher is ready to be loaded.</p>
              </div>

              {/* Voucher Ticket Display */}
              <div className="bg-cream border border-premium-gold/30 p-5 rounded-2xl relative overflow-hidden max-w-sm mx-auto text-left font-mono">
                {/* Border notches */}
                <div className="absolute top-1/2 left-0 w-3 h-6 bg-white rounded-r-full transform -translate-y-1/2 border-r border-premium-gold/20" />
                <div className="absolute top-1/2 right-0 w-3 h-6 bg-white rounded-l-full transform -translate-y-1/2 border-l border-premium-gold/20" />

                <div className="flex justify-between items-center text-[10px] text-slate font-sans uppercase font-bold border-b border-dashed border-sand pb-3 mb-4">
                  <span>{selectedBrand}</span>
                  <span>R{selectedValue} Voucher</span>
                </div>

                <div className="space-y-3.5 text-xs text-navy">
                  <div>
                    <span className="text-[9px] font-sans text-slate block font-semibold mb-0.5">VOUCHER PIN CODE</span>
                    <b className="text-sm tracking-wider font-extrabold">{voucherPinResult.code}</b>
                  </div>
                  <div>
                    <span className="text-[9px] font-sans text-slate block font-semibold mb-0.5">SECURITY PIN</span>
                    <b className="text-sm tracking-wider font-extrabold">{voucherPinResult.pin}</b>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4 max-w-sm mx-auto">
                <button
                  onClick={() => setStep("select")}
                  className="w-full py-3 bg-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-navy/90 border border-premium-gold/30 transition-colors cursor-pointer"
                >
                  Make another exchange
                </button>
                <p className="text-[10px] text-slate font-medium">Voucher pins are persistently archived in your profile timeline ledger.</p>
              </div>
            </motion.div>
          )}

          {/* STEP 5: Blocked (VPN Fraud Alert) */}
          {step === "blocked" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="py-6 text-center space-y-6"
            >
              <div className="w-12 h-12 bg-red-100 border border-red-200 text-red-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                <ShieldAlert className="w-6 h-6" />
              </div>

              <div>
                <h4 className="font-black text-navy text-lg">Transaction Suspended</h4>
                <p className="text-xs text-slate mt-1 max-w-sm mx-auto">
                  Our integrity checks have halted this transaction due to a proxy connection.
                </p>
              </div>

              <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs rounded-2xl max-w-md mx-auto text-left space-y-2">
                <h5 className="font-bold flex items-center space-x-1.5 text-red-900">
                  <span>Sensor Log Code: SEC-VPN-BLOCK</span>
                </h5>
                <p className="text-[11px] text-slate leading-relaxed">
                  Redemption requires clean residential ISP connectivity. Please close all active proxy gateways or VPN clients and execute the integrity diagnostics scanner.
                </p>
              </div>

              <button
                onClick={() => setStep("select")}
                className="px-8 py-3 bg-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-navy/95 border border-premium-gold/30 transition-colors cursor-pointer"
              >
                Return to details
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
};
