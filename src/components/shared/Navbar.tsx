"use client";

import React, { useState } from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  Bell, 
  Coins, 
  Menu, 
  User, 
  LogOut, 
  ShieldAlert, 
  Clock, 
  Sparkles, 
  ArrowRight,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar: React.FC<{ onToggleSidebar?: () => void }> = ({ onToggleSidebar }) => {
  const { points, activeTab, setActiveTab, vpnActive, securityScore } = useDemo();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const notifications = [
    { id: 1, title: "Survey Approved", desc: "Your Retail Habits survey was approved (+450 pts)", time: "2h ago", unread: true },
    { id: 2, title: "Daily Bonus Ready", desc: "Claim your daily spin for today!", time: "5h ago", unread: true },
    { id: 3, title: "Voucher Purchased", desc: "Hollywoodbets R50 voucher code ready in wallet", time: "1d ago", unread: false },
  ];

  const handleEnterDashboard = () => {
    setActiveTab("dashboard");
  };

  const isLanding = activeTab === "landing";
  const randsValue = (points / 100).toFixed(2);

  return (
    <header className="sticky top-0 z-[50] w-full border-b border-sand bg-white/80 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-6 lg:px-8">
        
        {/* Left Side: Brand Logo */}
        <div className="flex items-center space-x-6">
          {!isLanding && onToggleSidebar && (
            <button 
              onClick={onToggleSidebar}
              className="lg:hidden text-navy hover:bg-cream p-1.5 rounded-lg transition-colors mr-1"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <div 
            onClick={() => setActiveTab("landing")}
            className="flex items-center space-x-2 cursor-pointer select-none group"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-navy text-white group-hover:bg-premium-gold transition-colors">
              <Clock className="w-4 h-4 text-white" />
            </div>
            <span className="font-extrabold tracking-tight text-xl text-navy">
              CLOCK<span className="text-premium-gold">-</span>IT
            </span>
          </div>

          {/* Landing page secondary navigation links */}
          {isLanding && (
            <nav className="hidden md:flex space-x-6 text-sm font-medium text-slate">
              <a href="#features" className="hover:text-navy transition-colors">Features</a>
              <a href="#simulator" className="hover:text-navy transition-colors">Earnings Simulator</a>
              <a href="#rewards" className="hover:text-navy transition-colors">Vouchers</a>
              <a href="#security-preview" className="hover:text-navy transition-colors">Security</a>
              <a href="#faq" className="hover:text-navy transition-colors">FAQ</a>
            </nav>
          )}
        </div>

        {/* Right Side: Quick Info / User settings */}
        <div className="flex items-center space-x-4">
          
          {/* VPN Alert Banner in Navbar */}
          {vpnActive && !isLanding && (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={() => setActiveTab("security")}
              className="hidden md:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-semibold cursor-pointer hover:bg-red-100 transition-colors animate-pulse"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>VPN Detected (Score: {securityScore}%)</span>
            </motion.div>
          )}

          {isLanding ? (
            /* Public Landing Action Buttons */
            <div className="flex items-center space-x-3">
              <button 
                onClick={handleEnterDashboard}
                className="hidden sm:inline-flex text-xs font-bold uppercase tracking-wider text-navy hover:text-premium-gold px-4 py-2 transition-colors cursor-pointer"
              >
                Log In
              </button>
              <button 
                onClick={handleEnterDashboard}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-navy hover:bg-navy/90 text-white text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 cursor-pointer border border-premium-gold/30"
              >
                <span>Launch App</span>
                <ArrowRight className="w-3.5 h-3.5 text-premium-gold" />
              </button>
            </div>
          ) : (
            /* Logged-In User Interface Metrics */
            <div className="flex items-center space-x-4">
              
              {/* Dynamic Points Balance Badge */}
              <motion.div 
                key={points}
                initial={{ scale: 0.95 }}
                animate={{ scale: [0.95, 1.05, 1] }}
                transition={{ duration: 0.3 }}
                onClick={() => setActiveTab("shop")}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-sand hover:bg-premium-gold/10 border border-premium-gold/20 cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-center w-5 h-5 rounded-full bg-premium-gold text-white">
                  <Coins className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-extrabold text-navy leading-tight tabular-nums">
                    {points.toLocaleString()} pts
                  </span>
                  <span className="text-[9px] font-bold text-premium-gold-dark leading-none">
                    R{randsValue} ZAR
                  </span>
                </div>
              </motion.div>

              {/* Notification Bell */}
              <div className="relative">
                <button 
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setShowProfileMenu(false);
                  }}
                  className="relative p-2 rounded-full border border-sand hover:bg-cream text-navy hover:text-premium-gold transition-all"
                >
                  <Bell className="w-4 h-4" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-premium-green rounded-full" />
                </button>

                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-80 rounded-xl border border-sand bg-white p-4 shadow-xl z-[100]"
                    >
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-navy">Notifications</h4>
                        <span className="text-[10px] text-premium-gold-dark font-semibold">Mark all read</span>
                      </div>
                      <div className="space-y-3 max-h-60 overflow-y-auto">
                        {notifications.map((notif) => (
                          <div 
                            key={notif.id} 
                            className={`p-2.5 rounded-lg border text-left transition-all ${
                              notif.unread ? "bg-cream/40 border-premium-gold/10" : "bg-white border-transparent"
                            }`}
                          >
                            <div className="flex justify-between items-start mb-0.5">
                              <span className="text-xs font-bold text-navy">{notif.title}</span>
                              <span className="text-[9px] text-slate">{notif.time}</span>
                            </div>
                            <p className="text-[11px] text-slate">{notif.desc}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* User Profile Trigger */}
              <div className="relative">
                <button 
                  onClick={() => {
                    setShowProfileMenu(!showProfileMenu);
                    setShowNotifications(false);
                  }}
                  className="flex items-center space-x-2 p-1.5 rounded-full border border-sand hover:bg-cream text-navy transition-all"
                >
                  <div className="w-6 h-6 rounded-full bg-navy text-white flex items-center justify-center font-bold text-xs">
                    T
                  </div>
                </button>

                <AnimatePresence>
                  {showProfileMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-56 rounded-xl border border-sand bg-white p-2 shadow-xl z-[100]"
                    >
                      <div className="px-3 py-2 border-b border-sand text-left">
                        <p className="text-xs font-bold text-navy">Tau Mbeki</p>
                        <p className="text-[10px] text-slate">tau.mbeki@example.co.za</p>
                      </div>
                      <div className="py-1">
                        <button
                          onClick={() => {
                            setActiveTab("profile");
                            setShowProfileMenu(false);
                          }}
                          className="w-full flex items-center space-x-2 px-3 py-2 text-left text-xs text-navy hover:bg-cream rounded-md transition-colors"
                        >
                          <User className="w-3.5 h-3.5 text-slate" />
                          <span>My Profile</span>
                        </button>
                        <button
                          onClick={() => {
                            setActiveTab("security");
                            setShowProfileMenu(false);
                          }}
                          className="w-full flex items-center space-x-2 px-3 py-2 text-left text-xs text-navy hover:bg-cream rounded-md transition-colors"
                        >
                          <ShieldAlert className="w-3.5 h-3.5 text-slate" />
                          <span>Security Dashboard</span>
                        </button>
                        <button
                          onClick={() => {
                            setActiveTab("landing");
                            setShowProfileMenu(false);
                          }}
                          className="w-full flex items-center space-x-2 px-3 py-2 text-left text-xs text-red-600 hover:bg-red-50 rounded-md transition-colors"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Log Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          )}

        </div>
      </div>
    </header>
  );
};
