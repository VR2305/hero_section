const createProjectVisual = (title, background, accent, subtitle) =>
  `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${background}" />
          <stop offset="100%" stop-color="${accent}" />
        </linearGradient>
      </defs>
      <rect width="1200" height="900" fill="url(#bg)" rx="40" />
      <rect x="70" y="78" width="1060" height="744" rx="30" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.22)" />
      <rect x="120" y="150" width="440" height="26" rx="13" fill="rgba(255,255,255,0.9)" />
      <rect x="120" y="204" width="300" height="16" rx="8" fill="rgba(255,255,255,0.55)" />
      <rect x="120" y="278" width="960" height="180" rx="24" fill="rgba(255,255,255,0.14)" />
      <rect x="120" y="500" width="280" height="240" rx="24" fill="rgba(255,255,255,0.14)" />
      <rect x="432" y="500" width="330" height="240" rx="24" fill="rgba(255,255,255,0.14)" />
      <rect x="794" y="500" width="286" height="240" rx="24" fill="rgba(255,255,255,0.14)" />
      <text x="120" y="110" fill="white" font-family="Arial, sans-serif" font-size="54" font-weight="700">${title}</text>
      <text x="120" y="258" fill="rgba(255,255,255,0.82)" font-family="Arial, sans-serif" font-size="24">${subtitle}</text>
    </svg>
  `)}`;

export const projects = [
  {
    slug: "crm-dashboard",
    title: "CRM Dashboard",
    category: "UI Engineering",
    summary:
      "Admin and employee management system with task tracking and role-based workflows.",
    tech: ["React", "Tailwind CSS", "Firebase"],
    images: [
      createProjectVisual("CRM Dashboard", "#0f172a", "#2563eb", "Admin and employee management"),
      createProjectVisual("Task Tracking", "#111827", "#0f766e", "Role-based workflows"),
      createProjectVisual("Team Overview", "#1f2937", "#7c3aed", "Operational visibility"),
    ],
    content: {
      overview:
        "A CRM dashboard designed to help teams manage admins, employees, tasks, and day-to-day workflows in one structured interface.",
      problem:
        "Managing internal users, permissions, and task progress across separate tools creates friction and slows down operations.",
      solution:
        "I designed and built a centralized dashboard experience with clear hierarchy, role-aware flows, and streamlined task management patterns.",
      features: [
        "Admin and employee management",
        "Task tracking across workflows",
        "Role-based access and structured views",
      ],
      challenges:
        "The biggest challenge was balancing information density with usability so the dashboard stayed efficient without feeling overwhelming.",
      learnings:
        "This project strengthened my ability to build scalable dashboard interfaces, organize complex UI states, and align layout decisions with user workflows.",
    },
  },
  {
    slug: "editease",
    title: "Editease",
    category: "Frontend Product",
    summary:
      "A centralized learning hub for editing tutorials, tools, and resources.",
    tech: ["React", "Tailwind CSS", "Firebase"],
    images: [
      createProjectVisual("Editease", "#3b0764", "#ec4899", "Learning hub for editors"),
      createProjectVisual("Tutorial Library", "#581c87", "#7c3aed", "Tutorials, tools, and resources"),
      createProjectVisual("Resource Discovery", "#4c1d95", "#2563eb", "Structured content browsing"),
    ],
    content: {
      overview:
        "Editease is a learning-focused platform that brings editing tutorials, useful tools, and curated resources into one accessible hub.",
      problem:
        "Aspiring editors often have to jump between scattered videos, articles, and tools, which makes learning slower and less structured.",
      solution:
        "I approached the product as a centralized resource experience with organized content buckets, intuitive navigation, and a clean interface that supports discovery.",
      features: [
        "Centralized tutorial and resource library",
        "Clean content categorization",
        "User-friendly browsing experience",
      ],
      challenges:
        "A key challenge was presenting educational content in a way that feels simple to explore without losing depth or context.",
      learnings:
        "I improved my understanding of content-first product design, information hierarchy, and how to build interfaces around real user learning journeys.",
    },
  },
  {
    slug: "future-saas-product",
    title: "Future SaaS Product",
    category: "Coming Soon",
    summary:
      "AI-powered or SaaS product with real-world usability focus.",
    tech: ["React", "Tailwind CSS", "AI Tools"],
    images: [
      createProjectVisual("Future SaaS Product", "#172554", "#0ea5e9", "Coming soon"),
      createProjectVisual("AI-powered Product", "#0f172a", "#14b8a6", "Real-world usability"),
      createProjectVisual("Product Exploration", "#111827", "#f97316", "Design and engineering focus"),
    ],
    content: {
      overview:
        "A future product case study focused on building an AI-powered or SaaS experience with practical, real-world usability at its core.",
      problem:
        "Many product ideas look promising in concept but fail to deliver workflows that are actually intuitive, reliable, and valuable for users.",
      solution:
        "The direction for this project is to combine design thinking with frontend engineering to shape an experience that feels both useful and production-ready.",
      features: [
        "AI-powered or SaaS product direction",
        "Real-world usability focus",
        "Scalable interface patterns",
      ],
      challenges:
        "The challenge will be turning a broad product concept into a focused experience with clear value, tight flows, and scalable UI decisions.",
      learnings:
        "This case study will be used to explore how product strategy, design systems, and frontend implementation can align from the earliest stage.",
    },
  },
];
