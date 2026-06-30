"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Wrench, Menu, X, ChevronDown, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SearchBox } from "@/components/common/search-box";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Button } from "@/components/ui/button";
import { CATEGORIES } from "@/lib/tools-data";
import { cn } from "@/lib/utils";
import { DynamicIcon } from "@/components/common/dynamic-icon";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/50 backdrop-blur-xl bg-background/80 shadow-sm"
          : "bg-background"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="TechTools Pro Home">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl gradient-bg shadow-md">
            <Wrench className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-lg hidden sm:block">
            Tech<span className="gradient-text">Tools</span> Pro
          </span>
        </Link>

        {/* Desktop Search */}
        <div className="flex-1 hidden md:block max-w-md">
          <SearchBox />
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {/* Categories Dropdown */}
          <div className="relative">
            <Button
              id="categories-menu-btn"
              variant="ghost"
              className="gap-1.5"
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              aria-expanded={categoriesOpen}
              aria-haspopup="true"
            >
              <Layers className="h-4 w-4" />
              Categories
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  categoriesOpen && "rotate-180"
                )}
              />
            </Button>
            <AnimatePresence>
              {categoriesOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setCategoriesOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-2 w-80 rounded-2xl border border-border/50 bg-popover shadow-xl z-50 overflow-hidden"
                    role="menu"
                  >
                    <div className="p-3 grid grid-cols-2 gap-1">
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/tools/${cat.id}`}
                          onClick={() => setCategoriesOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-accent transition-colors group"
                          role="menuitem"
                        >
                          <div
                            className={cn(
                              "flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-white shrink-0",
                              cat.gradient
                            )}
                          >
                            <DynamicIcon name={cat.icon} className="h-3.5 w-3.5" />
                          </div>
                          <div>
                            <p className="text-sm font-medium leading-none">{cat.name}</p>
                            <p className="text-xs text-muted-foreground">{cat.toolCount} tools</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <Link href="/tools">
            <Button variant="ghost">All Tools</Button>
          </Link>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2 ml-auto lg:ml-0">
          <ThemeToggle />
          <Button
            id="mobile-menu-btn"
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-border/50 overflow-hidden"
          >
            <div className="p-4 space-y-4">
              <SearchBox />
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground px-2 mb-2">Categories</p>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/tools/${cat.id}`}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-accent transition-colors"
                  >
                    <div
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-white",
                        cat.gradient
                      )}
                    >
                      <DynamicIcon name={cat.icon} className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-sm font-medium">{cat.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{cat.toolCount}</span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
