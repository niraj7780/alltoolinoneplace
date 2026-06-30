"use client";

import { motion } from "framer-motion";
import { CategoryCard } from "@/components/common/category-card";
import { CATEGORIES } from "@/lib/tools-data";

export function CategoriesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            Categories
          </p>
          <h2 className="section-title mb-3">
            Tools for Every Need
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Browse our curated collection of tools organized by category
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((category, i) => (
            <CategoryCard key={category.id} category={category} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
