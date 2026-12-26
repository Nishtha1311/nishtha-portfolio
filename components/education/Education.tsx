import { GraduationCap } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-24">
      <Container>
        <SectionHeading title="Education" />

        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="grid size-20 shrink-0 place-items-center rounded-full bg-secondary text-primary shadow-md">
            <GraduationCap aria-hidden="true" className="size-10" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold">
              Galgotias College of Engineering and Technology
            </h3>
            <p className="mt-1 font-semibold">
              B.Tech in Electronics and Communication Engineering
            </p>
            <p className="mt-1 text-muted-foreground">2022 – 2026 · Greater Noida</p>
            <p className="mt-1 text-muted-foreground">CGPA: 7.93/10</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
