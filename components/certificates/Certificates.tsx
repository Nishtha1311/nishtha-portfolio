import { Award, ExternalLink } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/button";
import { certificates, certificatesFolder } from "@/data/certificates";

const card =
  "flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center shadow-[0_10px_30px_-15px_rgba(0,0,0,0.25)] transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(85,25,139,0.35)]";

export default function Certificates() {
  return (
    <section id="achievements" className="py-20 md:py-24">
      <Container>
        <SectionHeading
          title="Achievements And Certifications"
          emoji="🏆"
          subtitle="Problem solving, certifications and training"
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <li className={card}>
            <SiLeetcode aria-hidden="true" className="size-14 text-[#f89f1b]" />
            <h3 className="mt-4 font-semibold">180+ LeetCode Problems</h3>
            <p className="mt-2 text-sm text-muted-foreground">Data structures &amp; algorithms practice</p>
          </li>
          {certificates.map((c) => (
            <li key={c.title} className={card}>
              <Award aria-hidden="true" className="size-14 text-primary" />
              <h3 className="mt-4 font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.issuer}</p>
              {c.link && (
                <Button asChild size="sm" className="mt-4 h-7 rounded-md px-3 text-xs font-semibold uppercase">
                  <a href={c.link} target="_blank" rel="noopener noreferrer">
                    Certificate
                  </a>
                </Button>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <Button asChild className="h-auto rounded-md px-6 py-3 text-sm font-semibold uppercase">
            <a href={certificatesFolder} target="_blank" rel="noopener noreferrer">
              View All Certificates
              <ExternalLink />
            </a>
          </Button>
        </div>
      </Container>
    </section>
  );
}
