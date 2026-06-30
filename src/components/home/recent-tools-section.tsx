"use client";

import { motion } from "framer-motion";
import { ToolCard } from "@/components/common/tool-card";
import { useRecentTools } from "@/hooks/use-tools";

export function RecentToolsSection() {
  const { recentTools } = useRecentTools();

  if (recentTools.length === 0) return null;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border/50">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Recently Used</h2>
            <p className="text-sm text-muted-foreground">Jump back into your recent tools</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {recentTools.slice(0, 5).map(({ tool }, i) => (
            <ToolCard key={`recent-${tool.id}`} tool={tool} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
