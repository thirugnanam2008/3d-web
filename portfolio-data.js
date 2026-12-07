export const PORTFOLIO_DATA = {
  owner: {
    brandName: "SS.STUDIO", // Replace with your name or brand
    fullName: "THIRU",
    roleHeadline: "Creative Developer & 3D Web Architect",
    availability: "Available for Q1 2027 projects",
    tagline:
      "I design and engineer interactive WebGL experiences, accessible design systems, and high-converting full-stack web products.",
    email: "hello@yourdomain.com",
    location: "Remote · Worldwide"
  },

  metrics: [
    { value: "4+ yrs", label: "Production Engineering" },
    { value: "24+", label: "Shipped Web Products" },
    { value: "99", label: "Avg. Lighthouse Score" }
  ],

  projects: [
    {
      id: "spatial-commerce",
      featured: true,
      title: "Nebula Spatial Configurator",
      category: "3D & WebGL",
      year: "2026",
      gradient: "linear-gradient(135deg, rgba(34,211,238,0.28), rgba(129,140,248,0.22))",
      summary:
        "Real-time 3D product customizer with PBR lighting, dynamic camera presets, and sub-second initial load.",
      challenge:
        "Legacy 3D viewers dropped below 20 FPS on mobile devices and blocked main-thread rendering.",
      outcome:
        "Built instanced geometry pipelines and adaptive DPR scaling, sustaining 60 FPS on desktop and 45+ FPS on mid-tier phones.",
      stack: ["Three.js", "TypeScript", "GLSL", "Design Tokens"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com"
    },
    {
      id: "fintech-os",
      featured: false,
      title: "Aether Treasury Dashboard",
      category: "Full-Stack",
      year: "2026",
      gradient: "linear-gradient(135deg, rgba(52,211,153,0.26), rgba(34,211,238,0.18))",
      summary:
        "Multi-currency analytics cockpit with keyboard-first navigation, semantic tokens, and live cashflow forecasting.",
      challenge:
        "Financial operators struggled with dense tables lacking clear hierarchy and accessible keyboard shortcuts.",
      outcome:
        "Delivered WCAG AA-compliant components, instant command-palette filtering, and 38% faster task completion.",
      stack: ["Next.js", "Tailwind CSS", "PostgreSQL", "ARIA"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com"
    },
    {
      id: "ai-design-tokens",
      featured: false,
      title: "Prism Token Engine",
      category: "Design Systems",
      year: "2025",
      gradient: "linear-gradient(135deg, rgba(129,140,248,0.28), rgba(251,113,133,0.2))",
      summary:
        "Automated W3C DTCG design-token compiler syncing Figma variables straight to CSS custom properties.",
      challenge:
        "Theme drift between design and code led to inconsistent spacing and low-contrast states across 14 micro-apps.",
      outcome:
        "Unified 3-tier token layers with automated contrast validation in CI.",
      stack: ["CSS Tokens", "Node.js", "Figma API", "Vitest"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com"
    },
    {
      id: "interactive-audio",
      featured: true,
      title: "Kinetix Audio Reactive Stage",
      category: "3D & WebGL",
      year: "2025",
      gradient: "linear-gradient(135deg, rgba(251,113,133,0.25), rgba(129,140,248,0.24))",
      summary:
        "Browser-native WebAudio FFT visualizer driving custom vertex shaders and interactive camera choreography.",
      challenge:
        "Needed zero-lag audio synchronization while preserving clean typography and reduced-motion safeguards.",
      outcome:
        "Shipped custom shader uniforms synced at 60Hz with instant fallback to static ambient artwork.",
      stack: ["WebGL", "WebAudio API", "Three.js", "Vite"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com"
    }
  ],

  skillGroups: [
    {
      title: "3D & Creative Frontend",
      items: [
        { name: "Three.js / WebGL / Shaders", level: 92 },
        { name: "React / Next.js / TypeScript", level: 95 },
        { name: "CSS Architecture & Motion", level: 94 }
      ]
    },
    {
      title: "Design Systems & UX",
      items: [
        { name: "Token Architecture & Figma", level: 90 },
        { name: "WCAG AA Accessibility", level: 93 },
        { name: "Responsive Bento Layouts", level: 96 }
      ]
    },
    {
      title: "Backend & Delivery",
      items: [
        { name: "Node.js / REST & Edge APIs", level: 88 },
        { name: "PostgreSQL & Prisma", level: 84 },
        { name: "Vercel / CI Performance", level: 91 }
      ]
    }
  ],

  timeline: [
    {
      period: "2025 — Present",
      role: "Senior Creative Frontend Engineer",
      company: "Independent Studio",
      notes: "Architecting interactive 3D web launches, design systems, and SaaS interfaces for global startups."
    },
    {
      period: "2023 — 2025",
      role: "Frontend & Design Systems Engineer",
      company: "[Previous Company]",
      notes: "Led component library migration to semantic CSS tokens and reduced bundle size by 41%."
    },
    {
      period: "2021 — 2023",
      role: "Full-Stack Web Developer",
      company: "[First Company]",
      notes: "Built customer dashboards, real-time APIs, and responsive marketing platforms."
    }
  ],

  socials: [
    { label: "GitHub", url: "https://github.com" },
    { label: "LinkedIn", url: "https://linkedin.com" },
    { label: "X / Twitter", url: "https://x.com" }
  ]
};