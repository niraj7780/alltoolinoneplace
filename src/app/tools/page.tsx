import { Metadata } from "next";
import { CATEGORIES, getToolsByCategory } from "@/lib/tools-data";
import { CategoryCard } from "@/components/common/category-card";
import { ToolCard } from "@/components/common/tool-card";

export const metadata: Metadata = {
  title: "All Tools",
  description: "Browse all 100+ free online tools on TechTools Pro.",
};

export default function AllToolsPage() {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-4">All Tools</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our complete collection of 100+ free tools. No signup required.
          </p>
        </div>

        <div className="space-y-20">
          {CATEGORIES.map((category) => {
            const tools = getToolsByCategory(category.id);
            if (tools.length === 0) return null;

            return (
              <div key={category.id} id={category.id} className="scroll-mt-24">
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                      <span className={`bg-gradient-to-br ${category.gradient} text-transparent bg-clip-text`}>
                        {category.name}
                      </span>
                    </h2>
                    <p className="text-muted-foreground">{category.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {tools.map((tool, i) => (
                    <ToolCard key={tool.id} tool={tool} index={i} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
