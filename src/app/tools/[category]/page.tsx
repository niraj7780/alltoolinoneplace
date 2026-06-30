import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getToolsByCategory } from "@/lib/tools-data";
import { ToolCard } from "@/components/common/tool-card";
import { DynamicIcon } from "@/components/common/dynamic-icon";
import { cn } from "@/lib/utils";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const category = CATEGORIES.find((c) => c.id === resolvedParams.category);
  if (!category) return { title: "Category Not Found" };

  return {
    title: `${category.name} — Free Online Tools`,
    description: category.description,
  };
}

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({
    category: c.id,
  }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const category = CATEGORIES.find((c) => c.id === resolvedParams.category);

  if (!category) {
    notFound();
  }

  const tools = getToolsByCategory(category.id as any);

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div
            className={cn(
              "mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-xl",
              category.gradient
            )}
          >
            <DynamicIcon name={category.icon} className="h-10 w-10" />
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            {category.name}
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {category.description}. All tools are free to use with no limits.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {tools.map((tool, i) => (
            <ToolCard key={tool.id} tool={tool} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
