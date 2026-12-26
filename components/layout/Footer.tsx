import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Nishtha Vatsa. Built with Next.js &amp; Tailwind CSS.</p>
        <a href="#home" className="rounded-md transition hover:text-foreground">
          Back to top ↑
        </a>
      </Container>
    </footer>
  );
}
