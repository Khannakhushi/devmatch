"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";
import { SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { HomeIcon, Layers, Info, Zap } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 100], [8, 20]);
  const bgOpacity = useTransform(scrollY, [0, 100], [0.5, 0.85]);

  const links = [
    { href: "/", label: "Home", icon: HomeIcon },
    { href: "/swipe", label: "Swipe", icon: Zap },
    { href: "/about", label: "About", icon: Info },
  ];

  return (
    <>
      {/* Desktop Nav */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 hidden md:flex h-16 items-center justify-between px-6 border-b border-white/[0.06]"
        style={{
          backdropFilter: useTransform(blur, (v) => `blur(${v}px)`),
          backgroundColor: useTransform(
            bgOpacity,
            (v) => `oklch(0.098 0.025 264 / ${v})`
          ),
        }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link href="/" className="flex items-center gap-2.5 group">
          <motion.div
            className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-violet-500/20"
            whileHover={{ scale: 1.05, rotate: -3 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <Layers className="h-4 w-4 text-white" />
          </motion.div>
          <span className="text-lg font-[family-name:var(--font-syne)] font-bold tracking-tight">
            DevMatch
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <div className="flex items-center gap-0.5 rounded-full bg-white/[0.04] border border-white/[0.06] p-1">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link key={link.href} href={link.href}>
                  <motion.div className="relative" whileTap={{ scale: 0.95 }}>
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-white/[0.08]"
                        layoutId="nav-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`relative gap-1.5 px-4 rounded-full text-sm transition-colors ${
                        isActive
                          ? "text-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{link.label}</span>
                    </Button>
                  </motion.div>
                </Link>
              );
            })}
          </div>

          <div className="ml-3 flex items-center gap-1.5">
            <a
              href="https://github.com/Khannakhushi/devmatch"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-8 w-8 rounded-full hover:bg-white/[0.06] transition-colors"
            >
              <SiGithub className="h-4 w-4" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </motion.nav>

      {/* Mobile Bottom Tab Bar */}
      <motion.nav
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden flex items-center justify-around h-16 border-t border-white/[0.06] bg-background/80 backdrop-blur-xl safe-area-bottom"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex flex-col items-center gap-0.5 py-1 relative"
            >
              {isActive && (
                <motion.div
                  className="absolute -top-px left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
                  layoutId="mobile-tab"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <motion.div
                whileTap={{ scale: 0.85 }}
                className={`flex items-center justify-center w-10 h-10 rounded-xl transition-colors ${
                  isActive ? "bg-white/[0.08]" : ""
                }`}
              >
                <Icon
                  className={`h-5 w-5 transition-colors ${
                    isActive ? "text-foreground" : "text-muted-foreground"
                  }`}
                />
              </motion.div>
              <span
                className={`text-[10px] transition-colors ${
                  isActive
                    ? "text-foreground font-medium"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </span>
            </Link>
          );
        })}
        <div className="flex flex-col items-center gap-0.5 py-1">
          <ThemeToggle />
          <span className="text-[10px] text-muted-foreground">Theme</span>
        </div>
      </motion.nav>
    </>
  );
}
