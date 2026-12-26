import { Mail } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";
import { SocialCircles } from "@/components/hero/Hero";
import { socials } from "@/data/socials";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <SectionHeading
            title="Contact Me"
            emoji="☎️"
            subtitle="Open to Full Stack Developer roles. My inbox is always open."
          />
          <a
            href={`mailto:${socials.email}`}
            className="break-all rounded-md text-2xl text-muted-foreground transition hover:text-primary sm:text-3xl md:text-4xl"
          >
            {socials.email}
          </a>
          <div className="mt-8">
            <SocialCircles />
          </div>
        </div>

        <div aria-hidden="true" className="hidden justify-center lg:flex">
          <div className="grid size-64 place-items-center rounded-full bg-secondary">
            <Mail className="size-28 text-primary" strokeWidth={1.25} />
          </div>
        </div>
      </Container>
    </section>
  );
}
