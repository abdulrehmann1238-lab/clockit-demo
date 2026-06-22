"use client";

import React, { useState } from "react";
import { useDemo, Voucher } from "@/context/DemoContext";
import { 
  ShoppingBag, 
  Coins, 
  ArrowRight, 
  Search, 
  Sparkles, 
  HelpCircle,
  TrendingUp,
  Heart
} from "lucide-react";
import { motion } from "framer-motion";

interface ProductCard {
  id: string;
  brand: Voucher["brand"];
  value: number; // in Rands
  points: number;
  popular?: boolean;
}

export const ShopPage: React.FC = () => {
  const { points, setActiveTab } = useDemo();
  const [filterBrand, setFilterBrand] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const products: ProductCard[] = [
    { id: "p-1", brand: "Hollywoodbets", value: 10, points: 1000 },
    { id: "p-2", brand: "Hollywoodbets", value: 50, points: 5000, popular: true },
    { id: "p-3", brand: "Hollywoodbets", value: 100, points: 10000 },
    { id: "p-4", brand: "Hollywoodbets", value: 250, points: 25000 },
    { id: "p-5", brand: "Betway", value: 20, points: 2000 },
    { id: "p-6", brand: "Betway", value: 50, points: 5000, popular: true },
    { id: "p-7", brand: "Betway", value: 100, points: 10000 },
    { id: "p-8", brand: "Betway", value: 250, points: 25000 },
    { id: "p-9", brand: "Easybet", value: 20, points: 2000 },
    { id: "p-10", brand: "Easybet", value: 50, points: 5000 },
    { id: "p-11", brand: "Easybet", value: 100, points: 10000 },
    { id: "p-12", brand: "OTT Voucher", value: 10, points: 1000 },
    { id: "p-13", brand: "OTT Voucher", value: 50, points: 5000, popular: true },
    { id: "p-14", brand: "OTT Voucher", value: 100, points: 10000 },
  ];

  const brands = ["All", "Hollywoodbets", "Betway", "Easybet", "OTT Voucher"];

  const filteredProducts = products.filter((p) => {
    const matchesBrand = filterBrand === "All" || p.brand === filterBrand;
    const matchesSearch = p.brand.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          `R${p.value}`.includes(searchQuery);
    return matchesBrand && matchesSearch;
  });

  const handleCheckoutRedirect = (prod: ProductCard) => {
    // Save selection in session storage or local state
    if (typeof window !== "undefined") {
      sessionStorage.setItem("checkout_brand", prod.brand);
      sessionStorage.setItem("checkout_value", prod.value.toString());
      sessionStorage.setItem("checkout_points", prod.points.toString());
    }
    setActiveTab("checkout");
  };

  const getBrandLogoBg = (brand: Voucher["brand"]) => {
    if (brand === "Hollywoodbets") return "bg-purple-900 text-yellow-400";
    if (brand === "Betway") return "bg-black text-white";
    if (brand === "Easybet") return "bg-red-600 text-white";
    return "bg-cyan-700 text-white"; // OTT Voucher
  };

  return (
    <div className="space-y-6 text-left max-w-6xl mx-auto px-1 py-2 font-sans">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
            Voucher Exchange Store
          </h2>
          <p className="text-xs text-slate font-medium">
            Redeem accumulated points for instant digital betting and payment vouchers.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate" />
          <input
            type="text"
            placeholder="Search denomination or brand..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-sand bg-white text-xs rounded-xl focus:outline-none"
          />
        </div>
      </div>

      {/* 2. Brand Filters */}
      <div className="flex overflow-x-auto pb-1 space-x-1.5 scrollbar-thin">
        {brands.map((b) => (
          <button
            key={b}
            onClick={() => setFilterBrand(b)}
            className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all border ${
              filterBrand === b 
                ? "bg-navy border-navy text-white shadow-sm" 
                : "bg-white border-sand text-navy hover:bg-cream"
            }`}
          >
            {b}
          </button>
        ))}
      </div>

      {/* 3. Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts.map((prod) => {
          const isAffordable = points >= prod.points;
          return (
            <div 
              key={prod.id}
              className={`premium-card overflow-hidden bg-white border border-sand rounded-2xl p-4 flex flex-col justify-between relative ${
                prod.popular ? "border-premium-gold/30" : ""
              }`}
            >
              {prod.popular && (
                <span className="absolute top-2 right-2 bg-premium-gold/15 text-premium-gold-dark text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                  Popular
                </span>
              )}

              <div>
                {/* Simulated Brand Badge representation */}
                <div className={`w-full h-16 rounded-xl flex items-center justify-center font-black tracking-tighter text-sm mb-4 select-none ${getBrandLogoBg(prod.brand)}`}>
                  {prod.brand.toUpperCase()}
                </div>

                <div className="text-left mb-4">
                  <h4 className="text-xs text-slate font-semibold uppercase">{prod.brand} Voucher</h4>
                  <p className="text-xl font-extrabold text-navy mt-0.5">R{prod.value} ZAR</p>
                </div>
              </div>

              <div className="pt-3 border-t border-sand flex flex-col space-y-2">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-slate font-medium">Deducts</span>
                  <span className="font-extrabold text-navy font-mono flex items-center">
                    <Coins className="w-3 h-3 text-premium-gold mr-0.5" />
                    {prod.points.toLocaleString()} pts
                  </span>
                </div>

                <button
                  onClick={() => handleCheckoutRedirect(prod)}
                  className={`w-full py-2 text-[10px] uppercase font-bold tracking-wider rounded-lg border transition-all cursor-pointer flex items-center justify-center space-x-1 ${
                    isAffordable 
                      ? "bg-navy hover:bg-navy/90 text-white border-navy" 
                      : "bg-cream border-transparent text-slate cursor-not-allowed"
                  }`}
                >
                  <span>{isAffordable ? "Redeem Now" : "Insufficient Pts"}</span>
                  {isAffordable && <ArrowRight className="w-3 h-3 text-premium-gold" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
