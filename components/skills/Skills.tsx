import {
  SiExpress,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";

const icons = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "Socket.IO", icon: SiSocketdotio },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Prisma", icon: SiPrisma },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Git", icon: SiGit },
  { name: "Postman", icon: SiPostman },
];

const whatIDo = [
  "Build responsive frontends with React.js, Next.js and Tailwind CSS",
  "Build secure REST APIs with Node.js, Express.js, JWT and role-based access control",
  "Design PostgreSQL and MongoDB schemas and optimize queries with Prisma",
  "Integrate AI and third-party APIs such as Google Gemini and Shopify",
];

const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "SQL"] },
  { group: "Frontend", items: ["React.js", "Next.js", "HTML5", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Socket.IO"] },
  { group: "Databases", items: ["PostgreSQL", "Prisma ORM", "MongoDB", "Mongoose"] },
  { group: "Auth & Security", items: ["JWT", "Clerk", "RBAC", "API Security"] },
  { group: "AI & Integrations", items: ["Google Gemini API", "Shopify", "Claude Code", "Codex"] },
  { group: "Testing & Tools", items: ["Vitest", "ESLint", "Git", "Postman", "Render"] },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-24">
      <Container className="grid items-start gap-14 lg:grid-cols-2">
        <div className="order-2 rounded-xl border border-border bg-card p-6 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.2)] lg:order-1">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Technical Skills
          </h3>
          <dl className="mt-3 divide-y divide-border">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-2 py-3 sm:grid-cols-[9.5rem_1fr]">
                <dt className="text-sm font-semibold">{s.group}</dt>
                <dd className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            title="What I do"
            subtitle="Full stack developer working across frontend, backend and databases"
          />

          <ul className="grid grid-cols-4 gap-x-4 gap-y-6 sm:grid-cols-5 md:grid-cols-7">
            {icons.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="group flex flex-col items-center gap-2 text-muted-foreground transition hover:text-primary"
              >
                <Icon aria-hidden="true" className="size-9 transition group-hover:-translate-y-0.5" />
                <span className="text-center text-[11px]">{name}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-10 space-y-4">
            {whatIDo.map((line) => (
              <li key={line} className="flex gap-3 text-muted-foreground">
                <span aria-hidden="true">⚡</span>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
