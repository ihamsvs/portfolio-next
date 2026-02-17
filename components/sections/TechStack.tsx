"use client";

import { cn } from "@/lib/utils";

const TECH_STACK = [
  "Next.js",
  "React",
  "React Native",
  "Flutter",
  "Dart",
  "TypeScript",
  "Tailwind",
  "Node.js",
  "NestJS",
  "Vercel",
  "Render",
  "Spring Boot",
  "AWS (Basic)",
  "Docker",
  "PostgreSQL",
  "MongoDB",
  "Git",
];

export function TechStack() {
  return (
    <section className="py-8 border-y border-cyber-border bg-cyber-bg/50 backdrop-blur-sm overflow-hidden relative">
      {/* Máscaras de desvanecimiento laterales */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-cyber-bg to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-cyber-bg to-transparent z-10" />

      <div className="flex w-max">
        {/* Renderizamos la lista 2 veces para el loop infinito */}
        <div className="flex animate-scroll hover:[animation-play-state:paused]">
          {[...TECH_STACK, ...TECH_STACK].map((tech, index) => (
            <div
              key={index}
              className="mx-8 flex items-center group cursor-default"
            >
              <span className="text-xl md:text-2xl font-mono font-bold text-cyber-muted/40 uppercase tracking-tighter group-hover:text-cyber-primary transition-colors select-none">
                {tech}
              </span>
              {/* Separador decorativo */}
              <span className="ml-8 text-cyber-primary/20">/</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
