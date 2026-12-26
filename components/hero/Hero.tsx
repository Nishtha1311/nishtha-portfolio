import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiNextdotjs, SiNodedotjs, SiPostgresql, SiPrisma, SiReact, SiTypescript } from "react-icons/si";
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

function Bar({ label, value, pct, accent }: { label: string; value: string; pct: number; accent?: boolean }) {
  return (
    <div className="grid grid-cols-[3.25rem_1fr_3.5rem] items-center gap-3 text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="h-2.5 overflow-hidden rounded-full bg-muted">
        <span
          className={`bar-grow block h-full rounded-full ${accent ? "bg-gradient-to-r from-[#55198b] to-[#a855f7]" : "bg-muted-foreground/40"}`}
          style={{ width: `${pct}%` }}
        />
      </span>
      <span className={`text-right font-semibold tabular-nums ${accent ? "text-primary" : "text-muted-foreground"}`}>
        {value}
      </span>
    </div>
  );
}

function Metric({ title, delta, children }: { title: string; delta: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">{title}</h3>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
          {delta}
        </span>
      </div>
      {children}
    </div>
  );
}

/** Impact dashboard; every number is from the Trao Technologies resume bullets. */
function ImpactCard() {
  const stack = [
    { label: "React", icon: SiReact, color: "text-[#61dafb]" },
    { label: "Next.js", icon: SiNextdotjs, color: "text-foreground" },
    { label: "Node.js", icon: SiNodedotjs, color: "text-[#539e43]" },
    { label: "TypeScript", icon: SiTypescript, color: "text-[#3178c6]" },
    { label: "PostgreSQL", icon: SiPostgresql, color: "text-[#336791] dark:text-[#7fa7d6]" },
    { label: "Prisma", icon: SiPrisma, color: "text-foreground" },
  ];

  return (
    <figure aria-label="Impact at Trao Technologies" className="relative w-full max-w-md px-2 pb-10 pt-12 sm:px-6">
      {/* glow behind the card */}
      <div aria-hidden="true" className="absolute inset-6 -z-10 rounded-full bg-primary/20 blur-3xl" />

      {/* role badge */}
      <div className="absolute left-0 top-0 z-10 flex items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-2.5 shadow-lg">
        <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-[#55198b] to-[#a855f7] text-sm font-bold text-white">
          NV
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-semibold">Full Stack Developer</span>
          <span className="block text-xs text-muted-foreground">Trao Technologies · 6 months</span>
        </span>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-[0_25px_50px_-20px_rgba(85,25,139,0.35)]">
        <figcaption className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Impact · Multi-tenant SaaS
        </figcaption>

        <div className="mt-5 space-y-6">
          <Metric title="API response time" delta="−43.75%">
            <Bar label="Before" value="800 ms" pct={100} />
            <Bar label="After" value="450 ms" pct={56.25} accent />
          </Metric>

          <Metric title="Database calls" delta="up to −70%">
            <Bar label="Before" value="100%" pct={100} />
            <Bar label="After" value="30%" pct={30} accent />
            <p className="text-xs text-muted-foreground">Notification &amp; invitation workflows</p>
          </Metric>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
          {["4 composite indexes", "N+1 queries resolved", "RBAC across 3 portals"].map((t) => (
            <li key={t} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* stack badge */}
      <ul
        aria-label="Core stack"
        className="absolute bottom-0 right-0 z-10 flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2.5 shadow-lg"
      >
        {stack.map(({ label, icon: Icon, color }) => (
          <li key={label}>
            <Icon role="img" aria-label={label} className={`size-5 ${color}`} />
          </li>
        ))}
      </ul>
    </figure>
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
          <ImpactCard />
        </div>
      </Container>
    </section>
  );
}
