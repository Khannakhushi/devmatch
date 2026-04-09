/* eslint-disable react/no-unescaped-entities */
"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Fingerprint,
  Flame,
  Heart,
  ArrowRight,
  Sparkles,
  Zap,
  Layers,
  Brain,
  MousePointer,
} from "lucide-react";
import Link from "next/link";
import * as Si from "react-icons/si";

const features = [
  {
    title: "Swipe Discovery",
    description: "Tinder-like interface to explore 60+ technologies intuitively.",
    icon: MousePointer,
    gradient: "from-violet-500/20 to-blue-500/20",
  },
  {
    title: "AI Recommendations",
    description: "Get personalized stack suggestions powered by AI analysis.",
    icon: Brain,
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  {
    title: "Category Filters",
    description: "Focus on frontend, backend, databases, cloud, or mobile.",
    icon: Fingerprint,
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "Super Likes & Streaks",
    description: "Star your favorites and build like streaks for top picks.",
    icon: Flame,
    gradient: "from-rose-500/20 to-pink-500/20",
  },
  {
    title: "Stack Comparison",
    description: "See how your choices compare to MERN, T3, and more.",
    icon: Layers,
    gradient: "from-sky-500/20 to-blue-500/20",
  },
  {
    title: "Quick Match",
    description: "Short on time? Get matched with just 5 cards.",
    icon: Zap,
    gradient: "from-violet-500/20 to-purple-500/20",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose Your Categories",
    description: "Filter by frontend, backend, database, cloud, mobile, devops, or tools. Focus on what matters to you.",
  },
  {
    number: "02",
    title: "Swipe Through Cards",
    description: "Drag right to like, left to skip. Tap cards to see pros, cons, and details. Use Super Like for favorites.",
  },
  {
    number: "03",
    title: "Get AI Insights",
    description: "Our AI analyzes your preferences and recommends complementary technologies and project ideas.",
  },
  {
    number: "04",
    title: "Compare & Share",
    description: "See how your stack matches popular setups. Export your dev card and share your results.",
  },
];

const techUsed = [
  { name: "Next.js 15", icon: Si.SiNextdotjs, desc: "React framework with App Router", color: "#fff" },
  { name: "React 19", icon: Si.SiReact, desc: "UI component library", color: "#61DAFB" },
  { name: "Tailwind CSS", icon: Si.SiTailwindcss, desc: "Utility-first styling", color: "#06B6D4" },
  { name: "TypeScript", icon: Si.SiTypescript, desc: "Type-safe development", color: "#3178C6" },
  { name: "Framer Motion", icon: Si.SiFramer, desc: "Animations & gestures", color: "#0055FF" },
  { name: "Vercel", icon: Si.SiVercel, desc: "Edge deployment", color: "#fff" },
];

export default function AboutPage() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <div ref={containerRef} className="min-h-screen pb-24">
      {/* Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <motion.div style={{ y: y1 }} className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-violet-600/6 animate-aurora" />
        <motion.div style={{ y: y2 }} className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-500/4 animate-aurora" />
      </div>
      <div className="fixed inset-0 -z-10 dot-grid opacity-20" />

      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-20 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] text-xs text-muted-foreground mb-6">
            <Sparkles className="h-3 w-3 text-amber-400" />
            About DevMatch
          </div>
          <h1 className="text-4xl sm:text-6xl font-[family-name:var(--font-syne)] font-black tracking-tight leading-tight mb-4 max-w-2xl mx-auto">
            Discover tech you'll
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              actually love
            </span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            DevMatch helps developers find their perfect tech stack through an interactive,
            swipe-based interface with AI-powered recommendations.
          </p>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="px-4 max-w-4xl mx-auto mb-24">
        <motion.h2
          className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Features
        </motion.h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group p-5 rounded-2xl bg-card/40 backdrop-blur-sm border border-white/[0.06] hover:border-white/[0.1] transition-all"
            >
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${feature.gradient} mb-3`}>
                <feature.icon className="h-5 w-5 text-foreground" />
              </div>
              <h3 className="text-sm font-semibold font-[family-name:var(--font-syne)] mb-1">{feature.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it Works - Timeline */}
      <section className="px-4 max-w-2xl mx-auto mb-24">
        <motion.h2
          className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          How It Works
        </motion.h2>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/30 via-blue-500/20 to-transparent" />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative pl-16"
              >
                {/* Dot */}
                <div className="absolute left-[14px] top-1 w-5 h-5 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
                <div className="text-[10px] font-mono text-violet-400 mb-1">{step.number}</div>
                <h3 className="text-base font-semibold font-[family-name:var(--font-syne)] mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link href="/swipe">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button className="rounded-full px-8 h-11 bg-gradient-to-r from-violet-600 to-blue-500 text-white font-semibold shadow-lg shadow-violet-500/20 border-0 gap-2">
                Try It Now <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </section>

      {/* Tech Stack */}
      <section className="px-4 max-w-3xl mx-auto mb-24">
        <motion.h2
          className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Built With
        </motion.h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {techUsed.map((tech, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -2 }}
              className="flex items-center gap-3 p-4 rounded-xl bg-card/30 backdrop-blur-sm border border-white/[0.06]"
            >
              <tech.icon className="h-6 w-6 shrink-0" style={{ color: tech.color }} />
              <div>
                <h4 className="text-sm font-medium">{tech.name}</h4>
                <p className="text-[11px] text-muted-foreground">{tech.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Creator */}
      <motion.footer
        className="text-center px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
          <span>Made with</span>
          <Heart className="h-3.5 w-3.5 text-rose-400 fill-rose-400" />
          <span>by</span>
          <a
            href="https://khyaatikhanna.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground hover:text-violet-400 transition-colors"
          >
            Khyaati Khanna
          </a>
        </div>
        <p className="text-[10px] text-muted-foreground/50 mt-2">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </motion.footer>

      <div className="h-20 md:hidden" />
    </div>
  );
}
