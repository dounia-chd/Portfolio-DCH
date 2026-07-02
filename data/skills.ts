import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "React", icon: "react", level: 95 },
      { name: "Next.js", icon: "nextjs", level: 92 },
      { name: "Angular", icon: "angular", level: 80 },
      { name: "TypeScript", icon: "typescript", level: 93 },
      { name: "JavaScript", icon: "javascript", level: 95 },
      { name: "Tailwind", icon: "tailwind", level: 90 },
      { name: "Shadcn", icon: "shadcn", level: 88 },
      { name: "UI/UX", icon: "UI/UX", level: 100 },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "Node.js", icon: "nodejs", level: 92 },
      { name: "NestJS", icon: "nestjs", level: 88 },
      { name: "Laravel", icon: "laravel", level: 85 },
      { name: "Symfony", icon: "symfony", level: 82 },
      { name: "Django", icon: "django", level: 80 },
      { name: "Spring Boot", icon: "spring", level: 78 },
      { name: "Python", icon: "python", level: 88 },
      { name: "Java", icon: "java", level: 80 },
      { name: "PHP", icon: "php", level: 85 },
      { name: "C#", icon: "csharp", level: 75 },

    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    skills: [
      { name: "Flutter", icon: "flutter", level: 82 },
      { name: "React Native", icon: "react", level: 88 },
      { name: "Expo", icon: "expo", level: 82 },
    ],
  },
  {
    id: "cloud",
    title: "Cloud",
    skills: [
      { name: "AWS", icon: "aws", level: 85 },
      { name: "Azure", icon: "azure", level: 88 },
      { name: "Firebase", icon: "firebase", level: 82 },
      { name: "Supabase", icon: "supabase", level: 80 },
      { name: "Vercel", icon: "vercel", level: 82 },
      { name: "Neon", icon: "neon", level: 82 },

    ],
  },
  {
    id: "devops",
    title: "DevOps",
    skills: [
      { name: "Docker", icon: "docker", level: 90 },
      { name: "Kubernetes", icon: "kubernetes", level: 82 },
      { name: "Terraform", icon: "terraform", level: 85 },
      { name: "GitHub Actions", icon: "githubactions", level: 90 },
      { name: "Linux", icon: "linux", level: 88 },
      { name: "Nginx", icon: "nginx", level: 85 },
      { name: "Git", icon: "git", level: 92 },
      { name: "GitHub", icon: "github", level: 95 },
      { name: "CI/CD", icon: "cicd", level: 82 },
      { name: "Monitoring", icon: "monitoring", level: 82 },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    skills: [
      { name: "Security Audits", icon: "shield", level: 85 },
      { name: "Penetration Testing", icon: "shield", level: 78 },
      { name: "OAuth / JWT", icon: "shield", level: 90 },
      { name: "SOC", icon: "soc", level: 82 },
      { name: "SOAR", icon: "soar", level: 82 },
      { name: "HTTPS/TLS", icon: "https", level: 82 },
      { name: "Firewall", icon: "firewall", level: 82 },
      { name: "IDS/IPS", icon: "idsips", level: 82 },
      { name: "VPN", icon: "vpn", level: 82 },
      { name: "WAF", icon: "waf", level: 82 },
      { name: "DDOS", icon: "ddos", level: 82 },
      { name: "Ransomware", icon: "ransomware", level: 82 },
      { name: "Malware", icon: "malware", level: 82 },
      { name: "CVE", icon: "cve", level: 82 },
      { name: "CWE", icon: "cwe", level: 82 },
      { name: "CVSS", icon: "cvss", level: 82 },
      { name: "DNSSI", icon: "dnssi", level: 82 },
      
     
    ],
  },
  {
    id: "ai",
    title: "AI",
    skills: [
      { name: "AI Integration", icon: "ai", level: 82 },
      { name: "LLM APIs", icon: "ai", level: 80 },
      { name: "Prompt Engineering", icon: "ai", level: 82 },
     
    ],
  },
  {
    id: "databases",
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: "postgresql", level: 90 },
      { name: "MySQL", icon: "mysql", level: 88 },
      { name: "MongoDB", icon: "mongodb", level: 85 },
      { name: "Redis", icon: "redis", level: 82 },
      { name: "SQLite", icon: "sqlite", level: 82 },
      { name: "Oracle", icon: "oracle", level: 82 },
      { name: "SQL Server", icon: "sqlserver", level: 82 },
      { name: "Cassandra", icon: "cassandra", level: 82 },
      { name: "Firebase", icon: "firebase", level: 82 },
      { name: "Neon", icon: "neon", level: 82 },
      { name: "Supabase", icon: "supabase", level: 82 },
    
    ],
  },
  {
    id: "tools",
    title: "Tools",
    skills: [
      { name: "Figma", icon: "figma", level: 75 },
      { name: "VS Code", icon: "vscode", level: 95 },
      { name: "Postman", icon: "postman", level: 82 },
      { name: "Jira", icon: "jira", level: 82 },
      { name: "GitHub", icon: "github", level: 82 },
      { name: "Burp Suite", icon: "burpsuite", level: 82 },
      { name: "Nmap", icon: "nmap", level: 82 },
      { name: "Wireshark", icon: "wireshark", level: 82 },
      { name: "OWASP ZAP", icon: "owaspzap", level: 82 },
    ],
  },
];
