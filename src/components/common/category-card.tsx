"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Category } from "@/types";
import { DynamicIcon } from "@/components/common/dynamic-icon";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  return (
    <Link href={`/tools/${category.id}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        whileHover={{ y: -4, scale: 1.02 }}
        className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-5 transition-all duration-300 hover:border-transparent hover:shadow-xl cursor-pointer h-full"
      >
        {/* Gradient background on hover */}
        <div
          className={cn(
            "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300",
            category.gradient
          )}
          style={{ opacity: 0 }}
        />
        <div
          className={cn(
            "absolute inset-0 rounded-2xl bg-gradient-to-br transition-opacity duration-300 group-hover:opacity-5 opacity-0",
            category.gradient
          )}
        />

        {/* Icon */}
        <div className="relative mb-4">
          <div
            className={cn(
              "inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md group-hover:scale-110 transition-transform duration-300",
              category.gradient
            )}
          >
            <DynamicIcon name={category.icon} className="h-6 w-6" />
          </div>
        </div>

        {/* Content */}
        <div className="relative">
          <h3 className="font-semibold text-base mb-1.5 group-hover:text-foreground transition-colors">
            {category.name}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            {category.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              {category.toolCount} tools
            </span>
            <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200">
              Explore <ArrowRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
