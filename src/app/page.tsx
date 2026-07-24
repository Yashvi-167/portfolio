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
      
      <footer className="py-8 text-center text-foreground/50 text-sm border-t border-foreground/5">
        <p>Designed and Built by Yashvi.</p>
        <p className="mt-1 font-mono">&copy; {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </main>
  );
}
