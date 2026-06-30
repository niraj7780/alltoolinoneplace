"use client";

import { motion } from "framer-motion";
import { Users, Wrench, Zap, Star } from "lucide-react";

const stats = [
  {
    icon: Wrench,
    value: "100+",
    label: "Free Tools",
    description: "Ready to use",
    color: "from-primary to-violet-500",
  },
  {
    icon: Users,
    value: "10K+",
    label: "Monthly Users",
    description: "And growing",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Zap,
    value: "0",
    label: "Signup Required",
    description: "Just use it",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Star,
    value: "4.9★",
    label: "User Rating",
    description: "Loved by users",
    color: "from-pink-500 to-rose-500",
  },
];

export function StatsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative text-center p-6 rounded-2xl border border-border/50 bg-card overflow-hidden group hover:shadow-lg transition-all duration-300"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white mb-4 shadow-md`}
              >
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="text-3xl font-extrabold tracking-tight mb-1">
                {stat.value}
              </div>
              <div className="font-semibold text-sm mb-0.5">{stat.label}</div>
              <div className="text-xs text-muted-foreground">{stat.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
