"use client";

import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Are all tools completely free?",
    a: "Yes! All 100+ tools on TechTools Pro are completely free to use with no hidden costs, subscriptions, or premium tiers. We believe productivity tools should be accessible to everyone.",
  },
  {
    q: "Do I need to create an account?",
    a: "No account is needed. All tools work immediately without any signup, login, or email verification. Just open the tool and start using it.",
  },
  {
    q: "Are my files stored on your servers?",
    a: "No. Most of our tools process files entirely in your browser using client-side JavaScript. Your files never leave your device. For tools that require server processing, files are immediately deleted after conversion.",
  },
  {
    q: "What file formats are supported?",
    a: "We support all major file formats including PDF, JPG, PNG, WEBP, MP3, MP4, DOCX, and many more. Each tool's page lists its supported formats clearly.",
  },
  {
    q: "Is there a file size limit?",
    a: "Most tools support files up to 50MB. Some client-side tools can handle larger files depending on your device's memory. We're continuously working to increase limits.",
  },
  {
    q: "Can I use these tools on mobile?",
    a: "Absolutely! TechTools Pro is fully responsive and works perfectly on smartphones and tablets. The interface adapts to any screen size.",
  },
  {
    q: "Which AI tools require an API key?",
    a: "AI-powered tools like AI Chat, Text Rewriter, and Translator work with browser APIs when possible. For advanced features, you can optionally provide your own API key from OpenAI or similar services.",
  },
  {
    q: "How accurate are the conversion tools?",
    a: "Our conversion tools use industry-standard libraries to ensure high accuracy. We regularly test and update our tools to maintain quality.",
  },
];

export function FaqSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            FAQ
          </p>
          <h2 className="section-title mb-3">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Everything you need to know about TechTools Pro
          </p>
        </motion.div>

        {/* JSON-LD FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.a,
                },
              })),
            }),
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="rounded-xl border border-border/50 bg-card px-5"
              >
                <AccordionTrigger className="text-left text-sm font-medium hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
