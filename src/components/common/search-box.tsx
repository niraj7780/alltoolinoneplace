"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { searchTools } from "@/lib/tools-data";
import { Tool } from "@/types";
import { cn } from "@/lib/utils";
import { DynamicIcon } from "@/components/common/dynamic-icon";

interface SearchBoxProps {
  placeholder?: string;
  className?: string;
  size?: "default" | "lg";
  autoFocus?: boolean;
}

export function SearchBox({
  placeholder = "Search 100+ tools...",
  className,
  size = "default",
  autoFocus = false,
}: SearchBoxProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Tool[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim()) {
      const found = searchTools(query);
      setResults(found);
      setIsOpen(true);
      setActiveIndex(-1);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navigateTo = useCallback(
    (tool: Tool) => {
      router.push(`/tools/${tool.category}/${tool.slug}`);
      setQuery("");
      setIsOpen(false);
      inputRef.current?.blur();
    },
    [router]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && results[activeIndex]) {
        navigateTo(results[activeIndex]);
      } else if (results[0]) {
        navigateTo(results[0]);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  const isLarge = size === "lg";

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {/* Input */}
      <div
        className={cn(
          "flex items-center gap-3 rounded-2xl border border-border/50 bg-background/80 backdrop-blur-sm shadow-sm transition-all duration-200 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 focus-within:shadow-lg focus-within:shadow-primary/5",
          isLarge ? "px-5 py-4" : "px-4 py-2.5"
        )}
      >
        <Search
          className={cn(
            "shrink-0 text-muted-foreground",
            isLarge ? "h-5 w-5" : "h-4 w-4"
          )}
        />
        <input
          ref={inputRef}
          id="main-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query && setIsOpen(true)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className={cn(
            "flex-1 bg-transparent outline-none placeholder:text-muted-foreground/70",
            isLarge ? "text-lg" : "text-sm"
          )}
          aria-label="Search tools"
          aria-autocomplete="list"
          aria-expanded={isOpen}
          role="combobox"
        />
        {query ? (
          <button
            onClick={() => { setQuery(""); setResults([]); setIsOpen(false); }}
            className="rounded-lg p-1 hover:bg-accent text-muted-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <kbd className="hidden md:inline-flex items-center gap-1 rounded-lg border border-border bg-muted px-2 py-1 text-xs text-muted-foreground font-mono">
            <span>⌘</span>K
          </kbd>
        )}
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 z-50 overflow-hidden rounded-2xl border border-border/50 bg-popover shadow-xl shadow-black/10"
            role="listbox"
          >
            <div className="p-2">
              <p className="px-3 py-1.5 text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <Sparkles className="h-3 w-3" />
                {results.length} results for &ldquo;{query}&rdquo;
              </p>
              {results.map((tool, i) => (
                <button
                  key={tool.id}
                  id={`search-result-${i}`}
                  onClick={() => navigateTo(tool)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all",
                    i === activeIndex
                      ? "bg-accent text-accent-foreground"
                      : "hover:bg-accent/50"
                  )}
                  role="option"
                  aria-selected={i === activeIndex}
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white",
                      tool.gradient
                    )}
                  >
                    <DynamicIcon name={tool.icon} className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{tool.name}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {tool.category.charAt(0).toUpperCase() + tool.category.slice(1)} • {tool.description}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
