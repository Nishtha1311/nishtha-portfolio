import { Award, ExternalLink } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/button";
import { certificates, certificatesFolder } from "@/data/certificates";

export default function Certificates() {
  return (
    <section id="certificates" className="py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow="04. Certificates" title="Training & Certificates" />

        <ul className="grid gap-4 sm:grid-cols-2">
          {certificates.map((c) => (
            <li
              key={c.title}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card/60 p-5"
            >
              <Award aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <h3 className="font-semibold">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.issuer}</p>
                {c.link && (
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block rounded-md text-sm text-primary hover:underline"
                  >
                    View certificate
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>

        <Button asChild size="lg" variant="outline" className="mt-8 h-10 rounded-full px-5">
          <a href={certificatesFolder} target="_blank" rel="noopener noreferrer">
            View all certificates
            <ExternalLink />
          </a>
        </Button>
      </Container>
    </section>
  );
}
