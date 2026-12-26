import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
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
  themeColor: "#020617",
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
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
