import { Metadata } from "next";
import { notFound } from "next/navigation";
import { TOOLS, getToolBySlug, getRelatedTools } from "@/lib/tools-data";
import { DynamicIcon } from "@/components/common/dynamic-icon";
import { ToolCard } from "@/components/common/tool-card";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";

interface ToolPageProps {
  params: Promise<{
    category: string;
    tool: string;
  }>;
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const tool = getToolBySlug(resolvedParams.category, resolvedParams.tool);
  if (!tool) return { title: "Tool Not Found" };

  return {
    title: `${tool.name} — Free Online Tool`,
    description: tool.description,
    keywords: tool.keywords || [],
  };
}

export async function generateStaticParams() {
  return TOOLS.map((t) => ({
    category: t.category,
    tool: t.slug,
  }));
}

// Map tool slugs to their dynamic components
const ToolComponents: Record<string, React.ComponentType<any>> = {
  "json-formatter": dynamic(() => import("@/components/tools/developer/json-formatter")),
  "password-generator": dynamic(() => import("@/components/tools/security/password-generator")),
  "qr-code-generator": dynamic(() => import("@/components/tools/social/qr-code-generator")),
  "age-calculator": dynamic(() => import("@/components/tools/calculator/age-calculator")),
  // Fallback for tools not yet implemented
};

function PlaceholderTool({ name }: { name: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center border border-dashed border-border rounded-2xl bg-muted/20">
      <h3 className="text-2xl font-bold mb-2">{name}</h3>
      <p className="text-muted-foreground">This tool is currently under development. Check back soon!</p>
    </div>
  );
}

export default async function ToolPage({ params }: ToolPageProps) {
  const resolvedParams = await params;
  const tool = getToolBySlug(resolvedParams.category, resolvedParams.tool);

  if (!tool) {
    notFound();
  }

  const relatedTools = getRelatedTools(tool, 4);
  const ToolComponent = ToolComponents[tool.slug] || (() => <PlaceholderTool name={tool.name} />);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Tool Header */}
        <div className="mb-10 text-center">
          <div
            className={cn(
              "mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-xl",
              tool.gradient
            )}
          >
            <DynamicIcon name={tool.icon} className="h-10 w-10" />
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            {tool.name}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {tool.description}
          </p>
        </div>

        {/* Tool Workspace */}
        <div className="mb-16 rounded-3xl border border-border/50 bg-card p-4 sm:p-6 lg:p-8 shadow-sm">
          <ToolComponent tool={tool} />
        </div>

        {/* About Tool (SEO) */}
        {tool.longDescription && (
          <div className="mb-16 prose prose-slate dark:prose-invert max-w-none">
            <h2 className="text-2xl font-bold mb-4">About {tool.name}</h2>
            <div dangerouslySetInnerHTML={{ __html: tool.longDescription }} />
          </div>
        )}

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <div>
            <h2 className="mb-6 text-2xl font-bold">Related Tools</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {relatedTools.map((t, i) => (
                <ToolCard key={t.id} tool={t} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
