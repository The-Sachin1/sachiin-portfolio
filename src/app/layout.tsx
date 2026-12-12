import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Sachiin — Web Developer & AI Web App Builder",
    template: "%s | Sachiin",
  },
  description:
    "Sachiin (Sachin Sharma) builds fast, custom websites and AI-powered web apps — responsive business sites, real-time WebRTC apps and client-side AI tools. 48-hour delivery, clean code, zero bloat.",
  keywords: [
    "Sachiin",
    "Sachin Sharma",
    "Web Developer",
    "Freelance Web Developer",
    "AI Web App Builder",
    "WebRTC Developer",
    "Next.js Developer",
    "Bhopal Freelancer",
  ],
  authors: [{ name: "Sachin Sharma" }],
  creator: "Sachiin",
  openGraph: {
    type: "website",
    title: "Sachiin — Web Developer & AI Web App Builder",
    description:
      "I build fast, custom websites and AI-powered web apps that convert. 48-hour delivery from Bhopal, India — working worldwide.",
    siteName: "Sachiin",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sachiin — Web Developer & AI Web App Builder",
    description:
      "Fast, custom websites and AI-powered web apps. 48-hour delivery.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#090D16",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sachin Sharma",
  alternateName: "Sachiin",
  jobTitle: "Web Developer & AI Web App Builder",
  description:
    "Frontend & web developer specializing in responsive business websites, real-time WebRTC apps and client-side AI tools.",
  email: "mailto:sachiinsharma01@gmail.com",
  telephone: "+91-8103363077",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bhopal",
    addressCountry: "IN",
  },
  sameAs: ["https://github.com/The-Sachin1"],
  knowsAbout: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "WebRTC",
    "PeerJS",
    "Python",
    "REST APIs",
    "PDF.js",
    "Vercel",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${geistSans.variable} ${geistMono.variable} ${sora.variable}`}
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <TooltipProvider>
            <Toaster />
            {children}
          </TooltipProvider>
        </ThemeProvider>
        <Script
          id="person-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
