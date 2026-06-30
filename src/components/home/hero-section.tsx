"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap, Shield, Wand2 } from "lucide-react";
import Link from "next/link";
import { SearchBox } from "@/components/common/search-box";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const floatingBadges = [
  { icon: Zap, label: "100+ Tools", color: "from-amber-500 to-yellow-500", x: -20, y: -60 },
  { icon: Shield, label: "100% Free", color: "from-emerald-500 to-teal-500", x: 30, y: 40 },
  { icon: Sparkles, label: "No Signup", color: "from-violet-500 to-purple-500", x: -30, y: 20 },
  { icon: Wand2, label: "AI Powered", color: "from-pink-500 to-rose-500", x: 15, y: -40 },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32 hero-gradient">
      {/* Animated mesh gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-violet-500/20 to-primary/20 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-pink-500/20 to-amber-500/20 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 15, 0], y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-blue-500/10 to-emerald-500/10 blur-3xl"
        />
        
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgb(99 102 241 / 1) 1px, transparent 1px), linear-gradient(to right, rgb(99 102 241 / 1) 1px, transparent 1px)`,
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex mb-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            <span>100+ Free Online Tools — No Account Needed</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 text-balance"
        >
          All Your{" "}
          <span className="gradient-text">Digital Tools</span>
          <br />
          In One Place
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance"
        >
          PDF tools, image editors, AI writing, developer utilities, SEO tools, calculators, and more.
          Free, fast, and privacy-first.
        </motion.p>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl mx-auto mb-8"
        >
          <SearchBox
            placeholder="Search 100+ tools... (e.g. 'image compressor', 'qr code')"
            size="lg"
          />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-3 flex-wrap"
        >
          <Link href="/tools">
            <Button variant="gradient" size="lg" className="gap-2 text-base font-semibold">
              Explore All Tools
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <Link href="/tools/developer/json-formatter">
            <Button variant="outline" size="lg" className="gap-2 text-base">
              Try JSON Formatter
            </Button>
          </Link>
        </motion.div>

        {/* Feature Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-3"
        >
          {floatingBadges.map((badge, i) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
              className="flex items-center gap-2 rounded-xl border border-border/50 bg-card px-4 py-2 shadow-sm"
            >
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br ${badge.color} text-white`}
              >
                <badge.icon className="h-3.5 w-3.5" />
              </div>
              <span className="text-sm font-medium">{badge.label}</span>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 1 }}
            className="flex items-center gap-2 rounded-xl border border-border/50 bg-card px-4 py-2 shadow-sm"
          >
            <div className="flex -space-x-1.5">
              {["🟢", "🔵", "🟣"].map((emoji, j) => (
                <div
                  key={j}
                  className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-background bg-muted text-xs"
                >
                  {emoji}
                </div>
              ))}
            </div>
            <span className="text-sm font-medium">10k+ happy users</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
