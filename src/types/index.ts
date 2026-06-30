// Tool Category Types
export type ToolCategory =
  | "pdf"
  | "image"
  | "audio"
  | "video"
  | "ai"
  | "developer"
  | "security"
  | "seo"
  | "social"
  | "calculator";

export interface Tool {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription?: string;
  category: ToolCategory;
  icon: string;
  tags: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  isPopular?: boolean;
  requiresUpload?: boolean;
  requiresApiKey?: boolean;
  apiKeyService?: string;
  color: string;
  gradient: string;
  keywords?: string[];
}

export interface Category {
  id: ToolCategory;
  name: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
  toolCount: number;
}

export interface SearchResult {
  tool: Tool;
  score: number;
}

export interface RecentTool {
  id: string;
  visitedAt: number;
}

export interface FavoriteTool {
  id: string;
  addedAt: number;
}

// Tool Page Props
export interface ToolPageProps {
  params: Promise<{
    category: string;
    tool: string;
  }>;
}

// Common UI Props
export interface FileUploadState {
  file: File | null;
  preview: string | null;
  error: string | null;
  isLoading: boolean;
  progress: number;
}

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info" | "warning";
  title: string;
  description?: string;
}

// Tool Option Types
export interface SelectOption {
  label: string;
  value: string;
}

export interface RangeOption {
  min: number;
  max: number;
  step: number;
  default: number;
}

// SEO Metadata
export interface ToolSEO {
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
  ogImage?: string;
}
