"use client";

import { Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks } from "@/data/navigation";

// Knob position and icon come from the .dark class, so server and client markup match.
function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="relative h-6 w-12 shrink-0 rounded-full border border-border bg-muted transition-colors dark:bg-primary"
    >
      <span className="absolute left-px top-px grid size-5 place-items-center rounded-full bg-white shadow transition-transform dark:translate-x-6">
        <Sun aria-hidden="true" className="size-3.5 text-amber-500 dark:hidden" />
        <Moon aria-hidden="true" className="hidden size-3.5 text-primary dark:block" />
      </span>
    </button>
  );
}

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#home" className="rounded-md text-2xl text-muted-foreground">
          &lt;{" "}
          <span className="font-script text-3xl text-primary">Nishtha Vatsa</span>{" "}
          /&gt;
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <nav aria-label="Main" className="flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md text-[15px] transition hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="p-6">
              <SheetTitle className="text-lg font-semibold">Menu</SheetTitle>
              <nav aria-label="Mobile" className="mt-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <a
                      href={link.href}
                      className="rounded-md px-2 py-3 text-base transition hover:bg-muted hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
