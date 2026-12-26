import { ArrowRight, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import AnimatedBackground from "./AnimatedBackground";
import { Button } from "@/components/ui/button";
import Container from "@/components/layout/Container";
import { socials } from "@/data/socials";

// CSS entrance (tw-animate-css) so hero text paints before JS loads
const fadeUp = (delay: number) => ({
  style: { animationDelay: `${delay}s`, animationFillMode: "both" as const },
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-16"
    >
      <AnimatedBackground />

      <Container className="py-20">
        <p {...fadeUp(0)} className="animate-in fade-in slide-in-from-bottom-4 duration-500 font-mono text-sm text-primary">
          Hi, my name is
        </p>

        <h1
          {...fadeUp(0.08)}
          className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-3 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl"
        >
          Nishtha Vatsa
        </h1>

        <p
          {...fadeUp(0.16)}
          className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-3 text-2xl font-semibold text-muted-foreground sm:text-3xl md:text-4xl"
        >
          Full Stack Developer
        </p>

        <p
          {...fadeUp(0.24)}
          className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-6 max-w-2xl text-lg leading-8 text-muted-foreground"
        >
          I build secure, fast web apps, from multi-tenant SaaS APIs to
          AI-powered tools, with React, Next.js, Node.js and TypeScript.
        </p>

        <div
          {...fadeUp(0.32)}
          className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Button asChild size="lg" className="h-12 rounded-full px-6 text-base font-semibold">
            <a href={socials.resume} target="_blank" rel="noopener noreferrer">
              <FileText />
              View Resume
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 rounded-full px-6 text-base"
          >
            <a href="#contact">
              Contact Me
              <ArrowRight />
            </a>
          </Button>

          <div className="mt-2 flex items-center gap-2 sm:ml-3 sm:mt-0">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-md p-2 text-muted-foreground transition hover:text-foreground"
            >
              <FaGithub size={22} />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-md p-2 text-muted-foreground transition hover:text-foreground"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
