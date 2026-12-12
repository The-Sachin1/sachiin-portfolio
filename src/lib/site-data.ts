export const site = {
  name: "Sachiin",
  fullName: "Sachin Sharma",
  role: "Web Developer & AI Web App Builder",
  phone: "918103363077",
  phoneDisplay: "+91 8103363077",
  email: "sachiinsharma01@gmail.com",
  github: "https://github.com/The-Sachin1",
  location: "Bhopal, India (Working Worldwide)",
} as const;

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;

export const defaultWhatsappMessage =
  "Hi Sachiin! I saw your portfolio and I'd like to talk about a custom website / web app.";

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Live Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Tech Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export type Project = {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  codeUrl?: string;
  liveLabel?: string;
  codeLabel?: string;
  accent: "cyan" | "emerald";
  index: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "QuickChat HD",
    tagline: "Real-Time Peer-to-Peer Encrypted Messenger",
    description:
      "Serverless, end-to-end encrypted (DTLS) P2P messaging web app built with WebRTC (PeerJS), 64KB binary ArrayBuffer lossless media streaming, voice notes, live typing indicators, and mobile 100dvh optimization.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "WebRTC", "PeerJS"],
    liveUrl: "https://the-sachin1.github.io/Quickchat-p2p/",
    liveLabel: "Live Demo",
    codeUrl: "https://github.com/The-Sachin1",
    codeLabel: "Code",
    accent: "cyan",
  },
  {
    index: "02",
    title: "AI Resume & ATS Analyzer",
    tagline: "Browser-based ATS Resume Evaluator",
    description:
      "Browser-based ATS resume evaluator that parses PDF resumes client-side using PDF.js, scores keyword alignment against job descriptions, and generates actionable optimization feedback.",
    tech: ["JavaScript", "PDF.js", "LLM API", "HTML5/CSS3"],
    liveUrl: "https://the-sachin1.github.io/Ai-resume-analyzer/",
    liveLabel: "Live Demo",
    codeUrl: "https://github.com/The-Sachin1",
    codeLabel: "Source Code",
    accent: "emerald",
  },
  {
    index: "03",
    title: "IronPulse Fitness",
    tagline: "Modern Gym & Studio Web Portal",
    description:
      "High-converting, mobile-first fitness studio website featuring membership tiers, trainer profiles, class schedules, and instant lead capture.",
    tech: ["Responsive UI", "Modern Web", "Fast Deployment"],
    liveUrl:
      "https://ideavo-project-cmxak8ijm065iqh089b2mt030-aa4psv4vh-the-sachin1.vercel.app",
    liveLabel: "Live Demo",
    accent: "emerald",
  },
  {
    index: "04",
    title: "Sunrise Valley Public School",
    tagline: "Educational Institution Portal",
    description:
      "Complete school web portal with admissions inquiry flow, campus gallery, academic announcements, and parent contact integration.",
    tech: ["Web Design", "UI/UX", "Mobile-First"],
    liveUrl:
      "https://ideavo-project-cmxamx26s09diqh08ek9u3iia-1gn7wl1ce-the-sachin1.vercel.app",
    liveLabel: "Live Demo",
    accent: "cyan",
  },
];

export type Service = {
  title: string;
  price: string;
  priceNote: string;
  description: string;
  deliverables: string[];
  featured?: boolean;
  badge?: string;
};

export const services: Service[] = [
  {
    title: "Custom Business Website",
    price: "$99 / ₹2,999",
    priceNote: "Starting at",
    description:
      "Responsive, SEO-ready multi-page or landing page site for businesses, gyms, clinics, and creators.",
    deliverables: [
      "48-hour delivery",
      "Mobile-first responsive build",
      "SEO meta + fast load times",
      "Free 7-day revisions",
    ],
    featured: true,
    badge: "48-Hour Delivery",
  },
  {
    title: "Custom Web App / AI MVP",
    price: "$199+",
    priceNote: "Starting at",
    description:
      "Interactive web tools, real-time chat/directories, or API-integrated prototypes with clean HTML/CSS/JS code.",
    deliverables: [
      "Real-time / WebRTC features",
      "API & LLM integration",
      "Source code handover",
      "Deployed live on Vercel",
    ],
  },
  {
    title: "Website Redesign & Speed Optimization",
    price: "Custom quote",
    priceNote: "Scoped per site",
    description:
      "Transforming slow or outdated sites into fast, modern, mobile-ready experiences.",
    deliverables: [
      "Performance audit & fixes",
      "Modern UI/UX redesign",
      "SEO-safe migration",
      "Core Web Vitals tuned",
    ],
  },
];

export const skills = [
  { name: "HTML5", detail: "Semantic, accessible markup" },
  { name: "CSS3", detail: "Flexbox, Grid, animations" },
  { name: "JavaScript (ES6+)", detail: "Modern, modular vanilla JS" },
  { name: "Python", detail: "Automation & scripting" },
  { name: "WebRTC (PeerJS)", detail: "Real-time P2P data & media" },
  { name: "REST APIs", detail: "Third-party API integration" },
  { name: "Client-Side PDF/Binary", detail: "PDF.js, ArrayBuffer streams" },
  { name: "Git & GitHub", detail: "Version control & CI-ready repos" },
  { name: "Vercel / GitHub Pages", detail: "Zero-config live deployment" },
];

export const experience = {
  role: "Web Development Intern",
  company: "Integration IT Services Pvt. Ltd.",
  location: "Bhopal",
  period: "Dec 2025 – Jan 2026",
  points: [
    "Built responsive interfaces across client projects.",
    "Ran cross-browser layout testing to keep renders consistent.",
    "Fixed frontend bugs and shipped clean, maintainable code.",
  ],
};

export const projectTypes = [
  "Custom Business Website",
  "Landing Page",
  "Custom Web App / AI MVP",
  "Website Redesign",
  "Speed Optimization",
  "Something else",
];

export const budgetRanges = [
  "Under $99",
  "$100 – $199",
  "$200 – $500",
  "$500+",
  "Not sure yet",
];
