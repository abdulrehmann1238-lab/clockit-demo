"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface Voucher {
  id: string;
  brand: "Hollywoodbets" | "Betway" | "Easybet" | "OTT Voucher";
  code: string;
  pin: string;
  value: number; // in ZAR (Rands)
  pointsCost: number;
  dateRedeemed: string;
  status: "active" | "used";
}

export interface Task {
  id: string;
  title: string;
  category: "Survey" | "Offerwall" | "Micro Job" | "App Install" | "Poll" | "Video" | "Game" | "Social";
  points: number;
  provider?: string;
  completedAt?: string;
  status: "available" | "pending" | "completed";
  duration?: string;
  difficulty?: "Easy" | "Medium" | "Hard";
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  xp: number;
  pointsReward: number;
  unlocked: boolean;
  progress: number;
  target: number;
  icon: string;
}

export interface Referral {
  id: string;
  name: string;
  email: string;
  joinedDate: string;
  pointsEarned: number;
  commissionEarned: number; // in Rands
}

export interface DemoState {
  points: number;
  dailyEarnings: number;
  pendingPoints: number;
  streak: number;
  streak30: number;
  hasCheckedInToday: boolean;
  vouchers: Voucher[];
  completedTasks: Task[];
  achievements: Achievement[];
  referrals: Referral[];
  securityScore: number;
  vpnActive: boolean;
  deviceVerified: boolean;
  emulatorDetected: boolean;
  lastWheelSpin: string | null;
  activeTab: string; // Dynamic Page Routing within the main layout
  setPoints: React.Dispatch<React.SetStateAction<number>>;
  setDailyEarnings: React.Dispatch<React.SetStateAction<number>>;
  setPendingPoints: React.Dispatch<React.SetStateAction<number>>;
  setStreak: React.Dispatch<React.SetStateAction<number>>;
  setStreak30: React.Dispatch<React.SetStateAction<number>>;
  setHasCheckedInToday: React.Dispatch<React.SetStateAction<boolean>>;
  addVoucher: (brand: Voucher["brand"], value: number) => void;
  useVoucher: (id: string) => void;
  completeTask: (task: Task) => void;
  unlockAchievement: (id: string) => void;
  setVpnActive: (active: boolean) => void;
  setDeviceVerified: (verified: boolean) => void;
  setEmulatorDetected: (detected: boolean) => void;
  setLastWheelSpin: (time: string | null) => void;
  setActiveTab: (tab: string) => void;
}

