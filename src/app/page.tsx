import { Navbar } from "@/components/Navbar";
import { Cursor } from "@/components/Cursor";
import { Hero } from "@/components/Hero";
import { TechStack } from "@/components/TechStack";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Achievements } from "@/components/Achievements";
import { Terminal } from "@/components/Terminal";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ThreeJSSphere } from "@/components/ThreeJSSphere";

export default function Home() {
  return (
    <main className="relative bg-background min-h-screen">
      <Cursor />
      <Navbar />
      
      {/* Background 3D element */}
      <ThreeJSSphere />

      <Hero />
      <TechStack />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Achievements />
      <Terminal />
      <Contact />
      
      <Footer />
    </main>
  );
}
