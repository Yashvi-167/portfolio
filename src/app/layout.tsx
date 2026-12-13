import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import SpaceBackgroundWrapper from "@/components/3d/SpaceBackgroundWrapper";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Yashvi Shingala | Full Stack Developer & 3D Web Engineer",
  description:
    "Yashvi Shingala — Computer Engineering student and Full Stack Developer building scalable web applications, AI/ML tools, and interactive 3D digital experiences.",
  keywords: [
    "Yashvi Shingala",
    "Yashvi",
    "Full Stack Developer",
    "Computer Engineering",
    "Next.js Portfolio",
    "Three.js",
    "React Three Fiber",
    "AI ML",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-background text-foreground relative`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SpaceBackgroundWrapper />
          <SmoothScroll>
            <Preloader />
            <div className="relative z-10">{children}</div>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
