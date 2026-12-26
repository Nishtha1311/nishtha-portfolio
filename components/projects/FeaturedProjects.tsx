import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="03. Projects"
          title="Featured Projects"
          description="Full-stack apps I designed, built and deployed end to end."
        />

        <div className="grid gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
