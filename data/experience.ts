import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Cybersecurity Engineer",
    company: "Insurance",
    location: "Casablanca, Morocco",
    period: "2026",
    description:
      "Developed an AI-powered web vulnerability scanner for detecting OWASP Top 10 vulnerabilities, performing intelligent security analysis, and generating automated compliance reports.",
    highlights: [
      "Built a secure web scanner with Python (FastAPI) for web and API security testing.",
      "Detected OWASP Top 10 vulnerabilities with CVE, CWE, and CVSS mapping.",
      "Integrated Azure OpenAI for AI-assisted vulnerability validation and remediation recommendations.",
      "Generated real-time dashboards and automated PDF, HTML, and JSON security reports.",
    ],
    type: "internship",
  },
  {
    id: "exp-2",
    role: "Full Stack Developer",
    company: "Tech Company",
    location: "Remote",
    period: "2025",
    description:
      "Built an AI-powered SaaS platform for content creation and document management using modern full-stack technologies.",
    highlights: [
      "Developed the application with Next.js, TypeScript, Express.js, and PostgreSQL.",
      "Implemented secure authentication with NextAuth.js and OAuth.",
      "Integrated AI features for content generation and workflow automation.",
      "Designed a scalable architecture with responsive UI and role-based access control.",
    ],
    type: "internship",
  },
];
