"use client";

import React, { useState } from "react";
import { useDemo } from "@/context/DemoContext";
import { 
  Users, 
  Coins, 
  ShieldAlert, 
  Activity, 
  UserCheck, 
  RefreshCw, 
  Trash2, 
  CheckCircle,
  FileText,
  Search,
  Check,
  AlertOctagon,
  Key
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const AdminPage: React.FC = () => {
  const { vpnActive, securityScore } = useDemo();
  const [usersSearch, setUsersSearch] = useState("");
  const [usersList, setUsersList] = useState([
    { id: "u-1", name: "Tau Mbeki", email: "tau.mbeki@example.co.za", points: 4850, level: 4, status: "Active", joined: "2026-06-01" },
    { id: "u-2", name: "Lerato Molefe", email: "lerato.m@example.co.za", points: 12400, level: 7, status: "Active", joined: "2026-06-12" },
    { id: "u-3", name: "Liam de Kock", email: "liam.dekock@example.com", points: 8400, level: 3, status: "Active", joined: "2026-06-18" },
    { id: "u-4", name: "Amara Kunene", email: "amara.k@example.org", points: 3100, level: 2, status: "Suspended", joined: "2026-06-20" },
    { id: "u-5", name: "Sibusiso Mandela", email: "sibu.mandela@example.co.za", points: 12500, level: 5, status: "Active", joined: "2026-06-15" }
  ]);

  const [fraudLogs, setFraudLogs] = useState([
    { id: "f-1", user: "Amara Kunene", email: "amara.k@example.org", reason: "Multiple account emulator signature signature match", time: "10 mins ago", status: "Flagged" },
    { id: "f-2", user: "Tau Mbeki (You)", email: "tau.mbeki@example.co.za", reason: "VPN network signature detected during checkout simulation", time: vpnActive ? "Just now" : "3 hours ago", status: vpnActive ? "Flagged" : "Resolved" }
  ]);

  const [vouchersStock, setVouchersStock] = useState([
    { brand: "Hollywoodbets", denomination: 50, inStock: 142, redeemed: 924 },
    { brand: "Betway", denomination: 100, inStock: 85, redeemed: 612 },
    { brand: "Easybet", denomination: 50, inStock: 64, redeemed: 384 },
    { brand: "OTT Voucher", denomination: 20, inStock: 220, redeemed: 1450 }
  ]);

  // Handle user deletion simulation
  const handleDeleteUser = (id: string) => {
    setUsersList(prev => prev.filter(u => u.id !== id));
  };

  // Handle user suspension toggle
  const handleToggleSuspend = (id: string) => {
    setUsersList(prev => prev.map(u => {
      if (u.id === id) {
        const nextStatus = u.status === "Active" ? "Suspended" : "Active";
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  // Filter users
  const filteredUsers = usersList.filter(u => 
    u.name.toLowerCase().includes(usersSearch.toLowerCase()) || 
    u.email.toLowerCase().includes(usersSearch.toLowerCase())
  );

  return (
    <div className="space-y-6 text-left max-w-6xl mx-auto px-1 py-2 font-sans">
      
      {/* 1. Header banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
            Enterprise Admin Control Panel
          </h2>
          <p className="text-xs text-slate font-medium">
            Review live system health, user databases, fraud logs, and voucher vault reserves.
          </p>
        </div>

        <button 
          onClick={() => {
            // refresh data simulation
            setUsersList([...usersList]);
          }}
          className="self-start inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border border-sand hover:bg-cream text-navy transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 text-slate" />
          <span>Sync Database</span>
        </button>
      </div>

      {/* 2. Admin System Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Users */}
        <div className="premium-card p-5 rounded-2xl bg-white border border-sand shadow-sm text-left">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate">Total Registered</span>
            <Users className="w-4 h-4 text-premium-gold" />
          </div>
          <div className="text-3xl font-extrabold text-navy">84,212</div>
          <p className="text-[10px] text-slate font-semibold mt-1">+142 new registrations today</p>
        </div>

        {/* Total Points Issued */}
        <div className="premium-card p-5 rounded-2xl bg-white border border-sand shadow-sm text-left">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate">Points Outflow</span>
            <Coins className="w-4 h-4 text-premium-green" />
          </div>
          <div className="text-3xl font-extrabold text-navy">42.8M</div>
          <p className="text-[10px] text-slate font-semibold mt-1">R428,950 total paid value</p>
        </div>

        {/* Security fraud Score */}
        <div className="premium-card p-5 rounded-2xl bg-white border border-sand shadow-sm text-left">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate">Integrity Score</span>
            <ShieldAlert className="w-4 h-4 text-red-600" />
          </div>
          <div className="text-3xl font-extrabold text-navy">{vpnActive ? "75%" : "99.8%"}</div>
          <p className="text-[10px] text-slate font-semibold mt-1">
            {vpnActive ? "1 proxy sensor active" : "0 high-threat events active"}
          </p>
        </div>

        {/* System Health */}
        <div className="premium-card p-5 rounded-2xl bg-white border border-sand shadow-sm text-left">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate">System Health</span>
            <Activity className="w-4 h-4 text-premium-green" />
          </div>
          <div className="text-3xl font-extrabold text-navy">99.98%</div>
          <p className="text-[10px] text-slate font-semibold mt-1">APIs connecting operational</p>
        </div>

      </div>

      {/* 3. Main content splits */}
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* User database management (7 columns) */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-sand shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h3 className="text-sm font-bold text-navy">User Inventory Registry</h3>
                <p className="text-[10px] text-slate font-medium">Verify points assets and session status</p>
              </div>

              <div className="relative w-full sm:w-56">
                <Search className="absolute left-3 top-2 w-4 h-4 text-slate" />
                <input
                  type="text"
                  placeholder="Search user..."
                  value={usersSearch}
                  onChange={(e) => setUsersSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 border border-sand text-xs rounded-lg focus:outline-none"
                />
              </div>
            </div>

            {/* Users Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-sand text-slate font-bold uppercase text-[9px] tracking-wider">
                    <th className="py-2.5">User</th>
                    <th className="py-2.5">Email</th>
                    <th className="py-2.5 text-right">Balance</th>
                    <th className="py-2.5 text-center">Status</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b border-sand/40 hover:bg-cream/20">
                      <td className="py-3 font-bold text-navy">{user.name}</td>
                      <td className="py-3 text-slate">{user.email}</td>
                      <td className="py-3 text-right font-semibold text-navy tabular-nums">{user.points.toLocaleString()} pts</td>
                      <td className="py-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          user.status === "Active" 
                            ? "bg-green-50 text-green-700 border border-green-200" 
                            : "bg-red-50 text-red-700 border border-red-200"
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 text-right space-x-1.5">
                        <button
                          onClick={() => handleToggleSuspend(user.id)}
                          className="px-2 py-1 text-[10px] uppercase font-bold border border-sand rounded hover:bg-cream cursor-pointer"
                        >
                          {user.status === "Active" ? "Suspend" : "Activate"}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Fraud protection logs and vouchers Stock (4 columns) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Fraud logs */}
          <div className="bg-white p-6 rounded-2xl border border-sand shadow-sm text-left">
            <h3 className="text-sm font-bold text-navy mb-4">Fraud Sensor Alerts</h3>
            
            <div className="space-y-4 max-h-52 overflow-y-auto">
              {fraudLogs.map((log) => (
                <div key={log.id} className="p-3 border border-sand rounded-xl text-xs space-y-1 bg-cream/35">
                  <div className="flex justify-between font-bold text-navy">
                    <span>{log.user}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded font-extrabold ${
                      log.status === "Flagged" 
                        ? "bg-red-100 text-red-700 border border-red-200" 
                        : "bg-green-100 text-green-700 border border-green-200"
                    }`}>
                      {log.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate font-medium">{log.reason}</p>
                  <span className="text-[9px] text-slate block pt-1 border-t border-sand/30">{log.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Vouchers Stock */}
          <div className="bg-white p-6 rounded-2xl border border-sand shadow-sm text-left">
            <h3 className="text-sm font-bold text-navy mb-4">Digital Voucher Reserves</h3>
            
            <div className="space-y-3">
              {vouchersStock.map((v, i) => (
                <div key={i} className="flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-navy">{v.brand}</span>
                    <span className="text-[10px] text-slate block">R{v.denomination} face value</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold text-navy block tabular-nums">{v.inStock} PINs</span>
                    <span className="text-[9px] text-slate uppercase">Reserve safe</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
