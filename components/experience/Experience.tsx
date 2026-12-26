import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow="02. Experience" title="Where I've Worked" />

        <ol className="space-y-6">
          {experience.map((job) => (
            <li
              key={job.company}
              className="rounded-2xl border border-border bg-card/60 p-6 md:p-8"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl font-semibold">
                  {job.role} <span className="text-primary">@ {job.company}</span>
                </h3>
                <p className="font-mono text-sm text-muted-foreground">
                  {job.dates} · {job.location}
                </p>
              </div>

              <ul className="mt-5 space-y-3">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-7 text-muted-foreground">
                    <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>

              <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                {job.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
