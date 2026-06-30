"use client";

import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ToolCard } from "@/components/common/tool-card";
import { getFeaturedTools, getPopularTools, getTrendingTools, getNewTools } from "@/lib/tools-data";

export function FeaturedToolsSection() {
  const popular = getPopularTools(8);
  const featured = getFeaturedTools(8);
  const trending = getTrendingTools(8);
  const newest = getNewTools(8);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            Top Picks
          </p>
          <h2 className="section-title mb-3">
            Most Loved Tools
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Discover the tools our users love most
          </p>
        </motion.div>

        <Tabs defaultValue="popular">
          <div className="flex justify-center mb-8">
            <TabsList className="h-auto p-1 gap-1">
              <TabsTrigger value="popular" className="px-5 py-2 rounded-xl">
                🔥 Popular
              </TabsTrigger>
              <TabsTrigger value="featured" className="px-5 py-2 rounded-xl">
                ⭐ Featured
              </TabsTrigger>
              <TabsTrigger value="trending" className="px-5 py-2 rounded-xl">
                📈 Trending
              </TabsTrigger>
              <TabsTrigger value="new" className="px-5 py-2 rounded-xl">
                ✨ New
              </TabsTrigger>
            </TabsList>
          </div>

          {[
            { value: "popular", tools: popular },
            { value: "featured", tools: featured },
            { value: "trending", tools: trending },
            { value: "new", tools: newest },
          ].map(({ value, tools }) => (
            <TabsContent key={value} value={value}>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {tools.map((tool, i) => (
                  <ToolCard key={tool.id} tool={tool} index={i} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
