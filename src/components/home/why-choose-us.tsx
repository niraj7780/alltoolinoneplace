"use client";

import { motion } from "framer-motion";
import { Lock, Zap, Globe, Heart, Code2, Shield } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Blazing Fast",
    description:
      "Client-side processing means your files never leave your browser. Instant results.",
    color: "from-amber-500 to-yellow-500",
  },
  {
    icon: Shield,
    title: "100% Private",
    description:
      "We don't store your files. Everything is processed locally in your browser.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Lock,
    title: "No Login Required",
    description:
      "All tools work without creating an account. Just open and use immediately.",
    color: "from-primary to-violet-500",
  },
  {
    icon: Globe,
    title: "Works Everywhere",
    description:
      "Fully responsive design works on desktop, tablet, and mobile devices.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Code2,
    title: "Modern Technology",
    description:
      "Built with Next.js 15, React 19, and the latest web standards for the best experience.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Heart,
    title: "Always Free",
    description:
      "All 100+ tools are completely free. No hidden charges, no premium plans.",
    color: "from-orange-500 to-red-500",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            Why TechTools Pro
          </p>
          <h2 className="section-title mb-3">
            The Smarter Way to Work Online
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Everything you need to be productive, all in one place, all for free.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl border border-border/50 bg-card p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300 overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-300`}
              />
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} text-white mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
