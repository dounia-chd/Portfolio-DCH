import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/layout/providers";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { CursorGlow } from "@/components/effects/cursor-glow";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dounia Chraoua | Software Engineer & Cloud Architect",
  description:
    "Portfolio of Dounia Chraoua — Software Engineer, Cybersecurity Specialist, Full Stack Developer & Cloud DevOps Engineer. Building secure, scalable systems.",
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "Cloud Architect",
    "DevOps",
    "Cybersecurity",
    "Portfolio",
    "Dounia Chraoua",
  ],
  authors: [{ name: "Dounia Chraoua" }],
  openGraph: {
    title: "Dounia Chraoua | Software Engineer & Cloud Architect",
    description: "Building secure, scalable systems for the modern web.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <Providers>
          <SmoothScroll>
            <CursorGlow />
            {children}
          </SmoothScroll>
        </Providers>
      </body>
    </html>
  );
}
