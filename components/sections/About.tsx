"use client";

import { motion } from "framer-motion";
import { Terminal, Briefcase, Cpu, Languages, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";

const BentoCard = ({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className={cn(
      // DISEÑO BASE: bg-cyber-card asegura el color correcto (Blanco en Light / Azul Oscuro en Dark)
      "relative overflow-hidden rounded-xl border border-cyber-border bg-cyber-card p-6 shadow-sm hover:shadow-md transition-all duration-300",
      className,
    )}
  >
    <div className="absolute top-0 right-0 p-3 opacity-20 pointer-events-none">
      <div className="w-2 h-2 border-t-2 border-r-2 border-cyber-primary" />
    </div>
    {children}
  </motion.div>
);

export function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="mb-12">
        <span className="font-mono text-cyber-primary text-sm mb-2 block">
          02. PROFILE
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-cyber-text">
          Perfil Profesional
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:auto-rows-[160px]">
        {/* 1. Bio Principal */}
        <BentoCard className="md:col-span-2 md:row-span-2 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4 text-cyber-primary">
            <Terminal size={24} />
            <h3 className="font-mono font-bold">FULL STACK TYPESCRIPT</h3>
          </div>
          <p className="text-cyber-muted text-lg leading-relaxed">
            Mi especialidad es la unificación del desarrollo web mediante el
            ecosistema TypeScript. Orquesto soluciones end-to-end combinando la
            agilidad de Next.js en el frontend con la arquitectura modular de
            NestJS en el backend.
            <br />
            <br />
            Este enfoque me permite construir aplicaciones escalables, con tipos
            seguros (type-safe) y un rendimiento superior, como demostré al
            optimizar tiempos de carga en un <strong>60%</strong> en proyectos
            anteriores.
          </p>
        </BentoCard>

        {/* 2. Core Focus (CORREGIDO: Eliminado bg-cyber-bg/50) */}
        <BentoCard
          className="flex flex-col items-center justify-center text-center"
          delay={0.1}
        >
          <div className="w-10 h-10 bg-cyber-primary/10 rounded-full flex items-center justify-center mb-3 text-cyber-primary">
            <Cpu size={20} />
          </div>
          <h4 className="font-bold text-cyber-text">Enfoque Técnico</h4>
          <p className="font-mono text-xs text-cyber-muted mt-2">
            Clean Arch • Type Safety • Cloud Native
          </p>
        </BentoCard>

        {/* 3. Meta Actual */}
        <BentoCard className="flex flex-col justify-between group" delay={0.2}>
          <div className="flex justify-between items-start">
            <Code2 className="text-cyber-accent" size={20} />
            <span className="text-[10px] font-mono border border-cyber-border px-1 rounded text-cyber-muted">
              GOAL
            </span>
          </div>
          <div>
            <h4 className="font-bold text-cyber-text group-hover:text-cyber-accent transition-colors">
              Software Architect
            </h4>
            <p className="text-xs text-cyber-muted mt-1">
              Diseñar sistemas complejos de alto impacto y mantenibilidad.
            </p>
          </div>
        </BentoCard>

        {/* 4. Idiomas */}
        <BentoCard
          className="flex flex-col justify-between group md:col-span-1"
          delay={0.3}
        >
          <div className="flex justify-between items-start">
            <Languages className="text-cyber-primary" size={20} />
            <span className="text-[10px] font-mono border border-cyber-border px-1 rounded text-cyber-muted">
              LANGS
            </span>
          </div>
          <div>
            <h4 className="font-bold text-cyber-text">Comunicación</h4>
            <ul className="text-xs text-cyber-muted mt-2 font-mono space-y-1">
              <li className="flex justify-between">
                <span>ESPAÑOL</span> <span>[NATIVO]</span>
              </li>
              <li className="flex justify-between">
                <span>INGLÉS</span> <span>[INTERMEDIO]</span>
              </li>
              <li className="flex justify-between">
                <span>ALEMÁN</span> <span>[BÁSICO]</span>
              </li>
            </ul>
          </div>
        </BentoCard>

        {/* 5. Experiencia Resumida (CORREGIDO: Eliminado el gradiente conflictivo) */}
        <BentoCard
          className="md:col-span-2 flex flex-col justify-center relative"
          delay={0.4}
        >
          {/* Fondo sutil opcional para destacar sin romper el dark mode */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary/5 to-transparent pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <Briefcase size={18} className="text-cyber-accent" />
              <h4 className="font-bold text-cyber-text">
                Trayectoria Destacada
              </h4>
            </div>
            {/* Texto ajustado a text-cyber-muted para legibilidad */}
            <ul className="text-sm text-cyber-muted space-y-1 font-mono">
              <li> Mactec: Integración de IA & Sistemas Documentales</li>
              <li>
                {" "}
                Círculo Delta: Optimización Frontend y UX (-60% Latencia)
              </li>
              <li> Til Til: Desarrollo de soluciones locales de transporte</li>
            </ul>
          </div>
        </BentoCard>
        <BentoCard
          className="md:col-span-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-cyber-primary/30 bg-cyber-primary/5 relative overflow-hidden"
          delay={0.5}
        >
          {/* Brillo de fondo para destacar */}
          <div className="absolute -right-20 -top-20 w-40 h-40 bg-cyber-primary/10 blur-3xl rounded-full pointer-events-none" />

          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 z-10">
            {/* Icono */}
            <div className="w-14 h-14 bg-cyber-bg rounded-xl flex items-center justify-center border border-cyber-border shrink-0 shadow-inner text-2xl">
              🤖
            </div>

            {/* Texto */}
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="bg-cyber-primary/20 text-cyber-primary text-[10px] font-mono px-2 py-0.5 rounded border border-cyber-primary/20">
                  CERTIFICADO
                </span>
                <h4 className="font-bold text-cyber-text text-lg">
                  Associate AI Engineer for Developers
                </h4>
              </div>
              <p className="text-xs text-cyber-muted font-mono mb-2">
                DataCamp • Febrero 2026
              </p>
              <p className="text-sm text-cyber-muted max-w-3xl leading-relaxed">
                Especialización en integración de Inteligencia Artificial en
                aplicaciones modernas. Manejo de arquitecturas con LLMs,
                procesamiento de datos con{" "}
                <strong className="text-cyber-text">Python</strong> y
                estrategias Serverless para ecosistemas Full Stack.
              </p>
            </div>
          </div>

          {/* Tags de Tecnologías */}
          <div className="flex flex-wrap gap-2 shrink-0 z-10 mt-2 md:mt-0">
            <span className="px-2 py-1 bg-cyber-bg border border-cyber-border text-[10px] font-mono text-cyber-primary uppercase rounded-sm">
              Python
            </span>
            <span className="px-2 py-1 bg-cyber-bg border border-cyber-border text-[10px] font-mono text-cyber-primary uppercase rounded-sm">
              LLMs
            </span>
            <span className="px-2 py-1 bg-cyber-bg border border-cyber-border text-[10px] font-mono text-cyber-primary uppercase rounded-sm">
              AI Architecture
            </span>
          </div>
        </BentoCard>
      </div>
    </section>
  );
}
