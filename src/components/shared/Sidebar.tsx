"use client";

import React from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  LayoutDashboard, 
  CheckSquare, 
  Tv, 
  Users2, 
  ShoppingBag, 
  ShieldAlert, 
  Trophy, 
  Award, 
  User, 
  Lock, 
  Flame, 
  Dices,
  ArrowRight,
  Eye,
  X
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { activeTab, setActiveTab } = useDemo();

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    onClose(); // Close mobile sidebar on navigation
  };

  const menuSections = [
    {
      title: "Core Portal",
      items: [
        { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
        { id: "tasks", label: "Tasks Center", icon: CheckSquare },
        { id: "offerwalls", label: "Offerwalls", icon: Eye },
      ]
    },
    {
      title: "Gamification",
      items: [
        { id: "check-in", label: "Daily Streak", icon: Flame },
        { id: "lucky-wheel", label: "Lucky Wheel", icon: Dices },
        { id: "videos", label: "Watch & Earn", icon: Tv },
      ]
    },
    {
      title: "Finance & Social",
      items: [
        { id: "shop", label: "Voucher Store", icon: ShoppingBag },
        { id: "checkout", label: "Redeem Engine", icon: ArrowRight },
        { id: "referrals", label: "Referrals System", icon: Users2 },
      ]
    },
    {
      title: "Trust & Growth",
      items: [
        { id: "security", label: "Security Hub", icon: ShieldAlert },
        { id: "leaderboards", label: "Leaderboards", icon: Trophy },
        { id: "achievements", label: "Achievements", icon: Award },
        { id: "profile", label: "My Profile", icon: User },
      ]
    },
    {
      title: "Enterprise",
      items: [
        { id: "admin", label: "Admin Panel", icon: Lock },
      ]
    }
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 z-40 bg-navy/20 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Main Sidebar Panel */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 border-r border-sand bg-white px-4 py-6 transition-transform duration-300 ease-in-out lg:sticky lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile Close Button */}
        <div className="flex justify-end lg:hidden mb-4">
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-cream text-slate"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Mini Card in Sidebar */}
        <div className="mb-6 p-3 rounded-xl bg-cream border border-sand flex items-center space-x-3 text-left">
          <div className="w-10 h-10 rounded-full bg-navy text-premium-gold flex items-center justify-center font-extrabold text-sm border border-premium-gold/30 shadow-sm">
            TM
          </div>
          <div>
            <h4 className="text-xs font-bold text-navy leading-none mb-0.5">Tau Mbeki</h4>
            <span className="text-[10px] font-semibold text-premium-gold-dark uppercase tracking-wider">Level 4 Earner</span>
          </div>
        </div>

        {/* Navigation Groups */}
        <nav className="space-y-6 overflow-y-auto max-h-[calc(100vh-160px)] pr-1">
          {menuSections.map((section, idx) => (
            <div key={idx} className="space-y-1 text-left">
              <h5 className="px-3 text-[10px] uppercase font-bold tracking-widest text-slate">
                {section.title}
              </h5>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg text-xs font-semibold tracking-wide transition-all ${
                        isActive 
                          ? "bg-navy text-white shadow-sm border border-navy"
                          : "text-navy hover:bg-cream border border-transparent hover:text-premium-gold-dark"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? "text-premium-gold" : "text-slate"}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};
