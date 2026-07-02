"use client";

import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiLaravel,
  SiSymfony,
  SiDjango,
  SiNodedotjs,
  SiNestjs,
  SiSpring,
  SiFlutter,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiOpenjdk,
  SiPhp,
  SiSharp,
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiGithubactions,
  SiLinux,
  SiNginx,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiFirebase,
  SiSupabase,
  SiTailwindcss,
  SiFigma,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { FaAws, FaMicrosoft } from "react-icons/fa";
import { Shield, Brain, Code2 } from "lucide-react";
import type { IconType } from "react-icons";

const iconMap: Record<string, IconType> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  angular: SiAngular,
  laravel: SiLaravel,
  symfony: SiSymfony,
  django: SiDjango,
  nodejs: SiNodedotjs,
  nestjs: SiNestjs,
  spring: SiSpring,
  flutter: SiFlutter,
  typescript: SiTypescript,
  javascript: SiJavascript,
  python: SiPython,
  java: SiOpenjdk,
  php: SiPhp,
  csharp: SiSharp,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  aws: FaAws,
  azure: FaMicrosoft,
  terraform: SiTerraform,
  githubactions: SiGithubactions,
  linux: SiLinux,
  nginx: SiNginx,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  redis: SiRedis,
  firebase: SiFirebase,
  supabase: SiSupabase,
  tailwind: SiTailwindcss,
  shadcn: Code2,
  figma: SiFigma,
  git: SiGit,
  github: SiGithub,
  shield: Shield,
  ai: Brain,
  vscode: Code2,
};

export function SkillIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] || Code2;
  return <Icon className={className} />;
}
