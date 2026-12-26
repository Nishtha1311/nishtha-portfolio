import { Mail, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { socials } from "@/data/socials";

const links = [
  { label: "LinkedIn", href: socials.linkedin, icon: FaLinkedin },
  { label: "GitHub", href: socials.github, icon: FaGithub },
  { label: "Resume", href: socials.resume, icon: FileText },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-card/60 px-6 py-12 text-center md:px-12">
          <p className="font-mono text-sm text-primary">05. Contact</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            Let&apos;s Work Together
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            I&apos;m open to Full Stack Developer roles. The fastest way to
            reach me is email.
          </p>

          <Button asChild size="lg" className="mt-8 h-12 rounded-full px-6 text-base font-semibold">
            <a href={`mailto:${socials.email}`}>
              <Mail />
              {socials.email}
            </a>
          </Button>

          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3">
            {links.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground transition hover:text-foreground"
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
