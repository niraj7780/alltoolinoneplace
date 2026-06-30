import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { Navbar } from "@/components/common/navbar";
import { Footer } from "@/components/common/footer";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "TechTools Pro — 100+ Free Online Tools",
    template: "%s | TechTools Pro",
  },
  description:
    "100+ free online tools for PDF, image, audio, video, AI, developer, security, SEO, social media, and calculators. No signup required. Fast, modern, and free.",
  keywords: [
    "online tools",
    "free tools",
    "pdf tools",
    "image tools",
    "developer tools",
    "seo tools",
    "password generator",
    "json formatter",
    "image compressor",
    "qr code generator",
  ],
  authors: [{ name: "TechTools Pro" }],
  creator: "TechTools Pro",
  metadataBase: new URL("https://techtoolspro.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://techtoolspro.com",
    title: "TechTools Pro — 100+ Free Online Tools",
    description:
      "100+ free online tools for PDF, image, audio, video, AI, developer, security, SEO, and more.",
    siteName: "TechTools Pro",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TechTools Pro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechTools Pro — 100+ Free Online Tools",
    description:
      "100+ free online tools. No signup required.",
    images: ["/og-image.png"],
    creator: "@techtoolspro",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster
            position="bottom-right"
            richColors
            toastOptions={{
              classNames: {
                toast: "rounded-2xl border border-border shadow-lg",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
