"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">{label}</h4>
      <div className="mt-1.5 leading-7 text-muted-foreground">{children}</div>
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
  const flip = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group grid overflow-hidden rounded-2xl border border-border bg-card/60 transition-colors duration-300 hover:border-primary/40 lg:grid-cols-2"
    >
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className={cn(
          "relative block aspect-[16/9] overflow-hidden border-b border-border bg-muted lg:aspect-auto lg:min-h-80 lg:border-b-0",
          flip ? "lg:order-2 lg:border-l" : "lg:border-r"
        )}
      >
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </a>

      <div className="flex flex-col gap-5 p-6 md:p-8">
        <div>
          <p className="font-mono text-sm text-primary">{project.subtitle}</p>
          <h3 className="mt-1 text-2xl font-bold tracking-tight">{project.title}</h3>
          <p className="mt-3 leading-7 text-muted-foreground">{project.description}</p>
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

        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          <Button asChild size="lg" className="h-10 rounded-full px-5 font-semibold">
            <a href={project.live} target="_blank" rel="noopener noreferrer">
              <ExternalLink />
              Live Demo
              <span className="sr-only"> of {project.title}</span>
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-10 rounded-full px-5">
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
