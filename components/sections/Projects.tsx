"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { CyberFrame } from "@/components/ui/cyber-frame";

const PROJECTS = [
  {
    id: "01",
    title: "LUMENS | AI Travel Planner",
    category: "AI / Web App",
    status: "Production",
    isAI: true,
    description:
      "Motor de recomendación inteligente que transforma consultas de lenguaje natural en guías de viaje visuales. Utiliza Google Gemini Pro y orquestación de múltiples APIs.",
    stack: [
      "Next.js",
      "NestJS",
      "Gemini Pro",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn",
    ],
    links: { demo: "https://lumens-frontend.vercel.app/", repo: "#" },
    image: "/images/lumens.png",
    url: "lumens-frontend.vercel.app",
  },
  {
    id: "02",
    title: "Book Social",
    category: "Social Platform",
    status: "Beta",
    description:
      "Aplicación mobile social vertical para amantes de la lectura. Permite seguimiento de lectura, clubes de libros y reseñas con un diseño moderno.",
    stack: ["Dart", "Flutter", "Supabase", "PostgreSQL"],
    links: { demo: "#", repo: "#" },
    image: "/images/book-social.jpeg",
    url: "book-social.app",
  },
  {
    id: "03",
    title: "Conway's Game of Life",
    category: "Algorithmic Simulation",
    status: "Live Demo",
    description:
      "Implementación optimizada del autómata celular de Conway. Lógica pura de matrices y renderizado de alto rendimiento sin dependencias de frameworks.",
    stack: ["Vanilla JS", "HTML5 Canvas", "CSS3", "Algorithms"],
    links: {
      demo: "https://ihamsvs.github.io/game-of-life-js/", // <--- Pon tu link aquí
      repo: "#",
    },
    image: "/images/game-of-life.PNG", // <--- Asegúrate de subir esta imagen
    url: "life.js/simulation",
  },
  {
    id: "04",
    title: "Til Til en Ruta",
    category: "Crowdsourcing / Mobile", // Cambiado a Crowdsourcing
    status: "Beta Pública",
    // DESCRIPCIÓN ACTUALIZADA:
    description:
      "Plataforma colaborativa de transporte rural. Permite a la comunidad reportar avistamientos de buses en tiempo real, creando una red de información compartida para reducir la incertidumbre de los tiempos de espera.",
    stack: ["Dart", "Flutter", "Google Maps", "Supabase"],
    links: { demo: "#", repo: "#" },
    image: "/images/tiltil-en-ruta.jpeg", // Asegúrate de tener esta imagen
    url: "tiltil-ruta.app",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="mx-auto max-w-6xl">
        {/* Header de Sección */}
        <div className="flex items-end justify-between mb-16 border-b border-cyber-border pb-6">
          <div>
            <span className="font-mono text-cyber-primary text-sm mb-2 block">
              01. WORK
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-cyber-text">
              Proyectos Destacados
            </h2>
          </div>
          <span className="font-mono text-cyber-muted hidden md:block text-xs">
            DIR: /HOME/PROJECTS_
          </span>
        </div>

        {/* Grid de Proyectos */}
        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-cyber-card border border-cyber-border p-6 hover:shadow-[4px_4px_0px_0px_rgba(37,99,235,0.1)] transition-all duration-300 flex flex-col h-full rounded-xl"
            >
              {/* Decoración de esquina */}
              <div className="absolute top-0 right-0 p-3 opacity-50">
                <Layers size={16} className="text-cyber-border" />
              </div>
              {project.isAI && (
                <div className="absolute -top-3 -left-3 z-30">
                  <span className="bg-gradient-to-r from-cyber-primary to-cyber-accent text-white text-[10px] font-mono font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1 border border-white/10 animate-pulse">
                    ✨ AI POWERED
                  </span>
                </div>
              )}

              {/* Meta Header (ID y Status) */}
              <div className="flex justify-between items-center mb-6 font-mono text-xs text-cyber-muted uppercase tracking-wider">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyber-primary/50 animate-pulse"></span>
                  ID: {project.id}
                </span>
                <span className="border border-cyber-border px-2 py-0.5 rounded text-[10px] bg-cyber-bg">
                  {project.status}
                </span>
              </div>

              {/* IMAGEN (Dentro del CyberFrame) */}
              <div className="mb-6 w-full">
                <CyberFrame
                  url={project.url}
                  className="w-full shadow-sm group-hover:shadow-md transition-shadow"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </CyberFrame>
              </div>

              {/* Título y Descripción */}
              <h3 className="text-xl font-bold mb-3 text-cyber-text group-hover:text-cyber-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-cyber-muted text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              {/* Stack Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-cyber-bg border border-cyber-border text-[10px] font-mono text-cyber-text uppercase rounded-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Botones de Acción */}
              <div className="flex gap-3 mt-auto pt-6 border-t border-cyber-border/50">
                {/* Botón CODE */}
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full font-mono text-xs h-9 hover:bg-cyber-bg hover:text-cyber-primary border-cyber-border"
                  >
                    <Github className="w-3 h-3 mr-2" /> CODE
                  </Button>
                </a>

                {/* Botón DEMO (Ahora sí funciona) */}
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button
                    size="sm"
                    className="w-full font-mono text-xs h-9 bg-cyber-text text-white hover:bg-cyber-primary"
                  >
                    <ExternalLink className="w-3 h-3 mr-2" /> DEMO
                  </Button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
