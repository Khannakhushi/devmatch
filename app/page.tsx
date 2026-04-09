"use client";

import { Button } from "@/components/ui/button";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Link from "next/link";
import * as React from "react";
import * as Si from "react-icons/si";
import { Zap, Sparkles, ArrowRight, Layers, Brain } from "lucide-react";

// Three depth layers of falling icons
const iconLayers = [
  // Far (small, slow, blurry)
  [
    { icon: Si.SiRust, color: "#DEA584", size: 18 },
    { icon: Si.SiGraphql, color: "#E10098", size: 16 },
    { icon: Si.SiKubernetes, color: "#326CE5", size: 20 },
    { icon: Si.SiGo, color: "#00ADD8", size: 18 },
    { icon: Si.SiRedis, color: "#DC382D", size: 16 },
  ],
  // Mid (medium, moderate speed)
  [
    { icon: Si.SiReact, color: "#61DAFB", size: 28 },
    { icon: Si.SiPython, color: "#3776AB", size: 26 },
    { icon: Si.SiDocker, color: "#2496ED", size: 30 },
    { icon: Si.SiVuedotjs, color: "#4FC08D", size: 24 },
    { icon: Si.SiMongodb, color: "#47A248", size: 26 },
    { icon: Si.SiJavascript, color: "#F7DF1E", size: 24 },
  ],
  // Near (large, fast, crisp)
  [
    { icon: Si.SiTypescript, color: "#3178C6", size: 38 },
    { icon: Si.SiNextdotjs, color: "#ffffff", size: 36 },
    { icon: Si.SiTailwindcss, color: "#06B6D4", size: 34 },
    { icon: Si.SiNodedotjs, color: "#339933", size: 36 },
  ],
];

const layerConfig = [
  { speed: 35, opacity: 0.08, blur: "blur-[2px]", glow: false },
  { speed: 22, opacity: 0.15, blur: "blur-[0.5px]", glow: true },
  { speed: 15, opacity: 0.25, blur: "", glow: true },
];

const stats = [
  { label: "Technologies", value: "60+", icon: Layers },
  { label: "Categories", value: "8", icon: Sparkles },
  { label: "AI Powered", value: "Yes", icon: Brain },
];

const taglines = [
  "Swipe right on your perfect tech stack.",
  "Discover tools you'll actually love.",
  "Build your dream developer toolkit.",
];

function FallingIcon({
  icon: IconComp,
  color,
  size,
  speed,
  opacity,
  blur,
  glow,
  index,
  total,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement> & { size?: number; color?: string }>;
  color: string;
  size: number;
  speed: number;
  opacity: number;
  blur: string;
  glow: boolean;
  index: number;
  total: number;
}) {
  const startX = ((index + 0.5) / total) * 100;
  const drift = index % 2 === 0 ? 40 : -40;
  const delay = index * 1.8;

  return (
    <motion.div
      className={`absolute pointer-events-none ${blur}`}
      style={{ left: `${startX}%`, top: "-5%" }}
      animate={{
        top: ["−5%", "105%"],
        x: [0, drift, 0],
        rotate: [0, index % 2 === 0 ? 180 : -180],
      }}
      transition={{
        duration: speed,
        repeat: Infinity,
        delay,
        ease: "linear",
      }}
    >
      <div className="relative">
        {glow && (
          <div
            className="absolute inset-0 rounded-full animate-glow-pulse"
            style={{
              background: color,
              width: size * 2,
              height: size * 2,
              left: -size / 2,
              top: -size / 2,
              opacity: 0.15,
              filter: "blur(20px)",
            }}
          />
        )}
        <IconComp size={size} color={color} style={{ opacity }} />
      </div>
    </motion.div>
  );
}

function TypeWriter({ words }: { words: string[] }) {
  const [current, setCurrent] = React.useState(0);
  const [displayed, setDisplayed] = React.useState("");
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const word = words[current];
    const timeout = isDeleting ? 30 : 60;

    if (!isDeleting && displayed === word) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }
    if (isDeleting && displayed === "") {
      setIsDeleting(false);
      setCurrent((prev) => (prev + 1) % words.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayed(
        isDeleting ? word.slice(0, displayed.length - 1) : word.slice(0, displayed.length + 1)
      );
    }, timeout);

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, current, words]);

  return (
    <span>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-[2px] h-[1.1em] bg-violet-400 ml-0.5 align-middle"
      />
    </span>
  );
}

