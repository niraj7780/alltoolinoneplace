"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, Flame, Sparkles, TrendingUp } from "lucide-react";
import { Tool } from "@/types";
import { Badge } from "@/components/ui/badge";
import { DynamicIcon } from "@/components/common/dynamic-icon";
import { cn } from "@/lib/utils";
import { useFavoriteTools } from "@/hooks/use-tools";

interface ToolCardProps {
  tool: Tool;
  index?: number;
  variant?: "default" | "compact" | "featured";
}

export function ToolCard({ tool, index = 0, variant = "default" }: ToolCardProps) {
  const { toggleFavorite, isFavorite } = useFavoriteTools();
  const favorited = isFavorite(tool.id);

  const card = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="tool-card group h-full"
    >
      {/* Gradient glow on hover */}
      <div
        className={cn(
          "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300",
          `bg-gradient-to-br ${tool.gradient}`
        )}
        style={{ opacity: 0 }}
      />
      <div
        className={cn(
          "absolute inset-0 rounded-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-[0.03]",
          `bg-gradient-to-br ${tool.gradient}`
        )}
      />

      {/* Header */}
      <div className="relative flex items-start justify-between mb-3">
        <div
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md",
            tool.gradient
          )}
        >
          <DynamicIcon name={tool.icon} className="h-5 w-5" />
        </div>

        <div className="flex items-center gap-1.5">
          {tool.isNew && (
            <Badge variant="new" className="gap-1">
              <Sparkles className="h-2.5 w-2.5" />
              New
            </Badge>
          )}
          {tool.isTrending && !tool.isNew && (
            <Badge variant="trending" className="gap-1">
              <Flame className="h-2.5 w-2.5" />
              Hot
            </Badge>
          )}

          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(tool.id);
            }}
            className={cn(
              "p-1.5 rounded-lg transition-all",
              favorited
                ? "text-amber-400"
                : "text-muted-foreground/40 hover:text-muted-foreground opacity-0 group-hover:opacity-100"
            )}
            aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
          >
            <Star className="h-4 w-4" fill={favorited ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative">
        <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
          {tool.name}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {tool.description}
        </p>
      </div>

      {/* Footer */}
      <div className="relative mt-3 flex items-center justify-between">
        <span className="text-xs text-muted-foreground/60 capitalize">
          {tool.category}
        </span>
        <span className="flex items-center gap-1 text-xs text-primary/0 group-hover:text-primary transition-all duration-200 translate-x-1 group-hover:translate-x-0">
          Use tool <ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </motion.div>
  );

  return (
    <Link href={`/tools/${tool.category}/${tool.slug}`} className="h-full block">
      {card}
    </Link>
  );
}

export function ToolCardSkeleton() {
  return (
    <div className="tool-card animate-pulse">
      <div className="flex items-start justify-between mb-3">
        <div className="h-11 w-11 rounded-xl bg-muted" />
        <div className="h-5 w-12 rounded-full bg-muted" />
      </div>
      <div className="space-y-2">
        <div className="h-4 w-24 rounded bg-muted" />
        <div className="h-3 w-full rounded bg-muted" />
        <div className="h-3 w-3/4 rounded bg-muted" />
      </div>
    </div>
  );
}
