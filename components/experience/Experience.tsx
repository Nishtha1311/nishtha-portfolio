import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";
import { experience } from "@/data/experience";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-24">
      <Container>
        <SectionHeading title="Experiences" />

        <ol className="space-y-10">
          {experience.map((job) => (
            <li
              key={job.company}
              className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_10px_30px_-15px_rgba(0,0,0,0.25)] transition hover:shadow-[0_20px_40px_-15px_rgba(85,25,139,0.35)]"
            >
              <div className="bg-gradient-to-r from-[#55198b] to-[#7b2cbf] px-6 pb-14 pt-8 text-center">
                <h3 className="text-xl font-semibold text-white">{job.company}</h3>
              </div>
              <div
                aria-hidden="true"
                className="mx-auto -mt-10 grid size-20 place-items-center rounded-full border-4 border-card bg-white text-2xl font-bold text-[#55198b] shadow-md"
              >
                {initials(job.company)}
              </div>

              <div className="px-6 pb-8 pt-4 md:px-10">
                <p className="text-center text-xl font-semibold">{job.role}</p>
                <p className="mt-1 text-center text-sm text-muted-foreground">
                  {job.dates} · {job.location}
                </p>

                <ul className="mx-auto mt-6 max-w-4xl list-disc space-y-3 pl-5 text-muted-foreground marker:text-primary">
                  {job.points.map((point) => (
                    <li key={point} className="leading-7">
                      {point}
                    </li>
                  ))}
                </ul>

                <ul aria-label="Technologies" className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
                  {job.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
