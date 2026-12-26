import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import Container from "@/components/layout/Container";
import { socials } from "@/data/socials";

// CSS entrance (tw-animate-css) so hero text paints before JS loads
const fadeUp = (delay: number) => ({
  style: { animationDelay: `${delay}s`, animationFillMode: "both" as const },
});
const anim = "animate-in fade-in slide-in-from-bottom-4 duration-700";

const socialCircles = [
  { label: "GitHub profile", href: socials.github, icon: FaGithub, bg: "bg-[#333]" },
  { label: "LinkedIn profile", href: socials.linkedin, icon: FaLinkedinIn, bg: "bg-[#0e76a8]" },
  { label: "Email Nishtha", href: `mailto:${socials.email}`, icon: Mail, bg: "bg-[#ea4335]" },
];

export function SocialCircles() {
  return (
    <ul className="flex gap-3">
      {socialCircles.map(({ label, href, icon: Icon, bg }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
            className={`grid size-11 place-items-center rounded-full text-white transition hover:-translate-y-0.5 hover:shadow-lg ${bg}`}
          >
            <Icon aria-hidden="true" className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Decorative editor card; every value is a real fact from the resume. */
function CodeCard() {
  const k = "text-[#c792ea]";
  const s = "text-[#c3e88d]";
  const p = "text-[#82aaff]";
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-lg rounded-xl bg-[#1d1f33] p-2 shadow-2xl shadow-primary/20 ring-1 ring-black/5"
    >
      <div className="flex items-center gap-2 px-3 py-2">
        <span className="size-3 rounded-full bg-[#ff5f56]" />
        <span className="size-3 rounded-full bg-[#ffbd2e]" />
        <span className="size-3 rounded-full bg-[#27c93f]" />
        <span className="ml-3 font-mono text-xs text-white/40">nishtha.ts</span>
      </div>
      <pre className="overflow-x-auto px-4 pb-5 pt-2 font-mono text-[13px] leading-7 text-white/80 sm:text-sm">
        <span className={k}>const</span> <span className={p}>nishtha</span> = {"{\n"}
        {"  "}role: <span className={s}>&quot;Full Stack Developer&quot;</span>,{"\n"}
        {"  "}experience: <span className={s}>&quot;6 months @ Trao Technologies&quot;</span>,{"\n"}
        {"  "}frontend: [<span className={s}>&quot;React&quot;</span>, <span className={s}>&quot;Next.js&quot;</span>],{"\n"}
        {"  "}backend: [<span className={s}>&quot;Node.js&quot;</span>, <span className={s}>&quot;Express&quot;</span>],{"\n"}
        {"  "}database: [<span className={s}>&quot;PostgreSQL&quot;</span>, <span className={s}>&quot;MongoDB&quot;</span>],{"\n"}
        {"  "}languages: [<span className={s}>&quot;TypeScript&quot;</span>, <span className={s}>&quot;SQL&quot;</span>],{"\n"}
        {"}"};
      </pre>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="flex min-h-[100svh] items-center pt-20">
      <Container className="grid items-center gap-14 py-16 lg:grid-cols-2 [&>*]:min-w-0">
        <div>
          <h1 {...fadeUp(0)} className={`${anim} text-5xl font-bold leading-tight sm:text-6xl lg:text-[52px] xl:text-6xl`}>
            Hi all, I&apos;m Nishtha{" "}
            <span aria-hidden="true" className="inline-block origin-[70%_70%] animate-[wave_2s_ease-in-out_1]">
              👋
            </span>
          </h1>

          <p {...fadeUp(0.1)} className={`${anim} mt-6 text-xl leading-relaxed text-muted-foreground sm:text-2xl`}>
            A Full Stack Developer{" "}
            <span aria-hidden="true">🚀</span> with 6 months of experience
            building secure, fast web apps, from multi-tenant SaaS APIs to
            AI-powered tools, with React / Next.js / Node.js / TypeScript.
          </p>

          <div {...fadeUp(0.2)} className={`${anim} mt-7`}>
            <SocialCircles />
          </div>

          <div {...fadeUp(0.3)} className={`${anim} mt-9 flex flex-wrap gap-5`}>
            <Button asChild className="h-auto rounded-md px-6 py-3.5 text-sm font-semibold uppercase">
              <a href="#contact">Contact Me</a>
            </Button>
            <Button asChild className="h-auto rounded-md px-6 py-3.5 text-sm font-semibold uppercase">
              <a href={socials.resume} target="_blank" rel="noopener noreferrer">
                See My Resume
              </a>
            </Button>
          </div>
        </div>

        <div {...fadeUp(0.2)} className={`${anim} flex justify-center lg:justify-end`}>
          <CodeCard />
        </div>
      </Container>
    </section>
  );
}
