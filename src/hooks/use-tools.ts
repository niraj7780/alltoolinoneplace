"use client";
import { useLocalStorage } from "./use-local-storage";
import { RecentTool, FavoriteTool } from "@/types";
import { TOOLS } from "@/lib/tools-data";

const MAX_RECENT = 10;

export function useRecentTools() {
  const [recentTools, setRecentTools] = useLocalStorage<RecentTool[]>(
    "techtools-recent",
    []
  );

  const addRecentTool = (toolId: string) => {
    setRecentTools((prev) => {
      const filtered = prev.filter((t) => t.id !== toolId);
      return [{ id: toolId, visitedAt: Date.now() }, ...filtered].slice(
        0,
        MAX_RECENT
      );
    });
  };

  const recentToolsData = recentTools
    .map((rt) => ({
      ...rt,
      tool: TOOLS.find((t) => t.id === rt.id),
    }))
    .filter((rt) => rt.tool !== undefined);

  return { recentTools: recentToolsData, addRecentTool };
}

export function useFavoriteTools() {
  const [favorites, setFavorites] = useLocalStorage<FavoriteTool[]>(
    "techtools-favorites",
    []
  );

  const toggleFavorite = (toolId: string) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f.id === toolId);
      if (exists) {
        return prev.filter((f) => f.id !== toolId);
      }
      return [...prev, { id: toolId, addedAt: Date.now() }];
    });
  };

  const isFavorite = (toolId: string) =>
    favorites.some((f) => f.id === toolId);

  const favoriteToolsData = favorites
    .map((ft) => ({
      ...ft,
      tool: TOOLS.find((t) => t.id === ft.id),
    }))
    .filter((ft) => ft.tool !== undefined);

  return { favorites: favoriteToolsData, toggleFavorite, isFavorite };
}
