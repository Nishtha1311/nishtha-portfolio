import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";

const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "SQL"] },
  { group: "Frontend", items: ["React.js", "Next.js", "HTML5", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Socket.IO"] },
  { group: "Databases", items: ["PostgreSQL", "Prisma ORM", "MongoDB", "Mongoose"] },
  { group: "Auth & Security", items: ["JWT", "Clerk", "RBAC", "API Security"] },
  { group: "AI & Integrations", items: ["Google Gemini API", "Shopify", "Claude Code", "Codex"] },
  { group: "Testing & Tools", items: ["Vitest", "ESLint", "Git", "Postman", "Render"] },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow="01. About" title="About Me" />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-lg leading-8 text-muted-foreground">
              I&apos;m a Full Stack Developer with 6 months of professional
              experience on a multi-tenant SaaS application. I work across the
              stack with React.js, Next.js, Node.js, TypeScript, Prisma and
              PostgreSQL: REST APIs, role-based access control, database design
              and third-party integrations. I also build real-time features and
              AI-powered apps.
            </p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card/60 p-5">
                <dt className="text-sm text-muted-foreground">Education</dt>
                <dd className="mt-1 font-semibold">B.Tech, Electronics &amp; Communication</dd>
                <dd className="text-sm text-muted-foreground">
                  Galgotias College of Engineering and Technology, 2022–2026
                </dd>
                <dd className="mt-1 text-sm text-primary">CGPA 7.93/10</dd>
              </div>
              <div className="rounded-2xl border border-border bg-card/60 p-5">
                <dt className="text-sm text-muted-foreground">Problem solving</dt>
                <dd className="mt-1 font-semibold">180+ LeetCode problems</dd>
                <dd className="text-sm text-muted-foreground">
                  Data structures &amp; algorithms
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Skills
            </h3>
            <dl className="mt-4 divide-y divide-border">
              {skills.map((s) => (
                <div key={s.group} className="grid gap-2 py-3 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-sm font-medium">{s.group}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
