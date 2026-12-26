"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Container from "./Container";
import { navLinks } from "@/data/navigation";
import { socials } from "@/data/socials";

function SocialIcons() {
  return (
    <>
      <a
        href={socials.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        className="rounded-md p-1 text-muted-foreground transition hover:text-foreground"
      >
        <FaGithub size={20} />
      </a>
      <a
        href={socials.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        className="rounded-md p-1 text-muted-foreground transition hover:text-foreground"
      >
        <FaLinkedin size={20} />
      </a>
    </>
  );
}

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between">
        <a href="#home" className="rounded-md text-lg font-semibold tracking-tight">
          Nishtha Vatsa<span className="text-primary">.</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md text-sm text-muted-foreground transition hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <SocialIcons />
          <Button asChild size="lg" className="ml-2 rounded-full px-4 font-semibold">
            <a href={socials.resume} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="border-border p-6">
            <SheetTitle className="text-lg font-semibold">Menu</SheetTitle>
            <nav aria-label="Mobile" className="mt-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <SheetClose asChild key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-md px-2 py-3 text-base text-muted-foreground transition hover:bg-muted hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-4 flex items-center gap-3 px-2">
              <SocialIcons />
            </div>
            <Button asChild size="lg" className="mt-2 rounded-full font-semibold">
              <a href={socials.resume} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </Button>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  );
}
