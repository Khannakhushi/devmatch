"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { techStack, Tech, recommendedStacks } from "@/lib/data";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import * as Si from "react-icons/si";
import {
  Share2Icon,
  ArrowLeftIcon,
  SparklesIcon,
  RocketIcon,
  CodeIcon,
  ServerIcon,
  DatabaseIcon,
  CloudIcon,
  CpuIcon,
  ChevronDown,
  Download,
  Trophy,
  Zap,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import AiRecommendations from "@/components/AiRecommendations";

type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

function groupTechsByCategory(techs: Tech[]) {
  const categories: Record<string, Tech[]> = {};
  techs.forEach((tech) => {
    if (!categories[tech.category]) categories[tech.category] = [];
    categories[tech.category].push(tech);
  });
  return categories;
}

function generateCustomStack(likedTech: string[]) {
  const likedTechs = techStack.filter((tech) => likedTech.includes(tech.id));
  const techsByCategory = groupTechsByCategory(likedTechs);
  const categories = Object.keys(techsByCategory);

  if (likedTechs.length === 0) {
    return { name: "Custom Stack", description: "Start swiping to discover your ideal tech stack!", color: "violet" };
  }

  let color = "violet";
  if (categories.includes("frontend") && categories.includes("backend")) color = "violet";
  else if (categories.includes("frontend")) color = "blue";
  else if (categories.includes("backend")) color = "emerald";
  else if (categories.includes("database")) color = "amber";
  else if (categories.includes("devops") || categories.includes("cloud")) color = "sky";

  if (likedTech.includes("react") && likedTech.includes("nodejs") && likedTech.includes("express") && likedTech.includes("mongodb")) {
    return { name: "MERN Stack", description: "MongoDB, Express, React, Node.js — a powerful JavaScript stack for dynamic web apps.", color };
  }
  if (likedTech.includes("nextjs") && likedTech.includes("typescript") && likedTech.includes("prisma")) {
    return { name: "Modern TypeScript Stack", description: "Next.js, TypeScript, and Prisma — type-safe, scalable, excellent DX.", color };
  }
  if (likedTech.includes("django") && likedTech.includes("python")) {
    return { name: "Django Stack", description: "Python-based stack with Django for rapid, secure development.", color };
  }

  if (categories.includes("frontend") && categories.includes("backend")) {
    const fe = techsByCategory.frontend[0];
    const be = techsByCategory.backend[0];
    return { name: `${fe.name}/${be.name} Stack`, description: `${fe.name} frontend + ${be.name} backend for full-stack development.`, color };
  }
  if (categories.length === 1) {
    const cat = categories[0];
    return { name: `${cat.charAt(0).toUpperCase() + cat.slice(1)} Stack`, description: `Focused on ${cat} technologies.`, color };
  }
  return { name: "Custom Stack", description: `Spanning ${categories.join(", ")} for versatile development.`, color };
}

// Confetti component
function Confetti() {
  const [particles] = React.useState(() =>
    Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
      color: ["#8b5cf6", "#3b82f6", "#f59e0b", "#10b981", "#ec4899"][i % 5],
      size: 4 + Math.random() * 6,
    }))
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.x}%`,
            top: "-2%",
            width: p.size,
            height: p.size,
            background: p.color,
          }}
          initial={{ opacity: 1, y: 0, rotate: 0 }}
          animate={{ opacity: 0, y: "110vh", rotate: 720 }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}

// Compatibility ring chart
function CompatChart({ score }: { score: number }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const dashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-24 h-24">
      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={radius} fill="none" stroke="currentColor" strokeWidth="3" className="text-white/[0.06]" />
        <motion.circle
          cx="40" cy="40" r={radius} fill="none" stroke="url(#chartGrad)" strokeWidth="4" strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashoffset }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-xl font-[family-name:var(--font-syne)] font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {score}%
        </motion.span>
        <span className="text-[9px] text-muted-foreground">synergy</span>
      </div>
    </div>
  );
}

export default function ResultPage() {
  const [likedTech, setLikedTech] = React.useState<string[]>([]);
  const [customStack, setCustomStack] = React.useState({ name: "Custom Stack", description: "", color: "violet" });
  const [showConfetti, setShowConfetti] = React.useState(true);
  const [expandedCategory, setExpandedCategory] = React.useState<string | null>(null);
  const [activeSection, setActiveSection] = React.useState<"insights" | "stack" | "compare">("insights");

  React.useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("likedTech") || "[]");
    setLikedTech(stored);
    setCustomStack(generateCustomStack(stored));
    setTimeout(() => setShowConfetti(false), 5000);
  }, []);

  const likedTechnologies = techStack.filter((tech) => likedTech.includes(tech.id));
  const techsByCategory = groupTechsByCategory(likedTechnologies);
  const categories = Object.keys(techsByCategory).sort((a, b) => techsByCategory[b].length - techsByCategory[a].length);

  const compatScore = Math.min(95, 50 + likedTech.length * 5 + categories.length * 3);

  // Stack comparison
  const stackComparisons = Object.entries(recommendedStacks).map(([key, stack]) => {
    const overlap = stack.techs.filter((t) => likedTech.includes(t)).length;
    const match = Math.round((overlap / stack.techs.length) * 100);
    return { key, ...stack, match };
  }).sort((a, b) => b.match - a.match).slice(0, 4);

  const handleShare = async () => {
    const text = `I matched with the ${customStack.name} on DevMatch! ${likedTech.length} technologies selected.`;
    if (navigator.share) {
      try { await navigator.share({ title: "My DevMatch Result", text, url: window.location.href }); } catch { copyToClipboard(text); }
    } else { copyToClipboard(text); }
  };
  const copyToClipboard = (text: string) => { navigator.clipboard.writeText(text); toast.success("Copied to clipboard!"); };

  const getCategoryIcon = (cat: string) => {
    const icons: Record<string, React.ReactNode> = {
      frontend: <CodeIcon className="size-3.5" />, backend: <ServerIcon className="size-3.5" />,
      database: <DatabaseIcon className="size-3.5" />, cloud: <CloudIcon className="size-3.5" />,
      language: <CodeIcon className="size-3.5" />, tools: <CpuIcon className="size-3.5" />,
      devops: <RocketIcon className="size-3.5" />, mobile: <CodeIcon className="size-3.5" />,
    };
    return icons[cat] || <CpuIcon className="size-3.5" />;
  };

  return (
    <div className="min-h-screen relative">
      {showConfetti && <Confetti />}

      {/* Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full bg-violet-600/8 animate-aurora" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] rounded-full bg-blue-500/5 animate-aurora" style={{ animationDelay: "-8s" }} />
      </div>
      <div className="fixed inset-0 -z-10 dot-grid opacity-20" />

      <div className="max-w-5xl mx-auto px-4 pt-20 md:pt-24 pb-24">
        {/* Header */}
        <motion.div className="flex items-center justify-between mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <Link href="/swipe">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="sm" className="gap-2 rounded-full border border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.06]">
                <ArrowLeftIcon className="size-3.5" /> Back
              </Button>
            </motion.div>
          </Link>
          <div className="flex gap-2">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="sm" className="gap-2 rounded-full border border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.06]" onClick={handleShare}>
                <Share2Icon className="size-3.5" /> Share
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Hero section with name + compat chart */}
        <motion.div
          className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <CompatChart score={compatScore} />
          <div className="text-center md:text-left">
            <motion.h1
              className="text-3xl md:text-4xl font-[family-name:var(--font-syne)] font-black mb-2 bg-gradient-to-r from-violet-400 via-blue-400 to-violet-400 bg-clip-text text-transparent"
              initial={{ scale: 0.95 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}
            >
              {customStack.name}
            </motion.h1>
            <p className="text-sm text-muted-foreground max-w-lg">{customStack.description}</p>
            <div className="flex items-center gap-3 mt-3 justify-center md:justify-start">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Zap className="h-3 w-3 text-amber-400" />
                {likedTech.length} technologies
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Trophy className="h-3 w-3 text-violet-400" />
                {categories.length} categories
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section tabs */}
        <motion.div
          className="flex gap-1 mb-8 p-1 rounded-full bg-white/[0.03] border border-white/[0.06] w-fit"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        >
          {([
            { id: "insights" as const, label: "AI Insights", icon: SparklesIcon },
            { id: "stack" as const, label: "Your Stack", icon: RocketIcon },
            { id: "compare" as const, label: "Compare", icon: Trophy },
          ]).map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveSection(tab.id)}
              className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                activeSection === tab.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {activeSection === tab.id && (
                <motion.div layoutId="result-tab" className="absolute inset-0 rounded-full bg-white/[0.08]" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
              <tab.icon className="h-3.5 w-3.5 relative z-10" />
              <span className="relative z-10">{tab.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeSection === "insights" && (
            <motion.div key="insights" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
              <AiRecommendations likedTech={likedTech} />
            </motion.div>
          )}

          {activeSection === "stack" && (
            <motion.div key="stack" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
              {/* Dev Card */}
              <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-violet-500/10 via-blue-500/5 to-transparent border border-white/[0.06] backdrop-blur-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold font-[family-name:var(--font-syne)]">Your Dev Card</h3>
                  <Button variant="ghost" size="sm" className="text-xs gap-1.5 rounded-full border border-white/[0.06]" onClick={handleShare}>
                    <Download className="h-3 w-3" /> Share Card
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {likedTechnologies.map((tech) => {
                    const Icon = (Si as Record<string, IconType>)[tech.icon];
                    return (
                      <motion.div
                        key={tech.id}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.06]"
                        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}
                        whileHover={{ y: -2 }}
                      >
                        {Icon && <Icon className="size-4" style={{ color: getIconColor(tech.id) }} />}
                        <span className="text-xs font-medium">{tech.name}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Categories breakdown */}
              <div className="space-y-3">
                {categories.map((category, idx) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    className="rounded-2xl bg-card/60 backdrop-blur-xl border border-white/[0.06] overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedCategory(expandedCategory === category ? null : category)}
                      className="w-full flex items-center justify-between p-4 hover:bg-white/[0.02] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="size-8 flex items-center justify-center rounded-lg bg-white/[0.06]">
                          {getCategoryIcon(category)}
                        </div>
                        <div className="text-left">
                          <h3 className="text-sm font-semibold capitalize">{category}</h3>
                          <p className="text-[11px] text-muted-foreground">{techsByCategory[category].length} technologies</p>
                        </div>
                      </div>
                      <motion.div animate={{ rotate: expandedCategory === category ? 180 : 0 }}>
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {expandedCategory === category && (
                        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                          <div className="px-4 pb-4 space-y-2">
                            {techsByCategory[category].map((tech) => {
                              const Icon = (Si as Record<string, IconType>)[tech.icon];
                              return (
                                <div key={tech.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.04]">
                                  {Icon && (
                                    <div className="p-1.5 rounded-lg bg-white/[0.04]">
                                      <Icon className="size-5" style={{ color: getIconColor(tech.id) }} />
                                    </div>
                                  )}
                                  <div>
                                    <p className="text-sm font-medium">{tech.name}</p>
                                    <p className="text-[11px] text-muted-foreground line-clamp-1">{tech.description}</p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>

              {likedTech.length > 0 && (
                <div className="mt-6 flex justify-center">
                  <Link href="/swipe">
                    <Button variant="outline" className="rounded-full border-white/[0.08]">Add more technologies</Button>
                  </Link>
                </div>
              )}
            </motion.div>
          )}

          {activeSection === "compare" && (
            <motion.div key="compare" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground mb-6">See how your stack compares to popular development stacks.</p>
                {stackComparisons.map((stack, idx) => (
                  <motion.div
                    key={stack.key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-4 rounded-2xl bg-card/60 backdrop-blur-xl border border-white/[0.06]"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold font-[family-name:var(--font-syne)]">{stack.name}</h4>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        stack.match >= 75 ? "bg-emerald-500/10 text-emerald-400" :
                        stack.match >= 50 ? "bg-amber-500/10 text-amber-400" :
                        "bg-white/[0.04] text-muted-foreground"
                      }`}>
                        {stack.match}% match
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{stack.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {stack.techs.map((techId) => {
                        const tech = techStack.find((t) => t.id === techId);
                        const isLiked = likedTech.includes(techId);
                        return (
                          <span
                            key={techId}
                            className={`text-[11px] px-2 py-0.5 rounded-full border flex items-center gap-1 ${
                              isLiked
                                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                                : "bg-white/[0.03] border-white/[0.06] text-muted-foreground"
                            }`}
                          >
                            {isLiked && <Check className="h-2.5 w-2.5" />}
                            {tech?.name || techId}
                          </span>
                        );
                      })}
                    </div>
                    {/* Match progress bar */}
                    <div className="mt-3 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${stack.match}%` }}
                        transition={{ duration: 0.8, delay: 0.3 + idx * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.div className="mt-16 flex flex-col items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          <Link href="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            <span className="font-semibold">DevMatch</span> — Find your perfect tech match
          </Link>
          <a href="https://khyaatikhanna.com" target="_blank" rel="noopener noreferrer" className="text-[10px] text-muted-foreground/50 hover:text-muted-foreground transition-colors">
            Created by Khyaati Khanna
          </a>
        </motion.div>
      </div>

      {/* Bottom spacer for mobile nav */}
      <div className="h-20 md:hidden" />
    </div>
  );
}

function getIconColor(techId: string): string {
  const colors: Record<string, string> = {
    react: "#61DAFB", nextjs: "#FFF", typescript: "#3178C6", tailwind: "#06B6D4",
    mongodb: "#47A248", postgres: "#336791", express: "#FFF", nodejs: "#339933",
    graphql: "#E10098", prisma: "#2D3748", reactquery: "#FF4154", redux: "#764ABC",
    firebase: "#FFCA28", supabase: "#3ECF8E", aws: "#FF9900", vue: "#4FC08D",
    angular: "#DD0031", svelte: "#FF3E00", django: "#092E20", flask: "#FFF",
    spring: "#6DB33F", dotnet: "#512BD4", mysql: "#4479A1", redis: "#DC382D",
    javascript: "#F7DF1E", python: "#3776AB", rust: "#DEA584", go: "#00ADD8",
    gcp: "#4285F4", azure: "#0078D4", vercel: "#FFF", docker: "#2496ED",
    kubernetes: "#326CE5", flutter: "#02569B", swift: "#F05138", kotlin: "#7F52FF",
    jest: "#C21325", cypress: "#17202C", github: "#FFF", gitlab: "#FC6D26",
  };
  return colors[techId] || "#AAA";
}
