"use client";

import React, { useState, useEffect } from "react";
import { useDemo } from "@/context/DemoContext";
import { Loader } from "@/components/shared/Loader";
import { DemoHud } from "@/components/shared/DemoHud";
import { Navbar } from "@/components/shared/Navbar";
import { Sidebar } from "@/components/shared/Sidebar";
import Lenis from "lenis";

// Pages
import { LandingPage } from "@/components/pages/LandingPage";
import { DashboardPage } from "@/components/pages/DashboardPage";
import { TasksPage } from "@/components/pages/TasksPage";
import { OfferwallsPage } from "@/components/pages/OfferwallsPage";
import { StreakPage } from "@/components/pages/StreakPage";
import { LuckyWheelPage } from "@/components/pages/LuckyWheelPage";
import { VideosPage } from "@/components/pages/VideosPage";
import { ReferralsPage } from "@/components/pages/ReferralsPage";
import { ShopPage } from "@/components/pages/ShopPage";
import { CheckoutPage } from "@/components/pages/CheckoutPage";
import { SecurityPage } from "@/components/pages/SecurityPage";
import { LeaderboardsPage } from "@/components/pages/LeaderboardsPage";
import { AchievementsPage } from "@/components/pages/AchievementsPage";
import { ProfilePage } from "@/components/pages/ProfilePage";
import { AdminPage } from "@/components/pages/AdminPage";

export default function RootPage() {
  const { activeTab, setActiveTab } = useDemo();
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Initialize Lenis smooth scroll on public landing page
  useEffect(() => {
    if (activeTab === "landing" && !loading) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      let rafId: number;
      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };

      rafId = requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
        cancelAnimationFrame(rafId);
      };
    }
  }, [activeTab, loading]);

  // Reset window scroll position to the top immediately when switching tabs to prevent scroll clipping
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeTab]);

  // Render appropriate content page based on active Tab state
  const renderPageContent = () => {
    switch (activeTab) {
      case "landing":
        return <LandingPage />;
      case "dashboard":
        return <DashboardPage />;
      case "tasks":
        return <TasksPage />;
      case "offerwalls":
        return <OfferwallsPage />;
      case "check-in":
        return <StreakPage />;
      case "lucky-wheel":
        return <LuckyWheelPage />;
      case "videos":
        return <VideosPage />;
      case "referrals":
        return <ReferralsPage />;
      case "shop":
        return <ShopPage />;
      case "checkout":
        return <CheckoutPage />;
      case "security":
        return <SecurityPage />;
      case "leaderboards":
        return <LeaderboardsPage />;
      case "achievements":
        return <AchievementsPage />;
      case "profile":
        return <ProfilePage />;
      case "admin":
        return <AdminPage />;
      default:
        return <LandingPage />;
    }
  };

  if (loading) {
    return <Loader onComplete={() => setLoading(false)} />;
  }

  const isLanding = activeTab === "landing";

  return (
    <div className="flex flex-col min-h-screen">
      {/* Dynamic Demo Control Bar HUD */}
      <DemoHud />

      {/* Primary Navigation Navbar */}
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      {isLanding ? (
        /* Standard Landing Layout */
        <main className="flex-1">
          {renderPageContent()}
        </main>
      ) : (
        /* Dashboard Portal Wrapper Frame with Sidebar Layout */
        <div className="flex-1 flex bg-cream">
          {/* Collapsible Sidebar */}
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          {/* Dynamic Content Viewport */}
          <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 max-w-7xl overflow-x-hidden">
            {renderPageContent()}
          </main>
        </div>
      )}
    </div>
  );
}
