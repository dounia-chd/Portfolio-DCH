import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "syncra",
    title: "Syncra",
    description:
      "A cloud storage SaaS platform with real-time sync, end-to-end encryption, and team collaboration features. Built for enterprise-grade reliability on Azure.",
    image: "/images/projects/syncra.png",
    imageClass: "object-cover object-center",
    tags: ["Azure", "Next.js", "NestJS", "Neon", "Docker"],
    github: "https://github.com/dounia-chd/Cloud-Storage-Web-App.git",
    
  },
  {
    id: "textoria",
    title: "Textoria",
    description:
      "An AI-powered writing platform that helps creators generate, edit, and optimize content. Features real-time collaboration and Google OAuth authentication.",
    image: "/images/projects/textoria.png",
    tags: [
      "Next.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "NextAuth",
      "Google OAuth",
      "OpenAI",
    ],
    github: "https://github.com/dounia-chd/TEXTORIA.git",
  
  },
  {
    id: "blockchain-cert",
    title: "Blockchain Certificate Verification",
    description:
      "A decentralized certificate verification system using Ethereum smart contracts. Enables tamper-proof academic and professional credential validation.",
    tags: ["Ethereum", "Solidity", "React", "Node.js"],
    github: "https://github.com/dounia-chd/Blockchain-Certificate-Verification.git",
   
  },
  {
    id: "library-app",
    title: "Library Mobile App",
    description:
      "A cross-platform mobile application for library management with book tracking, reservations, and push notifications powered by Firebase.",
    image: "/images/projects/library.png",
    imageClass: "object-contain object-center p-6",
    tags: ["React Native", "Firebase","Expo"],
    github:
      "https://github.com/dounia-chd/Application-mobile-recommandations-des-livres.git",
 
  },
  {
    id: "school-management",
    title: "Gestion des Écoles",
    description:
      "A web platform for managing school operations including students, classes, schedules, and academic administration.",
    image: "/images/projects/school.png",
    tags: ["HTML", "CSS", ".NET", "MySQL"],
    github: "https://github.com/dounia-chd/Plateforme-de-gestion-d-cole.git",
 
  },
  {
    id: "car-rental",
    title: "Gestion de Location de Voiture",
    description:
      "A car rental management system for handling vehicle inventory, reservations, clients, and rental contracts.",
    image: "/images/projects/car-rental.png",
    tags: ["PHP", "Symfony", "MySQL"],
    github: "https://github.com/dounia-chd/Locations-de-Voiture.git",
 
  },
  {
    id: "room-manager",
    title: "Gestion des Salles",
    description:
      "Room Manager is a web application for booking and managing meeting room reservations with an intuitive scheduling interface.",
    image: "/images/projects/room-manager.png",
    tags: ["HTML", "CSS", "Python", "SQLite"],
    github: "https://github.com/dounia-chd/Room-Manager.git",
 
  },
  {
    id: "web-scanner",
    title: "Web Scanner",
    description:
      "A web security scanner for detecting vulnerabilities, analyzing HTTP headers, and performing automated security assessments on web applications.",
    tags: [
      "Python",
      "Azure",
      "Next.js",
      "PostgreSQL",
      "Azure OpenAI",
      "OWASP",
    ],
    github: "https://github.com/dounia-chd/Scanner-web.git",
   
  },
  {
    id: "banking-app",
    title: "Gestion Bancaire",
    description:
      "eBanca is a banking application built with Spring Boot and Angular for account management, transactions, and secure financial operations.",
    image: "/images/projects/banking.png",
    tags: ["Spring Boot", "Angular", "Thymeleaf", "MySQL"],
    github: "https://github.com/dounia-chd/Application-Bancaire.git",
   
  },
  {
    id: "worldcup-tickets",
    title: "Achat des Tickets Coupe du Monde",
    description:
      "A ticketing system for the 2030 World Cup with facial recognition and fingerprint access control, integrated billing, and secure entry management.",
    image: "/images/projects/worldcup.png",
    imageClass: "object-contain object-center p-4",
    tags: ["Java", "JavaFX", "Biometrics", "MySQL"],
    github: "https://github.com/dounia-chd/Projet-JavaFX-worldcup-2030.git",
   
  },
];
