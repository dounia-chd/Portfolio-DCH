import type { ContactInfo, Education, SocialLink, Stat } from "@/types";

export const profile = {
  name: "Dounia Chraoua",
  firstName: "Dounia",
  lastName: "Chraoua",
  roles: [
    "Software Engineer",
    "Cybersecurity Engineer",
    "Full Stack Developer",
    "Cloud & DevOps Engineer",
    "UI/UX Designer",
    "AI Engineer",
    "SOC Analyst",
    "Penetration Tester",
    "AI Security Engineer",

  ],
  tagline:
    "Building secure, intelligent, and scalable digital solutions at the intersection of engineering and cybersecurity.",
    bio: `I am a Cybersecurity Engineer passionate about Full-Stack Development, Cloud Computing, DevOps, Artificial Intelligence, and Application Security. I develop secure and scalable web applications, deploy cloud-native solutions on Microsoft Azure, integrate AI-powered features, and perform penetration testing, vulnerability assessments, and SOC operations to build resilient and secure digital solutions.`,
  cvUrl: "/CV/cv.pdf",
  avatar: "/images/profile.png",
};

export const stats: Stat[] = [
  { label: "Years Experience", value: 3, suffix: "+" },
  { label: "Projects Delivered", value: 15, suffix: "+" },
  { label: "Technologies", value: 40, suffix: "+" },
  { label: "Certifications", value: 23, suffix: "" },
];

export const education: Education[] = [
  {
    degree: "Computer and Network Engineering – Cybersecurity Specialization",
    institution: "Moroccan School of Engineering Sciences (EMSI)",
    period: "2022 – 2027",
    description:
      "Specialized in cybersecurity, secure software development, cloud computing, penetration testing, and network security.",
  },
];

export const whatIDo = [
  "Full-Stack Application Development",
  "Cloud Architecture",
  "Artificial Intelligence Integration",
  "DevOps & CI/CD Automation",
  "Penetration Testing & Web Security Assessments",
  "SOC Monitoring & Incident Response",
  "Secure Software Development & Security Compliance",
];

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/dounia-chd?tab=repositories",
    icon: "github",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/dounia-chraoua-28533a33b/",
    icon: "linkedin",
  },
  { name: "Email", href: "mailto:chraouad4@gmail.com", icon: "mail" },
];

export const contactInfo: ContactInfo = {
  email: "chraouad4@gmail.com",
  location: "Casablanca, Morocco",
  linkedin: "https://www.linkedin.com/in/dounia-chraoua-28533a33b/",
  github: "https://github.com/dounia-chd?tab=repositories",
  
};