const DemoContext = createContext<DemoState | undefined>(undefined);

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [points, setPoints] = useState(4850); // Initial 4850 points (~R48.50)
  const [dailyEarnings, setDailyEarnings] = useState(1200); // 1200 points today
  const [pendingPoints, setPendingPoints] = useState(0);
  const [streak, setStreak] = useState(4); // 4-day streak active
  const [streak30, setStreak30] = useState(12); // 12-day monthly streak active
  const [hasCheckedInToday, setHasCheckedInToday] = useState(false);
  const [lastWheelSpin, setLastWheelSpin] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("landing"); // Start at landing page
  const [vpnActive, setVpnActiveState] = useState(false);
  const [deviceVerified, setDeviceVerifiedState] = useState(true);
  const [emulatorDetected, setEmulatorDetectedState] = useState(false);
  const [securityScore, setSecurityScore] = useState(98);

  const [vouchers, setVouchers] = useState<Voucher[]>([
    {
      id: "v-1",
      brand: "Hollywoodbets",
      code: "HW-9204-1829",
      pin: "2840",
      value: 50,
      pointsCost: 5000,
      dateRedeemed: "2026-06-21 14:32",
      status: "active",
    },
    {
      id: "v-2",
      brand: "Betway",
      code: "BW-3819-4820",
      pin: "9102",
      value: 20,
      pointsCost: 2000,
      dateRedeemed: "2026-06-18 09:15",
      status: "used",
    },
  ]);

  const [completedTasks, setCompletedTasks] = useState<Task[]>([
    {
      id: "t-completed-1",
      title: "South African Retail Habits Survey",
      category: "Survey",
      points: 450,
      provider: "CPX Research",
      completedAt: "2026-06-22 17:45",
      status: "completed",
    },
    {
      id: "t-completed-2",
      title: "Easybet Mobile Application Download",
      category: "App Install",
      points: 750,
      provider: "Lootably",
      completedAt: "2026-06-21 11:20",
      status: "completed",
    },
  ]);

  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: "a-1",
      title: "First Light",
      description: "Complete your first high-paying survey task",
      xp: 50,
      pointsReward: 100,
      unlocked: true,
      progress: 1,
      target: 1,
      icon: "Sparkles",
    },
    {
      id: "a-2",
      title: "Consistent Earner",
      description: "Maintain a 7-day daily check-in streak",
      xp: 150,
      pointsReward: 500,
      unlocked: false,
      progress: 4,
      target: 7,
      icon: "CalendarRange",
    },
    {
      id: "a-3",
      title: "Voucher Collector",
      description: "Redeem 3 vouchers from the store",
      xp: 200,
      pointsReward: 1000,
      unlocked: false,
      progress: 2,
      target: 3,
      icon: "Gift",
    },
    {
      id: "a-4",
      title: "Network Builder",
      description: "Invite 5 friends via your referral code",
      xp: 250,
      pointsReward: 1500,
      unlocked: false,
      progress: 3,
      target: 5,
      icon: "Users2",
    },
  ]);

  const [referrals, setReferrals] = useState<Referral[]>([
    {
      id: "ref-1",
      name: "Sibusiso Mandela",
      email: "sibu.mandela@example.co.za",
      joinedDate: "2026-06-15",
      pointsEarned: 12500,
      commissionEarned: 12.5,
    },
    {
      id: "ref-2",
      name: "Liam De Kock",
      email: "liam.dekock@example.com",
      joinedDate: "2026-06-18",
      pointsEarned: 8400,
      commissionEarned: 8.4,
    },
    {
      id: "ref-3",
      name: "Amara Kunene",
      email: "amara.k@example.org",
      joinedDate: "2026-06-20",
      pointsEarned: 3100,
      commissionEarned: 3.1,
    },
  ]);

  // Handle recalculation of security score
  useEffect(() => {
    let score = 100;
    if (vpnActive) score -= 40;
    if (emulatorDetected) score -= 50;
    if (!deviceVerified) score -= 20;
    setSecurityScore(Math.max(score, 5));
  }, [vpnActive, emulatorDetected, deviceVerified]);

  const setVpnActive = (active: boolean) => setVpnActiveState(active);
  const setDeviceVerified = (verified: boolean) => setDeviceVerifiedState(verified);
  const setEmulatorDetected = (detected: boolean) => setEmulatorDetectedState(detected);

  const addVoucher = (brand: Voucher["brand"], value: number) => {
    const cost = value * 100; // 100 points = R1
    if (points >= cost) {
      setPoints((prev) => prev - cost);
      const randomCode = `${brand.slice(0,2).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
      const randomPin = `${Math.floor(1000 + Math.random() * 9000)}`;
      const newVoucher: Voucher = {
        id: `v-${Date.now()}`,
        brand,
        code: randomCode,
        pin: randomPin,
        value,
        pointsCost: cost,
        dateRedeemed: new Date().toISOString().replace("T", " ").slice(0, 16),
        status: "active",
      };
      setVouchers((prev) => [newVoucher, ...prev]);

      // Update voucher achievement progress
      setAchievements((prev) =>
        prev.map((ach) => {
          if (ach.id === "a-3") {
            const nextProgress = Math.min(ach.progress + 1, ach.target);
            const unlocked = nextProgress >= ach.target;
            if (unlocked && !ach.unlocked) {
              setPoints((pts) => pts + ach.pointsReward);
            }
            return { ...ach, progress: nextProgress, unlocked };
          }
          return ach;
        })
      );
    }
  };

  const useVoucher = (id: string) => {
    setVouchers((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: "used" } : v))
    );
  };

  const completeTask = (task: Task) => {
    const isAlreadyCompleted = completedTasks.some((t) => t.id === task.id);
    if (!isAlreadyCompleted) {
      const completedTask: Task = {
        ...task,
        status: "completed",
        completedAt: new Date().toISOString().replace("T", " ").slice(0, 16),
      };
      setCompletedTasks((prev) => [completedTask, ...prev]);
      setPoints((prev) => prev + task.points);
      setDailyEarnings((prev) => prev + task.points);

      // Check achievements for task completion (e.g., first survey)
      if (task.category === "Survey") {
        setAchievements((prev) =>
          prev.map((ach) => {
            if (ach.id === "a-1" && !ach.unlocked) {
              setPoints((pts) => pts + ach.pointsReward);
              return { ...ach, progress: 1, unlocked: true };
            }
            return ach;
          })
        );
      }
    }
  };

  const unlockAchievement = (id: string) => {
    setAchievements((prev) =>
      prev.map((ach) => {
        if (ach.id === id && !ach.unlocked) {
          setPoints((prevPts) => prevPts + ach.pointsReward);
          return { ...ach, unlocked: true, progress: ach.target };
        }
        return ach;
      })
    );
  };

  return (
    <DemoContext.Provider
      value={{
        points,
        dailyEarnings,
        pendingPoints,
        streak,
        streak30,
        hasCheckedInToday,
        vouchers,
        completedTasks,
        achievements,
        referrals,
        securityScore,
        vpnActive,
        deviceVerified,
        emulatorDetected,
        lastWheelSpin,
        activeTab,
        setPoints,
        setDailyEarnings,
        setPendingPoints,
        setStreak,
        setStreak30,
        setHasCheckedInToday,
        addVoucher,
        useVoucher,
        completeTask,
        unlockAchievement,
        setVpnActive,
        setDeviceVerified,
        setEmulatorDetected,
        setLastWheelSpin,
        setActiveTab,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export const useDemo = () => {
  const context = useContext(DemoContext);
  if (context === undefined) {
    throw new Error("useDemo must be used within a DemoProvider");
  }
  return context;
};
