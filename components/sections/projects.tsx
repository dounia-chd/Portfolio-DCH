"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ExternalLink, ChevronDown } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "@/data/projects";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMouseParallax } from "@/hooks/use-mouse-parallax";

const projectGradients = [
  "from-cyan-500/30 via-purple-500/20 to-blue-500/30",
  "from-purple-500/30 via-blue-500/20 to-cyan-500/30",
  "from-blue-500/30 via-cyan-500/20 to-purple-500/30",
];

const INITIAL_VISIBLE = 4;

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const offset = useMouseParallax(0.015);

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
      style={{
        transform: `translate(${offset.x * (index % 2 === 0 ? 1 : -1)}px, ${offset.y}px)`,
      }}
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-cyan-500/0 via-purple-500/0 to-cyan-500/0 opacity-0 blur-sm transition-opacity duration-500 group-hover:from-cyan-500/20 group-hover:via-purple-500/20 group-hover:to-cyan-500/20 group-hover:opacity-100" />

      <div className="relative overflow-hidden rounded-2xl border border-foreground/10 bg-surface/90 backdrop-blur-xl transition-all duration-500 group-hover:border-foreground/15">
        {project.featured && (
          <div className="absolute right-4 top-4 z-10">
            <Badge variant="featured">Featured</Badge>
          </div>
        )}

        <div className="relative aspect-video overflow-hidden bg-[var(--surface)]">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className={`transition-transform duration-500 group-hover:scale-105 ${project.imageClass ?? "object-cover object-top"}`}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${projectGradients[index % projectGradients.length]}`}
            >
              <span className="text-4xl font-bold text-foreground/20">
                {project.title.charAt(0)}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-60" />
        </div>

        <div className="p-6">
          <h3 className="text-xl font-semibold text-foreground transition-colors group-hover:text-cyan-400">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-foreground/60">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            {project.github && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub className="mr-2 h-4 w-4" />
                  GitHub
                </a>
              </Button>
            )}
            {project.live && (
              <Button size="sm" asChild>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const hasMore = projects.length > INITIAL_VISIBLE;
  const visibleProjects = showAll
    ? projects
    : projects.slice(0, INITIAL_VISIBLE);

  return (
    <SectionWrapper id="projects" className="bg-surface/50">
      <SectionHeader
        label="Projects"
        title="Featured Work"
        description="A collection of projects showcasing technical expertise and creativity"
      />

      <div className="grid gap-8 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </AnimatePresence>
      </div>

      {hasMore && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowAll((prev) => !prev)}
            className="gap-2"
          >
            {showAll ? "View Less" : "View More"}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
            />
          </Button>
        </motion.div>
      )}
    </SectionWrapper>
  );
}
