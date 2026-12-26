import { GraduationCap, School } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";

const education = [
  {
    school: "Galgotias College of Engineering and Technology",
    degree: "B.Tech in Electronics and Communication Engineering",
    dates: "2022 – 2026 · Greater Noida",
    score: "CGPA: 7.93/10",
    icon: GraduationCap,
  },
  {
    school: "Lucknow Public School",
    degree: "Class 12th (CBSE)",
    dates: "2020 – 2022 · Lucknow",
    score: "Percentage: 92.4%",
    icon: School,
  },
];

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-24">
      <Container>
        <SectionHeading title="Education" />

        <ol className="space-y-10">
          {education.map(({ school, degree, dates, score, icon: Icon }) => (
            <li key={school} className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="grid size-20 shrink-0 place-items-center rounded-full bg-secondary text-primary shadow-md">
                <Icon aria-hidden="true" className="size-10" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{school}</h3>
                <p className="mt-1 font-semibold">{degree}</p>
                <p className="mt-1 text-muted-foreground">{dates}</p>
                <p className="mt-1 text-muted-foreground">{score}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
