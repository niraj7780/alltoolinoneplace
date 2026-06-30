import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { CategoriesSection } from "@/components/home/categories-section";
import { FeaturedToolsSection } from "@/components/home/featured-tools-section";
import { StatsSection } from "@/components/home/stats-section";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { FaqSection } from "@/components/home/faq-section";
import { RecentToolsSection } from "@/components/home/recent-tools-section";

export const metadata: Metadata = {
  title: "TechTools Pro — 100+ Free Online Tools",
  description:
    "The most comprehensive collection of free online tools. PDF tools, image tools, developer tools, SEO tools, calculators and more. No signup required.",
};

export default function HomePage() {
  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "TechTools Pro",
            description: "100+ free online tools for developers, designers and creators",
            url: "https://techtoolspro.com",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://techtoolspro.com/tools?search={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />
      <HeroSection />
      <RecentToolsSection />
      <CategoriesSection />
      <FeaturedToolsSection />
      <StatsSection />
      <WhyChooseUs />
      <FaqSection />
    </>
  );
}
