"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import type { Project } from "@/data/projects";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">{label}</h4>
      <div className="mt-1 text-sm leading-6 text-muted-foreground">{children}</div>
    </div>
  );
}

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[0_10px_30px_-15px_rgba(0,0,0,0.25)] transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(85,25,139,0.35)]"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-muted">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-left-top"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="text-center">
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <p className="text-sm text-primary">{project.subtitle}</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.description}</p>
        </div>

        {project.problem && <Row label="Problem">{project.problem}</Row>}

        {project.built && project.built.length > 0 && (
          <Row label="What I built">
            <ul className="list-disc space-y-1 pl-5 marker:text-primary">
              {project.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </Row>
        )}

        {project.result && <Row label="Result">{project.result}</Row>}

        <ul aria-label="Technologies" className="flex flex-wrap justify-center gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex justify-center gap-3 pt-2">
          <Button asChild size="sm" className="h-8 rounded-md px-3 text-xs font-semibold uppercase">
            <a href={project.live} target="_blank" rel="noopener noreferrer">
              <ExternalLink />
              Live Demo
              <span className="sr-only"> of {project.title}</span>
            </a>
          </Button>
          <Button asChild size="sm" variant="outline" className="h-8 rounded-md px-3 text-xs font-semibold uppercase">
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <FaGithub />
              GitHub
              <span className="sr-only"> repository for {project.title}</span>
            </a>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
