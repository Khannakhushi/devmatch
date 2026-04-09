"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { XIcon, HeartIcon, Star, TrendingUp, RotateCcw } from "lucide-react";
import { useSoundEffect } from "@/hooks/use-sound-effect";
import { Tech } from "@/lib/data";
import * as Si from "react-icons/si";
import { Badge } from "@/components/ui/badge";

// Popular/trending techs
const trendingTechs = [
  "react",
  "nextjs",
  "typescript",
  "tailwind",
  "rust",
  "go",
  "docker",
  "svelte",
];

// Category border gradients
const categoryGradients: Record<string, string> = {
  frontend: "from-blue-400/30 via-cyan-400/30 to-blue-400/30",
  backend: "from-emerald-400/30 via-green-400/30 to-emerald-400/30",
  database: "from-amber-400/30 via-yellow-400/30 to-amber-400/30",
  language: "from-violet-400/30 via-purple-400/30 to-violet-400/30",
  cloud: "from-sky-400/30 via-blue-300/30 to-sky-400/30",
  mobile: "from-rose-400/30 via-pink-400/30 to-rose-400/30",
  devops: "from-orange-400/30 via-red-400/30 to-orange-400/30",
  tools: "from-indigo-400/30 via-violet-400/30 to-indigo-400/30",
};

const categoryAccent: Record<string, string> = {
  frontend: "text-blue-400",
  backend: "text-emerald-400",
  database: "text-amber-400",
  language: "text-violet-400",
  cloud: "text-sky-400",
  mobile: "text-rose-400",
  devops: "text-orange-400",
  tools: "text-indigo-400",
};

interface Props {
  tech: Tech;
  active: boolean;
  onVote: (direction: "left" | "right") => void;
  onSuperLike?: () => void;
  likedTech?: string[];
}