export default function Home() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const gridX = useTransform(mouseX, [0, 1], [-8, 8]);
  const gridY = useTransform(mouseY, [0, 1], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    mouseX.set(clientX / window.innerWidth);
    mouseY.set(clientY / window.innerHeight);
  };

  return (
    <main
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Dot grid with parallax */}
      <motion.div
        className="fixed inset-0 dot-grid opacity-50"
        style={{ x: gridX, y: gridY }}
      />

      {/* Aurora blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-violet-600/15 animate-aurora" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-500/10 animate-aurora"
          style={{ animationDelay: "-7s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-amber-500/5 animate-aurora"
          style={{ animationDelay: "-14s" }}
        />
      </div>

      {/* Falling icon layers */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {iconLayers.map((layer, layerIdx) =>
          layer.map((item, i) => (
            <FallingIcon
              key={`${layerIdx}-${i}`}
              icon={item.icon}
              color={item.color}
              size={item.size}
              speed={layerConfig[layerIdx].speed}
              opacity={layerConfig[layerIdx].opacity}
              blur={layerConfig[layerIdx].blur}
              glow={layerConfig[layerIdx].glow}
              index={i}
              total={layer.length}
            />
          ))
        )}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 pt-16 md:pt-0 max-w-3xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] backdrop-blur-sm text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3 text-amber-400" />
            <span>AI-powered tech discovery</span>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl md:text-8xl font-[family-name:var(--font-syne)] font-black tracking-tight leading-[0.9] mb-6"
        >
          <span className="bg-gradient-to-b from-foreground via-foreground to-muted-foreground/60 bg-clip-text text-transparent">
            Dev
          </span>
          <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-violet-400 bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]">
            Match
          </span>
        </motion.h1>

        {/* Typing tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg sm:text-xl text-muted-foreground mb-10 h-8 font-[family-name:var(--font-syne)]"
        >
          <TypeWriter words={taglines} />
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-14"
        >
          <Link href="/swipe" className="w-full sm:w-auto">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                className="w-full sm:w-auto relative overflow-hidden h-12 px-8 rounded-full bg-gradient-to-r from-violet-600 to-blue-500 text-white font-semibold text-base shadow-xl shadow-violet-500/20 hover:shadow-violet-500/40 transition-shadow border-0"
              >
                <Zap className="h-4 w-4 mr-2" />
                Start Swiping
                <ArrowRight className="h-4 w-4 ml-2" />
                {/* Animated border glow */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
                    backgroundSize: "200% 100%",
                  }}
                  animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
              </Button>
            </motion.div>
          </Link>
          <Link href="/swipe?mode=quick" className="w-full sm:w-auto">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-12 px-8 rounded-full border-white/[0.1] bg-white/[0.03] backdrop-blur-sm hover:bg-white/[0.06] text-sm font-medium"
              >
                <Brain className="h-4 w-4 mr-2 text-amber-400" />
                Quick Match
              </Button>
            </motion.div>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex items-center gap-8 sm:gap-12"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="flex flex-col items-center gap-1"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="flex items-center gap-1.5 text-foreground">
                  <Icon className="h-3.5 w-3.5 text-violet-400" />
                  <span className="text-xl sm:text-2xl font-[family-name:var(--font-syne)] font-bold">
                    {stat.value}
                  </span>
                </div>
                <span className="text-[11px] text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Tech stack preview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-12 flex items-center gap-2"
        >
          <span className="text-xs text-muted-foreground/50 mr-2">Built with</span>
          {[Si.SiReact, Si.SiNextdotjs, Si.SiTailwindcss, Si.SiTypescript].map(
            (Icon, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -2 }}
                className="flex items-center justify-center w-7 h-7 rounded-md bg-white/[0.04] border border-white/[0.06]"
              >
                <Icon className="w-3.5 h-3.5 text-muted-foreground/60" />
              </motion.div>
            )
          )}
        </motion.div>
      </div>

      {/* Bottom spacer for mobile tab bar */}
      <div className="h-20 md:hidden" />
    </main>
  );
}
