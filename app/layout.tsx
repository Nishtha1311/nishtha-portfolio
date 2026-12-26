import type { Metadata, Viewport } from "next";
import { Montserrat, Dancing_Script, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

// Signature-style logo font
const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Nishtha Vatsa | Full Stack Developer";
const description =
  "Full Stack Developer with 6 months of experience building multi-tenant SaaS apps and AI-powered tools with React, Next.js, Node.js, TypeScript and PostgreSQL.";

// No metadataBase: on Vercel, Next.js uses the production URL for OG image links.
// Set metadataBase: new URL("https://your-domain") here once you have a custom domain.
export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Nishtha Vatsa",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "MongoDB",
  ],
  authors: [{ name: "Nishtha Vatsa" }],
  creator: "Nishtha Vatsa",
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Nishtha Vatsa",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#171c28" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${montserrat.variable} ${dancing.variable} ${geistMono.variable}`}
    >
      <body className="overflow-x-hidden">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
