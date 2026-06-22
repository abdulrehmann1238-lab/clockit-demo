"use client";

import React, { useState, useEffect } from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  ArrowRight, 
  Coins, 
  Sparkles, 
  Gift, 
  ShieldCheck, 
  Flame, 
  Users2, 
  ChevronDown, 
  Star,
  CheckCircle2,
  DollarSign,
  Clock
} from "lucide-react";
import { motion } from "framer-motion";

export const LandingPage: React.FC = () => {
  const { setActiveTab } = useDemo();
  
  // Earnings simulator state
  const [taskType, setTaskType] = useState<"surveys" | "installs" | "videos" | "all">("surveys");
  const [hours, setHours] = useState(2);
  const [simulatedEarnings, setSimulatedEarnings] = useState(0);

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Recalculate simulator earnings
  useEffect(() => {
    let ratePerHour = 35; // R35/hr for surveys
    if (taskType === "installs") ratePerHour = 55; // R55/hr for app installs
    if (taskType === "videos") ratePerHour = 15; // R15/hr for videos
    if (taskType === "all") ratePerHour = 40; // R40/hr mixed

    setSimulatedEarnings(hours * ratePerHour * 30); // 30 days projection
  }, [taskType, hours]);

  const faqData = [
    {
      q: "What is Clock-It and how does it work?",
      a: "Clock-It is a premium rewards platform designed for South Africans. You earn points by completing microtasks, surveys, watching selected video campaigns, and testing mobile apps. These points can be redeemed instantly for digital betting vouchers (Hollywoodbets, Betway, Easybet), shopping cards, or mobile data vouchers."
    },
    {
      q: "What is the conversion rate for points?",
      a: "Our conversion rate is incredibly simple: 100 Points = R1.00 ZAR. There are no hidden fees or dynamic scaling. If a voucher costs 5,000 points, you can buy it as soon as your balance reaches 5,000 points."
    },
    {
      q: "How fast do I receive my vouchers?",
      a: "Instantly. As soon as you hit redeem on Hollywoodbets, Betway, or Easybet vouchers, the voucher PIN is generated and displayed on your screen, sent via SMS, and saved in your secure wallet history."
    },
    {
      q: "Does Clock-It block VPNs and fraudulent activities?",
      a: "Yes. To protect our research partners and advertiser budgets, Clock-It utilizes a state-of-the-art Security Center. We automatically detect VPNs, proxy servers, emulators, and botting behaviors. High integrity ratings earn access to higher-paying surveys."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-cream text-navy selection:bg-sky-blue selection:text-navy">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24 border-b border-sand bg-white">
        {/* Soft background light */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-blue/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-premium-gold/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
          {/* Tag */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-sand border border-premium-gold/20 rounded-full px-4 py-1.5 mb-6 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-premium-gold" />
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-premium-gold-dark">
              South Africa's Elite Rewards Protocol
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-navy max-w-4xl mx-auto leading-tight"
          >
            Your time has a market value. <br className="hidden md:inline" />
            <span className="text-gold-gradient">Clock it, cash it out.</span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-slate max-w-2xl mx-auto leading-relaxed"
          >
            Experience a premium, high-integrity Get-Paid-To platform tailored for South Africa. Real cash rewards, instant payouts, and zero compromises.
          </motion.p>

          {/* Call to Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4"
          >
            <button 
              onClick={() => setActiveTab("dashboard")}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-full bg-navy text-white text-xs font-bold uppercase tracking-wider hover:bg-navy/90 active:scale-95 transition-all shadow-lg hover:shadow-xl cursor-pointer border border-premium-gold/30"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4 text-premium-gold" />
            </button>
            <a 
              href="#simulator"
              className="w-full sm:w-auto inline-flex items-center justify-center py-4 px-8 text-xs font-bold uppercase tracking-wider text-navy hover:text-premium-gold transition-colors"
            >
              Calculate Earnings
            </a>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="mt-16 pt-8 border-t border-sand grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            <div className="flex flex-col items-center">
              <span className="text-2xl font-extrabold text-navy">R428,950+</span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate mt-1">Paid to Date</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-extrabold text-navy">Instant</span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate mt-1">Voucher PIN Delivery</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-extrabold text-navy">84,200+</span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate mt-1">Active Accounts</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-extrabold text-navy">99.8%</span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate mt-1">Fraud Mitigation Score</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. Interactive Earnings Simulator */}
      <section id="simulator" className="py-20 bg-cream border-b border-sand">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy">
              Estimate Your Monthly Yield
            </h2>
            <p className="mt-4 text-sm text-slate">
              Adjust your daily commitment and task preference to project your payouts.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-stretch">
            {/* Left Box: Controls */}
            <div className="md:col-span-7 bg-white p-8 rounded-2xl border border-sand shadow-sm flex flex-col justify-between text-left">
              <div>
                <h3 className="text-xs uppercase font-extrabold tracking-wider text-premium-gold-dark mb-6">
                  Simulation Settings
                </h3>

                {/* Task category Selector */}
                <div className="mb-8">
                  <label className="text-xs font-bold uppercase text-navy block mb-3">Task Specialization</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: "surveys", label: "Surveys (R35/hr)" },
                      { id: "installs", label: "Apps (R55/hr)" },
                      { id: "videos", label: "Videos (R15/hr)" },
                      { id: "all", label: "Mixed (R40/hr)" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setTaskType(item.id as any)}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold border text-center transition-all ${
                          taskType === item.id 
                            ? "bg-navy border-navy text-white shadow-sm" 
                            : "bg-cream border-transparent text-navy hover:bg-sand"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Slider */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-xs font-bold uppercase text-navy">Hours Committed Per Day</label>
                    <span className="text-sm font-extrabold text-navy">{hours} {hours === 1 ? "Hour" : "Hours"}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="8"
                    value={hours}
                    onChange={(e) => setHours(Number(e.target.value))}
                    className="w-full h-1 bg-sand rounded-lg appearance-none cursor-pointer accent-premium-gold"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-slate mt-2">
                    <span>1 Hr</span>
                    <span>4 Hrs</span>
                    <span>8 Hrs</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-sand text-xs text-slate">
                *Projections are calculated based on average task yield completions and assumes consistent streak multiplier tiers.
              </div>
            </div>

            {/* Right Box: Yield */}
            <div className="md:col-span-5 bg-navy text-white p-8 rounded-2xl border border-navy shadow-lg flex flex-col justify-between text-left relative overflow-hidden">
              {/* Decorative circle */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-premium-gold/10 rounded-full" />
              
              <div>
                <h3 className="text-xs uppercase font-extrabold tracking-wider text-premium-gold mb-6">
                  Projected Monthly Yield
                </h3>

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate/80 tracking-wider">Estimated Payout</span>
                    <div className="text-5xl font-extrabold tracking-tight mt-1 flex items-baseline">
                      <span className="text-premium-gold text-3xl font-bold mr-1">R</span>
                      <span className="tabular-nums font-black">{simulatedEarnings.toLocaleString()}</span>
                      <span className="text-xs font-medium text-slate ml-2">/ month</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate/80 tracking-wider">Points Equivalent</span>
                    <p className="text-lg font-bold text-sky-blue mt-1 tabular-nums">
                      {(simulatedEarnings * 100).toLocaleString()} Points
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 space-y-3">
                <div className="flex items-center space-x-2 text-xs font-semibold text-sky-blue">
                  <CheckCircle2 className="w-4 h-4 text-premium-gold flex-shrink-0" />
                  <span>Sufficient for {(simulatedEarnings / 50).toFixed(0)}x R50 Hollywoodbets Vouchers</span>
                </div>
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className="w-full py-3 bg-premium-gold hover:bg-premium-gold/90 text-navy text-xs font-bold uppercase tracking-wider rounded-xl transition-colors active:scale-98 shadow-sm flex items-center justify-center space-x-2"
                >
                  <span>Start Redeeming</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Platform Capabilities */}
      <section id="features" className="py-20 bg-white border-b border-sand text-left">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-premium-gold">
              Ecosystem Mechanics
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy mt-2">
              Why Clock-It feels completely different
            </h2>
            <p className="mt-4 text-sm text-slate">
              We stripped away the clutter, neon overlays, and delayed payments associated with traditional GPT sites to bring you an enterprise-grade financial demo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="premium-card p-8 rounded-2xl">
              <div className="w-10 h-10 rounded-lg bg-cream border border-sand flex items-center justify-center text-premium-gold mb-6">
                <Coins className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy mb-3">Instant Conversion Mechanics</h3>
              <p className="text-xs leading-relaxed text-slate">
                100 points matches exactly R1.00 ZAR. Track your balance in local currency at any second. Redeem instantly with zero waiting windows.
              </p>
            </div>

            <div className="premium-card p-8 rounded-2xl">
              <div className="w-10 h-10 rounded-lg bg-cream border border-sand flex items-center justify-center text-premium-gold mb-6">
                <Gift className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy mb-3">South African Voucher Portal</h3>
              <p className="text-xs leading-relaxed text-slate">
                Fully functional checkout system for Hollywoodbets, Betway, Easybet, and OTT vouchers. PINs are delivered instantly upon approval.
              </p>
            </div>

            <div className="premium-card p-8 rounded-2xl">
              <div className="w-10 h-10 rounded-lg bg-cream border border-sand flex items-center justify-center text-premium-gold mb-6">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy mb-3">Security Center Dashboard</h3>
              <p className="text-xs leading-relaxed text-slate">
                Proactively monitor integrity. Simulated VPN diagnostics, device spoof filters, and fraud checks that secure advertiser integration.
              </p>
            </div>

            <div className="premium-card p-8 rounded-2xl">
              <div className="w-10 h-10 rounded-lg bg-cream border border-sand flex items-center justify-center text-premium-gold mb-6">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy mb-3">Gamification Check-ins</h3>
              <p className="text-xs leading-relaxed text-slate">
                Keep the momentum active. A built-in 7-day and 30-day streak tracker that boosts multiplier payouts as you remain consistent.
              </p>
            </div>

            <div className="premium-card p-8 rounded-2xl">
              <div className="w-10 h-10 rounded-lg bg-cream border border-sand flex items-center justify-center text-premium-gold mb-6">
                <Users2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy mb-3">Referral Commission Sliders</h3>
              <p className="text-xs leading-relaxed text-slate">
                Invite friends and capture lifetime percentage overrides. Leverage our commission calculator to project growth and passive cash flows.
              </p>
            </div>

            <div className="premium-card p-8 rounded-2xl">
              <div className="w-10 h-10 rounded-lg bg-cream border border-sand flex items-center justify-center text-premium-gold mb-6">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy mb-3">High-Yield Offerwalls</h3>
              <p className="text-xs leading-relaxed text-slate">
                Mocks of leading routers including CPX, CINT, and Lootably. Designed layout mimics a multi-million dollar microtask system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Testimonials */}
      <section className="py-20 bg-cream border-b border-sand text-left">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-premium-gold">
              Member Case Studies
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy mt-2">
              Endorsed by South African Earners
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "The instant Betway redemption is phenomenal. With other sites, I had to wait weeks. Clock-It gives me the PIN code inside the dashboard in under 3 seconds.",
                name: "Lerato M.",
                loc: "Johannesburg",
                stars: 5
              },
              {
                text: "The design is extremely premium and clean. No spam advertisements or laggy pages. Running the simulator showed me how to optimize my hours to get my daily streak bonuses.",
                name: "Sipho K.",
                loc: "Durban",
                stars: 5
              },
              {
                text: "I run the referral system and commission slider. I have invited 12 classmates and now earn passive points every time they complete survey tasks. Highly recommend.",
                name: "Amara N.",
                loc: "Cape Town",
                stars: 5
              }
            ].map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-sand shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex space-x-1 mb-4 text-premium-gold">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-slate italic leading-relaxed">"{t.text}"</p>
                </div>
                <div className="mt-6 pt-4 border-t border-sand flex justify-between items-center text-xs">
                  <span className="font-bold text-navy">{t.name}</span>
                  <span className="text-slate font-medium">{t.loc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs */}
      <section id="faq" className="py-20 bg-white border-b border-sand text-left">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-premium-gold">
              Inquiries
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="border border-sand rounded-xl overflow-hidden transition-all bg-cream/20"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center p-5 text-left font-bold text-navy hover:bg-cream/40 transition-colors"
                  >
                    <span className="text-xs sm:text-sm uppercase tracking-wide">{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[300px] border-t border-sand" : "max-h-0"}`}>
                    <p className="p-5 text-xs text-slate leading-relaxed bg-white">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="bg-navy text-white py-16 text-left">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-12 pb-12 border-b border-slate/20">
            <div className="md:col-span-5">
              <div className="flex items-center space-x-2 mb-4 select-none">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white text-navy font-bold">
                  <Clock className="w-4 h-4 text-navy" />
                </div>
                <span className="font-extrabold tracking-tight text-xl text-white">
                  CLOCK<span className="text-premium-gold">-</span>IT
                </span>
              </div>
              <p className="text-xs text-slate leading-relaxed max-w-sm">
                South Africa's premier investor-grade GPT rewards mock prototype. Designed for high fidelity testing and platform layout evaluation.
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h5 className="text-[10px] uppercase tracking-widest font-bold text-premium-gold mb-4">Integrations</h5>
                <ul className="space-y-2 text-xs text-slate">
                  <li>CPX Research</li>
                  <li>Lootably Offerwall</li>
                  <li>Ayet Studios</li>
                  <li>CINT Survey Panel</li>
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] uppercase tracking-widest font-bold text-premium-gold mb-4">Voucher Partners</h5>
                <ul className="space-y-2 text-xs text-slate">
                  <li>Hollywoodbets</li>
                  <li>Betway Cashout</li>
                  <li>Easybet Voucher</li>
                  <li>OTT Voucher SA</li>
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] uppercase tracking-widest font-bold text-premium-gold mb-4">Mock Dashboard</h5>
                <ul className="space-y-2 text-xs text-slate cursor-pointer">
                  <li onClick={() => setActiveTab("dashboard")}>Check Streak</li>
                  <li onClick={() => setActiveTab("lucky-wheel")}>Spin the Wheel</li>
                  <li onClick={() => setActiveTab("security")}>Fraud Center</li>
                  <li onClick={() => setActiveTab("admin")}>Admin Console</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate">
            <span>© 2026 Clock-It. Private Investor Demo. All rights reserved.</span>
            <div className="flex space-x-6 mt-4 sm:mt-0 font-semibold uppercase tracking-wider">
              <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
              <span className="hover:text-white transition-colors cursor-pointer">Privacy Protocol</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};
