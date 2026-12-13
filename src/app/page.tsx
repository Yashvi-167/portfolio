import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Experience />
      <Contact />

      <footer className="py-10 text-center text-foreground/55 text-sm border-t border-foreground/10 glass">
        <p className="font-medium">
          Designed &amp; Engineered in 3D by{" "}
          <span className="glow-text font-bold">Yashvi</span>.
        </p>
        <p className="mt-1.5 font-mono text-xs text-foreground/45">
          Next.js &bull; Three.js &bull; Framer Motion &bull; &copy;{" "}
          {new Date().getFullYear()}
        </p>
      </footer>
    </main>
  );
}
