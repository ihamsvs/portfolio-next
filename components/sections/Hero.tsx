"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowRight, Download, Server, Cloud } from "lucide-react";
import { Button } from "@/components/ui/button"; // Usaremos el botón base que ya tienes
import { GlitchText } from "@/components/shared/GlitchText"; // Importamos el componente GlitchText

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden px-6 pt-16">
      {/* Elementos Decorativos de Fondo */}
      <div className="absolute right-0 top-1/4 -z-10 h-100 w-100 bg-cyber-primary/5 blur-[100px] rounded-full" />
      <div className="absolute left-10 bottom-10 -z-10 font-mono text-[10rem] font-bold text-cyber-border/20 leading-none select-none">
        DEV
      </div>

      <div className="mx-auto max-w-4xl w-full z-10">
        {/* Badge de Estado del Sistema */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-cyber-primary/20 bg-cyber-primary/5 px-3 py-1 text-xs font-mono text-cyber-primary mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-primary"></span>
          </span>
          SYSTEM_STATUS: ONLINE // V2.0
        </motion.div>

        {/* Título Principal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-cyber-text mb-4">
            <GlitchText text="Iham Vivanco" />
          </h1>
          <h2 className="text-2xl md:text-3xl font-mono text-cyber-muted flex items-center gap-3">
            <span className="text-cyber-primary">{">"}</span>
            Full Stack Developer
          </h2>
        </motion.div>

        {/* Descripción */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 max-w-xl text-lg text-cyber-muted leading-relaxed"
        >
          Especialista en el ecosistema TypeScript (Next.js & NestJS). Construyo
          arquitecturas escalables y productos de alto rendimiento, con un
          enfoque pragmático en despliegues modernos (Vercel & Render).
        </motion.p>

        {/* Botones de Acción (Estilo Shadcn customizado con clases Tailwind) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="h-12 bg-cyber-text text-white hover:bg-cyber-primary rounded-none font-mono text-sm px-8 group transition-all duration-300"
            >
              VER PROYECTOS
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>

            {/* ACTUALIZACIÓN AQUÍ: Enlace directo al archivo en /public */}
            <a
              href="/Iham_Vivanco_CV_2026.pdf"
              download="CV_Iham_Vivanco_FullStack.pdf"
              className="inline-block"
            >
              <Button
                variant="outline"
                className="h-12 w-full border-cyber-border text-cyber-text hover:bg-cyber-bg hover:text-cyber-primary rounded-none font-mono text-sm px-8"
              >
                <Download className="mr-2 h-4 w-4" /> DESCARGAR CV
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Stats rápidos (Footer del Hero) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-4 border-t border-cyber-border pt-8"
        >
          <div className="flex flex-col">
            <span className="text-xs font-mono text-cyber-muted uppercase">
              Stack Principal
            </span>
            <span className="font-bold text-cyber-text">Next.js / Nest.js</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-mono text-cyber-muted uppercase">
              Experiencia
            </span>
            <span className="font-bold text-cyber-text">+1 Año</span>
          </div>
          <div className="hidden md:flex flex-col">
            <span className="text-xs font-mono text-cyber-muted uppercase">
              Disponibilidad
            </span>
            <span className="font-bold text-cyber-primary flex items-center gap-2">
              <Server size={14} /> Open to Work
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-mono text-cyber-muted uppercase">
              Deploy & Cloud
            </span>
            <span className="font-bold text-cyber-text flex items-center gap-2">
              <Cloud size={14} className="text-cyber-primary" /> Vercel / Render
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
