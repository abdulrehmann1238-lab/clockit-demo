"use client";

import React, { useState } from "react";
import { useDemo, Task } from "@/context/DemoContext";
import { 
  Search, 
  Clock, 
  ChevronRight, 
  X, 
  CheckCircle, 
  Sparkles, 
  Brain,
  Download,
  ClipboardList,
  Eye,
  Gamepad2,
  Share2,
  Coins
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export const TasksPage: React.FC = () => {
  const { completeTask, completedTasks } = useDemo();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [activeTaskModal, setActiveTaskModal] = useState<Task | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simProgress, setSimProgress] = useState(0);

  const initialTasks: Task[] = [
    {
      id: "t-1",
      title: "Cape Town Consumer Preference Study",
      category: "Survey",
      points: 1200,
      provider: "CINT survey",
      duration: "12 min",
      difficulty: "Medium",
      status: "available",
    },
    {
      id: "t-2",
      title: "Luno Crypto Wallet Installation & Register",
      category: "App Install",
      points: 3500,
      provider: "Lootably",
      duration: "10 min",
      difficulty: "Hard",
      status: "available",
    },
    {
      id: "t-3",
      title: "Superbalist Fashion Survey",
      category: "Survey",
      points: 800,
      provider: "CPX Research",
      duration: "8 min",
      difficulty: "Easy",
      status: "available",
    },
    {
      id: "t-4",
      title: "Watch Vodacom Summer Ads Campaign",
      category: "Video",
      points: 250,
      provider: "Ayet Studios",
      duration: "3 min",
      difficulty: "Easy",
      status: "available",
    },
    {
      id: "t-5",
      title: "Play Sudoku Classic - Level 15",
      category: "Game",
      points: 1800,
      provider: "OfferToro",
      duration: "25 min",
      difficulty: "Medium",
      status: "available",
    },
    {
      id: "t-6",
      title: "Follow Clock-It official Telegram channels",
      category: "Social",
      points: 300,
      provider: "System",
      duration: "2 min",
      difficulty: "Easy",
      status: "available",
    },
    {
      id: "t-7",
      title: "Fast-Food Consumption Habits Questionnaire",
      category: "Survey",
      points: 950,
      provider: "CINT survey",
      duration: "10 min",
      difficulty: "Easy",
      status: "available",
    },
    {
      id: "t-8",
      title: "Easybet App Download and Review",
      category: "App Install",
      points: 4000,
      provider: "Lootably",
      duration: "15 min",
      difficulty: "Hard",
      status: "available",
    }
  ];

  const categories = ["All", "Survey", "App Install", "Video", "Game", "Social"];

  // Filter tasks based on selected filters and search query
  const filteredTasks = initialTasks.filter((t) => {
    const matchesCategory = category === "All" || t.category === category;
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || 
                          (t.provider && t.provider.toLowerCase().includes(search.toLowerCase()));
    const isCompleted = completedTasks.some((comp) => comp.id === t.id);
    return matchesCategory && matchesSearch && !isCompleted;
  });

  const handleStartTask = (task: Task) => {
    setActiveTaskModal(task);
  };

  const handleSimulateCompletion = () => {
    if (!activeTaskModal) return;
    setIsSimulating(true);
    setSimProgress(0);

    const interval = setInterval(() => {
      setSimProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            // Task complete
            completeTask(activeTaskModal);
            setIsSimulating(false);
            setActiveTaskModal(null);
            
            // Success Confetti
            confetti({
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 },
              colors: ["#1E5E48", "#BFA26F", "#1A253C"]
            });
          }, 400);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const getDifficultyColor = (diff?: Task["difficulty"]) => {
    if (diff === "Easy") return "bg-green-50 text-green-700 border-green-200/50";
    if (diff === "Medium") return "bg-orange-50 text-orange-700 border-orange-200/50";
    return "bg-red-50 text-red-700 border-red-200/50";
  };

  const getCategoryIcon = (cat: Task["category"]) => {
    if (cat === "Survey") return ClipboardList;
    if (cat === "App Install") return Download;
    if (cat === "Video") return Eye;
    if (cat === "Game") return Gamepad2;
    if (cat === "Social") return Share2;
    return Brain;
  };

  return (
    <div className="space-y-6 text-left max-w-6xl mx-auto px-1 py-2">
      
      {/* 1. Header and search */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy">
            Task Marketplace
          </h2>
          <p className="text-xs text-slate font-medium">
            Complete high-fidelity offers to earn redeemable points instantly.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate" />
          <input
            type="text"
            placeholder="Search tasks or routers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-sand bg-white text-xs rounded-xl focus:outline-none focus:border-premium-gold/50"
          />
        </div>
      </div>

      {/* 2. Category Tabs */}
      <div className="flex overflow-x-auto pb-1 space-x-1.5 scrollbar-thin">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
              category === cat 
                ? "bg-navy border-navy text-white shadow-sm" 
                : "bg-white border-sand text-navy hover:bg-cream"
            }`}
          >
            {cat}s
          </button>
        ))}
      </div>

      {/* 3. Tasks Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filteredTasks.map((task) => {
            const CatIcon = getCategoryIcon(task.category);
            return (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="premium-card p-6 rounded-2xl bg-white border border-sand shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-[10px] font-extrabold tracking-wide uppercase px-2 py-0.5 rounded-full border ${getDifficultyColor(task.difficulty)}`}>
                      {task.difficulty}
                    </span>
                    <span className="text-[10px] font-bold text-slate uppercase">{task.provider}</span>
                  </div>

                  <h3 className="text-sm font-bold text-navy mb-2 line-clamp-2 min-h-[40px]">
                    {task.title}
                  </h3>

                  <div className="flex items-center space-x-4 text-slate text-xs font-medium mb-6">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-slate" />
                      <span>{task.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <CatIcon className="w-3.5 h-3.5 text-slate" />
                      <span>{task.category}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-sand">
                  <div className="flex flex-col text-left">
                    <span className="text-[9px] uppercase font-bold text-slate tracking-wider">Earns</span>
                    <span className="text-sm font-black text-premium-green flex items-center">
                      <Coins className="w-3.5 h-3.5 mr-1" />
                      {task.points.toLocaleString()} pts
                    </span>
                  </div>
                  <button
                    onClick={() => handleStartTask(task)}
                    className="inline-flex items-center space-x-1 px-3 py-2 bg-navy text-white text-[10px] uppercase font-extrabold tracking-wider rounded-lg hover:bg-navy/90 hover:translate-x-0.5 transition-all cursor-pointer"
                  >
                    <span>Start Task</span>
                    <ChevronRight className="w-3.5 h-3.5 text-premium-gold" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredTasks.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white border border-dashed border-sand rounded-2xl p-8">
            <ClipboardList className="w-12 h-12 text-slate/40 mx-auto mb-4" />
            <h4 className="font-bold text-navy">No tasks match your filters</h4>
            <p className="text-xs text-slate mt-1">Try selecting a different category or clearing search parameters.</p>
          </div>
        )}
      </div>

      {/* 4. Task simulation Detail Modal */}
      <AnimatePresence>
        {activeTaskModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="w-full max-w-md bg-white border border-premium-gold/20 rounded-2xl shadow-2xl p-6 text-left"
            >
              {/* Modal header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-premium-gold-dark tracking-wider">
                    {activeTaskModal.provider} Campaign
                  </span>
                  <h3 className="text-base font-extrabold text-navy mt-1">{activeTaskModal.title}</h3>
                </div>
                <button 
                  onClick={() => !isSimulating && setActiveTaskModal(null)}
                  disabled={isSimulating}
                  className="p-1 rounded hover:bg-cream text-slate"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Task Details */}
              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-3 gap-2 py-3 px-4 bg-cream/55 border border-sand rounded-xl text-center text-xs">
                  <div>
                    <span className="text-[10px] text-slate block font-semibold mb-0.5">EST. TIME</span>
                    <b className="text-navy">{activeTaskModal.duration}</b>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate block font-semibold mb-0.5">REWARD</span>
                    <b className="text-premium-green flex items-center justify-center">
                      <Coins className="w-3.5 h-3.5 mr-0.5" />
                      {activeTaskModal.points}
                    </b>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate block font-semibold mb-0.5">COMPLEXITY</span>
                    <b className="text-navy">{activeTaskModal.difficulty}</b>
                  </div>
                </div>

                <div className="text-xs text-navy leading-relaxed">
                  <h5 className="font-bold mb-1.5 uppercase tracking-wider text-[10px] text-slate">Requirements</h5>
                  <ul className="space-y-1.5 list-disc pl-4 text-slate">
                    <li>Read and answer survey screening questionnaires truthfully.</li>
                    <li>IP address and device status must remain consistent (no VPN/Proxy).</li>
                    <li>Maintain focus inside the browser tab without fast clicking.</li>
                  </ul>
                </div>
              </div>

              {/* Action Simulator buttons */}
              {isSimulating ? (
                /* Simulation loading progress bar */
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold text-navy">
                    <span>Submitting answers to {activeTaskModal.provider}...</span>
                    <span>{simProgress}%</span>
                  </div>
                  <div className="h-2 w-full bg-sand rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-premium-green"
                      style={{ width: `${simProgress}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate italic">Performing VPN sanity tests and postback checks...</p>
                </div>
              ) : (
                <div className="flex space-x-3">
                  <button
                    onClick={() => setActiveTaskModal(null)}
                    className="flex-1 py-3 border border-sand rounded-xl text-xs font-bold uppercase tracking-wider text-navy hover:bg-cream transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSimulateCompletion}
                    className="flex-1 py-3 bg-navy text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-navy/95 transition-colors cursor-pointer border border-premium-gold/30 flex items-center justify-center space-x-2"
                  >
                    <Sparkles className="w-4 h-4 text-premium-gold" />
                    <span>Complete Survey</span>
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
