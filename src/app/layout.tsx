import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ravi Tiwari — Full-Stack Developer & Problem Solver",
  description:
    "Full-Stack Developer specializing in Next.js, TypeScript, Node.js, PostgreSQL, Redis, and Generative AI. 800+ LeetCode problems solved, 1700+ contest rating.",
  keywords: [
    "Ravi Tiwari",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "PostgreSQL",
    "Redis",
    "LeetCode",
    "Bilaspur",
    "Software Engineer",
  ],
  authors: [{ name: "Ravi Tiwari", url: "https://tiwariravi.me" }],
  openGraph: {
    title: "Ravi Tiwari — Full-Stack Developer & Problem Solver",
    description:
      "Full-Stack Developer specializing in Next.js, TypeScript, Node.js, PostgreSQL, Redis, and AI. 800+ LeetCode problems solved.",
    url: "https://tiwariravi.me",
    siteName: "Ravi Tiwari Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400..900;1,400..900&family=Caveat:wght@600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-brand-orange selection:text-white">
        {children}
      </body>
    </html>
  );
}
