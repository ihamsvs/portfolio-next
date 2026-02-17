import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen relative bg-cyber-bg/30">
      <Navbar />

      {/* Contenedor principal con espaciado consistente */}
      <div className="relative z-10 flex flex-col">
        <Hero />

        {/* TechStack sirve como transición visual */}
        <TechStack />

        <Projects />

        {/* Fondo blanco para separar visualmente el About */}
        <div className="bg-white/50 border-y border-cyber-border">
          <About />
        </div>

        <Contact />
      </div>
    </main>
  );
}
