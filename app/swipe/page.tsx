"use client";

import * as React from "react";
import { TechCard } from "@/components/tech-card";
import { techStack, Tech } from "@/lib/data";
import {
  Undo2,
  Flame,
  Keyboard,
  ChevronUp,
  Star,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import * as Si from "react-icons/si";
import { Suspense } from "react";

const allCategories = Array.from(new Set(techStack.map((tech) => tech.category)));

const categoryEmoji: Record<string, string> = {
  frontend: "🖥️",
  backend: "⚙️",
  database: "🗄️",
  language: "📝",
  cloud: "☁️",
  mobile: "📱",
  devops: "🚀",
  tools: "🔧",
};

const TOTAL_CARDS = 10;

export default function SwipePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full" /></div>}>
      <SwipePageContent />
    </Suspense>
  );
}

function SwipePageContent() {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [likedTech, setLikedTech] = React.useState<string[]>([]);
  const [superLikedTech, setSuperLikedTech] = React.useState<string[]>([]);
  const [dislikedTech, setDislikedTech] = React.useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>(allCategories);
  const [filteredTechStack, setFilteredTechStack] = React.useState<Tech[]>([]);
  const [streak, setStreak] = React.useState(0);
  const [history, setHistory] = React.useState<
    { tech: Tech; direction: "left" | "right" | "super" }[]
  >([]);
  const [showSelections, setShowSelections] = React.useState(false);
  const [showShortcuts, setShowShortcuts] = React.useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const isQuickMode = searchParams.get("mode") === "quick";

  // Filter and shuffle
  React.useEffect(() => {
    const filtered = techStack
      .filter((tech) => selectedCategories.includes(tech.category))
      .sort(() => Math.random() - 0.5)
      .slice(0, isQuickMode ? 5 : TOTAL_CARDS);
    setFilteredTechStack(filtered);
    setCurrentIndex(0);
  }, [selectedCategories, isQuickMode]);

  // Keyboard shortcuts
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handleVote("left");
      if (e.key === "ArrowRight") handleVote("right");
      if (e.key === " ") {
        e.preventDefault();
        // flip card - handled internally
      }
      if (e.key === "z" && (e.metaKey || e.ctrlKey)) handleUndo();
      if (e.key === "s" && !e.metaKey) handleSuperLike();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  const handleVote = (direction: "left" | "right") => {
    if (currentIndex >= filteredTechStack.length) return;
    const tech = filteredTechStack[currentIndex];

    if (direction === "right") {
      setLikedTech((prev) => [...prev, tech.id]);
      setStreak((prev) => prev + 1);
      toast.success(`${tech.name} added to your stack!`, { duration: 1500 });
    } else {
      setDislikedTech((prev) => [...prev, tech.id]);
      setStreak(0);
    }

    setHistory((prev) => [...prev, { tech, direction }]);

    if (currentIndex === filteredTechStack.length - 1) {
      const updatedLiked = [
        ...likedTech,
        ...(direction === "right" ? [tech.id] : []),
      ];
      localStorage.setItem("likedTech", JSON.stringify(updatedLiked));
      localStorage.setItem("superLikedTech", JSON.stringify(superLikedTech));
      setTimeout(() => router.push("/result"), 400);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleSuperLike = () => {
    if (currentIndex >= filteredTechStack.length) return;
    const tech = filteredTechStack[currentIndex];
    setLikedTech((prev) => [...prev, tech.id]);
    setSuperLikedTech((prev) => [...prev, tech.id]);
    setStreak((prev) => prev + 1);
    setHistory((prev) => [...prev, { tech, direction: "super" }]);
    toast("⭐ Super Liked " + tech.name + "!", { duration: 1500 });

    if (currentIndex === filteredTechStack.length - 1) {
      const updatedLiked = [...likedTech, tech.id];
      localStorage.setItem("likedTech", JSON.stringify(updatedLiked));
      localStorage.setItem("superLikedTech", JSON.stringify([...superLikedTech, tech.id]));
      setTimeout(() => router.push("/result"), 400);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleUndo = () => {
    if (history.length === 0 || currentIndex === 0) return;
    const last = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setCurrentIndex((prev) => prev - 1);

    if (last.direction === "right" || last.direction === "super") {
      setLikedTech((prev) => prev.filter((id) => id !== last.tech.id));
      if (last.direction === "super") {
        setSuperLikedTech((prev) => prev.filter((id) => id !== last.tech.id));
      }
    } else {
      setDislikedTech((prev) => prev.filter((id) => id !== last.tech.id));
    }
    toast.info("Undid last swipe", { duration: 1000 });
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) => {
      if (prev.length === 1 && prev.includes(category)) {
        toast.info("Need at least one category");
        return prev;
      }
      return prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category];
    });
  };

  const progress = filteredTechStack.length
    ? ((likedTech.length + dislikedTech.length) / filteredTechStack.length) * 100
    : 0;

  const circumference = 2 * Math.PI * 20;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative min-h-screen flex flex-col items-center pt-20 md:pt-24 pb-24 px-4">
      {/* Aurora background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-violet-600/8 animate-aurora" />
        <div
          className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-500/5 animate-aurora"
          style={{ animationDelay: "-10s" }}
        />
      </div>
      <div className="fixed inset-0 -z-10 dot-grid opacity-30" />

      {/* ===== Floating category pill bar ===== */}
      <motion.div
        className="w-full max-w-xl mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
          {allCategories.map((category) => {
            const isActive = selectedCategories.includes(category);
            return (
              <motion.button
                key={category}
                onClick={() => toggleCategory(category)}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${
                  isActive
                    ? "bg-white/[0.08] border-white/[0.12] text-foreground"
                    : "bg-transparent border-white/[0.04] text-muted-foreground hover:bg-white/[0.04]"
                }`}
              >
                <span className="text-sm">{categoryEmoji[category]}</span>
                <span className="capitalize">{category}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* ===== Top bar: Progress ring + streak + shortcuts ===== */}
      <motion.div
        className="w-full max-w-sm flex items-center justify-between mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Circular progress */}
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12">
            <svg className="w-12 h-12 -rotate-90" viewBox="0 0 44 44">
              <circle
                cx="22"
                cy="22"
                r="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-white/[0.06]"
              />
              <motion.circle
                cx="22"
                cy="22"
                r="20"
                fill="none"
                stroke="url(#progressGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                animate={{ strokeDashoffset }}
                transition={{ duration: 0.4 }}
              />
              <defs>
                <linearGradient id="progressGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-semibold">
                {currentIndex + 1}/{filteredTechStack.length}
              </span>
            </div>
          </div>
          <div className="text-xs text-muted-foreground">
            {Math.round(progress)}% done
          </div>
        </div>

        {/* Streak + undo + shortcuts */}
        <div className="flex items-center gap-2">
          {/* Streak */}
          <AnimatePresence>
            {streak >= 2 && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20"
              >
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-xs font-semibold text-amber-400">{streak}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Undo */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleUndo}
            disabled={history.length === 0}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.06] text-muted-foreground hover:text-foreground hover:bg-white/[0.08] transition-colors disabled:opacity-30"
            title="Undo (Ctrl+Z)"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </motion.button>

          {/* Shortcuts toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowShortcuts(!showShortcuts)}
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.06] text-muted-foreground hover:text-foreground hover:bg-white/[0.08] transition-colors"
          >
            <Keyboard className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </motion.div>

      {/* Shortcuts popup */}
      <AnimatePresence>
        {showShortcuts && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full max-w-sm mb-4 p-3 rounded-xl bg-card/80 backdrop-blur-xl border border-white/[0.06] text-xs text-muted-foreground space-y-1"
          >
            <div className="flex justify-between"><span>← Arrow Left</span><span>Skip</span></div>
            <div className="flex justify-between"><span>→ Arrow Right</span><span>Like</span></div>
            <div className="flex justify-between"><span>S</span><span>Super Like</span></div>
            <div className="flex justify-between"><span>⌘Z</span><span>Undo</span></div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== Card Stack ===== */}
      <div className="relative w-full max-w-sm h-[500px]" style={{ perspective: "1200px" }}>
        <AnimatePresence mode="popLayout">
          {filteredTechStack.length > 0 ? (
            [0, 1]
              .map((offset) => {
                const index = (currentIndex + offset) % filteredTechStack.length;
                if (currentIndex + offset >= filteredTechStack.length) return null;
                const tech = filteredTechStack[index];
                const isActive = offset === 0;
                return (
                  <TechCard
                    key={`${tech.id}-${index}`}
                    tech={tech}
                    active={isActive}
                    onVote={handleVote}
                    onSuperLike={handleSuperLike}
                    likedTech={likedTech}
                  />
                );
              })
              .filter(Boolean)
              .reverse()
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center p-6 rounded-2xl bg-card/80 backdrop-blur-xl border border-white/[0.06]">
                <h3 className="text-lg font-semibold mb-2">No matches</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Try selecting different categories.
                </p>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategories(allCategories)}
                  className="px-4 py-2 rounded-full bg-violet-600 text-white text-sm font-medium"
                >
                  Reset Filters
                </motion.button>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* ===== Floating selections drawer ===== */}
      {likedTech.length > 0 && (
        <motion.div
          className="fixed bottom-20 md:bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-sm"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <motion.button
            onClick={() => setShowSelections(!showSelections)}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-t-xl bg-card/90 backdrop-blur-xl border border-white/[0.06] border-b-0"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {likedTech.slice(-3).map((id) => {
                  const tech = techStack.find((t) => t.id === id);
                  if (!tech) return null;
                  const Icon = Si[tech.icon as keyof typeof Si];
                  return (
                    <div
                      key={id}
                      className="w-6 h-6 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center"
                    >
                      {Icon && <Icon size={12} style={{ color: getIconColorSimple(tech.id) }} />}
                    </div>
                  );
                })}
              </div>
              <span className="text-xs text-muted-foreground">
                {likedTech.length} selected
              </span>
            </div>
            <motion.div animate={{ rotate: showSelections ? 180 : 0 }}>
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            </motion.div>
          </motion.button>

          <AnimatePresence>
            {showSelections && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden rounded-b-xl bg-card/90 backdrop-blur-xl border border-white/[0.06] border-t-0"
              >
                <div className="p-3 flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                  {likedTech.map((id) => {
                    const tech = techStack.find((t) => t.id === id);
                    if (!tech) return null;
                    const isSuper = superLikedTech.includes(id);
                    return (
                      <motion.div
                        key={id}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className={`flex items-center gap-1 px-2 py-1 rounded-full text-[11px] border ${
                          isSuper
                            ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                            : "bg-white/[0.04] border-white/[0.06] text-foreground"
                        }`}
                      >
                        {isSuper && <Star className="h-2.5 w-2.5" />}
                        <span>{tech.name}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Quick mode badge */}
      {isQuickMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed top-20 md:top-20 left-1/2 -translate-x-1/2 z-30 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-medium text-amber-400"
        >
          Quick Match Mode — 5 cards
        </motion.div>
      )}

      {/* no-scrollbar utility */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

function getIconColorSimple(techId: string): string {
  const colors: Record<string, string> = {
    react: "#61DAFB", nextjs: "#FFF", typescript: "#3178C6", tailwind: "#06B6D4",
    mongodb: "#47A248", postgres: "#336791", nodejs: "#339933", vue: "#4FC08D",
    angular: "#DD0031", svelte: "#FF3E00", python: "#3776AB", docker: "#2496ED",
    rust: "#DEA584", go: "#00ADD8", firebase: "#FFCA28",
  };
  return colors[techId] || "#AAA";
}