export function TechCard({ tech, active, onVote, onSuperLike, likedTech = [] }: Props) {
  const [isAnimating, setIsAnimating] = React.useState(false);
  const [showDetails, setShowDetails] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-12, 0, 12]);
  const scale = useTransform(x, [-200, -100, 0, 100, 200], [0.92, 0.96, 1, 0.96, 0.92]);
  const leftOpacity = useTransform(x, [-150, -60, 0], [1, 0.5, 0]);
  const rightOpacity = useTransform(x, [0, 60, 150], [0, 0.5, 1]);

  const { playSwipeSound } = useSoundEffect();

  const isTrending = trendingTechs.includes(tech.id);

  // Simple compatibility score based on already-liked techs
  const compatScore = React.useMemo(() => {
    if (likedTech.length === 0) return null;
    return Math.min(98, 60 + likedTech.length * 8 + (isTrending ? 10 : 0));
  }, [likedTech.length, isTrending]);

  const resetPosition = () => {
    animate(x, 0, { duration: 0.2 });
    animate(y, 0, { duration: 0.2 });
    setIsAnimating(false);
  };

  const handleSwipe = (direction: "left" | "right") => {
    if (isAnimating) return;
    setIsAnimating(true);
    const targetX = direction === "right" ? 350 : -350;
    animate(x, targetX, {
      type: "spring",
      damping: 25,
      stiffness: 200,
      onComplete: () => {
        playSwipeSound(direction === "right" ? "like" : "dislike");
        onVote(direction);
      },
    });
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: { velocity: { x: number }; offset: { x: number } }
  ) => {
    if (isAnimating) return;
    const threshold = 100;
    const { velocity, offset } = info;
    if (Math.abs(offset.x) > threshold || Math.abs(velocity.x) > 500) {
      setIsAnimating(true);
      const direction = offset.x > 0 ? "right" : "left";
      animate(x, direction === "right" ? 350 : -350, {
        type: "spring",
        damping: 25,
        stiffness: 200,
        onComplete: () => {
          playSwipeSound(direction === "right" ? "like" : "dislike");
          onVote(direction);
        },
      });
    } else {
      resetPosition();
    }
  };

  const IconComponent = Si[tech.icon as keyof typeof Si];
  const gradient = categoryGradients[tech.category] || categoryGradients.tools;
  const accent = categoryAccent[tech.category] || "text-violet-400";

  const hasPros = tech.pros && Array.isArray(tech.pros);
  const hasCons = tech.cons && Array.isArray(tech.cons);

  const stopPropagation = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <motion.div
      ref={cardRef}
      style={{
        x,
        y,
        rotate,
        scale,
        position: "absolute",
        width: "100%",
        zIndex: active ? 10 : 1,
        perspective: "1200px",
      }}
      drag={active && !isAnimating ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      whileTap={{ scale: active && !isAnimating ? 1.01 : 1 }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "cursor-grab touch-none active:cursor-grabbing",
        !active && "pointer-events-none"
      )}
    >
      {/* Outer glow ring */}
      <div className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-br ${gradient} opacity-60`} />

      <div className="relative overflow-hidden rounded-2xl bg-card/90 backdrop-blur-xl shadow-2xl shadow-black/20 min-h-[480px]">
        {/* Card flip container */}
        <div
          className="relative w-full h-full"
          style={{
            transform: showDetails ? "rotateY(180deg)" : "rotateY(0deg)",
            transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* ===== FRONT ===== */}
          <div
            className="absolute w-full h-full p-6 cursor-pointer"
            style={{ backfaceVisibility: "hidden" }}
            onClick={() => setShowDetails(true)}
          >
            <div className="relative flex flex-col items-center pt-2">
              {/* Swipe indicators */}
              <div className="pointer-events-none absolute left-0 right-0 top-0 flex justify-between px-2">
                <motion.div
                  style={{ opacity: leftOpacity }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/20 border border-red-500/30"
                >
                  <XIcon className="size-4 text-red-400" />
                  <span className="text-xs font-medium text-red-400">NOPE</span>
                </motion.div>
                <motion.div
                  style={{ opacity: rightOpacity }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30"
                >
                  <HeartIcon className="size-4 text-emerald-400" />
                  <span className="text-xs font-medium text-emerald-400">LIKE</span>
                </motion.div>
              </div>

              {/* Category + Trending badges */}
              <div className="flex items-center gap-2 mt-8 mb-5">
                <Badge
                  variant="outline"
                  className={`capitalize text-xs border-white/[0.08] bg-white/[0.04] ${accent}`}
                >
                  {tech.category}
                </Badge>
                {isTrending && (
                  <Badge className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 gap-1">
                    <TrendingUp className="h-3 w-3" /> Trending
                  </Badge>
                )}
              </div>

              {/* Tech Icon */}
              <motion.div
                className="flex items-center justify-center size-28 mb-6"
                whileHover={{ scale: 1.08, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                {IconComponent && (
                  <IconComponent
                    className="size-20 drop-shadow-lg"
                    style={{ color: getIconColor(tech.id) }}
                  />
                )}
              </motion.div>

              {/* Tech Name */}
              <h3 className="text-2xl font-[family-name:var(--font-syne)] font-bold mb-1">
                {tech.name}
              </h3>
              <p className="text-sm text-muted-foreground text-center max-w-[280px] line-clamp-2 mb-2">
                {tech.description}
              </p>

              {/* Compatibility score */}
              {compatScore && likedTech.length > 0 && (
                <div className="flex items-center gap-1.5 mt-1 mb-3 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.06]">
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background:
                        compatScore > 80
                          ? "#34d399"
                          : compatScore > 60
                          ? "#fbbf24"
                          : "#f87171",
                    }}
                  />
                  <span className="text-[11px] text-muted-foreground">
                    {compatScore}% compatible with your stack
                  </span>
                </div>
              )}

              {/* Tap to flip hint */}
              <p className="text-[10px] text-muted-foreground/40 flex items-center gap-1 mt-1 mb-4">
                <RotateCcw className="h-3 w-3" /> Tap to see details
              </p>

              {/* Action buttons */}
              <div className="flex items-center gap-4 mt-auto">
                <motion.button
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex items-center justify-center size-14 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 backdrop-blur-sm transition-colors hover:bg-red-500/20"
                  onClick={(e) => {
                    stopPropagation(e);
                    handleSwipe("left");
                  }}
                >
                  <XIcon className="size-6" />
                </motion.button>

                {onSuperLike && (
                  <motion.button
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex items-center justify-center size-10 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 backdrop-blur-sm transition-colors hover:bg-amber-500/20"
                    onClick={(e) => {
                      stopPropagation(e);
                      onSuperLike();
                    }}
                  >
                    <Star className="size-5" />
                  </motion.button>
                )}

                <motion.button
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex items-center justify-center size-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 backdrop-blur-sm transition-colors hover:bg-emerald-500/20"
                  onClick={(e) => {
                    stopPropagation(e);
                    handleSwipe("right");
                  }}
                >
                  <HeartIcon className="size-6" />
                </motion.button>
              </div>
            </div>
          </div>

          {/* ===== BACK ===== */}
          <div
            className="absolute w-full h-full p-6 cursor-pointer overflow-y-auto"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            onClick={() => setShowDetails(false)}
          >
            <div className="flex flex-col gap-3">
              <motion.button
                className="absolute right-4 top-4 p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDetails(false);
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <XIcon className="size-4 text-muted-foreground" />
              </motion.button>

              <div className="flex items-center gap-3 mb-1">
                {IconComponent && (
                  <div className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                    <IconComponent
                      className="size-10"
                      style={{ color: getIconColor(tech.id) }}
                    />
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-[family-name:var(--font-syne)] font-bold">
                    {tech.name}
                  </h3>
                  <Badge
                    variant="outline"
                    className={`capitalize text-xs mt-0.5 border-white/[0.08] ${accent}`}
                  >
                    {tech.category}
                  </Badge>
                </div>
              </div>

              <div className="border-t border-b border-white/[0.06] py-3 my-1">
                <p className="text-sm leading-relaxed">{tech.description}</p>
              </div>

              {hasPros && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1.5">
                    Advantages
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {(tech.pros as string[]).map((pro, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-400 mt-0.5 text-xs">+</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {hasCons && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1.5">
                    Considerations
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {(tech.cons as string[]).map((con, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber-400 mt-0.5 text-xs">~</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Back-side action buttons */}
              <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-white/[0.06]">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex items-center justify-center size-12 rounded-full bg-red-500/10 border border-red-500/20 text-red-400"
                  onClick={(e) => {
                    stopPropagation(e);
                    handleSwipe("left");
                  }}
                >
                  <XIcon className="size-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex items-center justify-center size-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                  onClick={(e) => {
                    stopPropagation(e);
                    handleSwipe("right");
                  }}
                >
                  <HeartIcon className="size-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function getIconColor(techId: string): string {
  const colors: Record<string, string> = {
    react: "#61DAFB",
    nextjs: "#FFFFFF",
    typescript: "#3178C6",
    tailwind: "#06B6D4",
    mongodb: "#47A248",
    postgres: "#336791",
    express: "#FFFFFF",
    nodejs: "#339933",
    graphql: "#E10098",
    prisma: "#2D3748",
    reactquery: "#FF4154",
    redux: "#764ABC",
    firebase: "#FFCA28",
    supabase: "#3ECF8E",
    aws: "#FF9900",
    vue: "#4FC08D",
    angular: "#DD0031",
    svelte: "#FF3E00",
    django: "#092E20",
    flask: "#FFFFFF",
    spring: "#6DB33F",
    dotnet: "#512BD4",
    mysql: "#4479A1",
    redis: "#DC382D",
    javascript: "#F7DF1E",
    python: "#3776AB",
    rust: "#DEA584",
    go: "#00ADD8",
    gcp: "#4285F4",
    azure: "#0078D4",
    vercel: "#FFFFFF",
    docker: "#2496ED",
    kubernetes: "#326CE5",
    styledcomponents: "#DB7093",
    flutter: "#02569B",
    swift: "#F05138",
    kotlin: "#7F52FF",
    jest: "#C21325",
    cypress: "#17202C",
    github: "#FFFFFF",
    gitlab: "#FC6D26",
  };
  return colors[techId] || "#AAAAAA";
}
