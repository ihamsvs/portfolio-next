"use client";

import { motion } from "framer-motion";
import { Mail, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "ihamvivanco5@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-24 px-6 border-t border-cyber-border bg-cyber-bg relative overflow-hidden transition-colors duration-300">
      {/* Fondo de Grilla Adaptativo */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--cyber-border)_1px,transparent_1px),linear_gradient(to_bottom,var(--cyber-border)_1px,transparent_1px)] bg-[size:14px_24px] opacity-20 pointer-events-none" />

      {/* Luz ambiental decorativa */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-cyber-primary/5 blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-cyber-primary/10 text-cyber-primary font-mono text-xs mb-6 border border-cyber-primary/20">
            ● OPEN TO WORK
          </span>

          <h2 className="text-4xl md:text-6xl font-bold text-cyber-text mb-6 tracking-tight">
            ¿Construimos algo <span className="text-gradient">épico?</span>
          </h2>

          <p className="text-cyber-muted text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Estoy disponible para proyectos freelance o roles full-time. Si
            tienes una idea o simplemente quieres hablar de código, manhwas o
            entrenamiento, escríbeme.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            {/* Botón Principal: Contraste invertido inteligente */}
            <a href={`mailto:${email}`}>
              <Button
                size="lg"
                className="h-14 px-8 text-base bg-cyber-text text-cyber-bg hover:bg-cyber-primary hover:text-white transition-all font-mono shadow-lg hover:shadow-cyber-primary/25"
              >
                <Mail className="mr-2 h-5 w-5" /> Enviar Correo
              </Button>
            </a>

            {/* Botón Copiar */}
            <Button
              variant="outline"
              size="lg"
              className="h-14 px-8 text-base border-cyber-border bg-cyber-bg text-cyber-text hover:bg-cyber-card hover:border-cyber-primary transition-all font-mono"
              onClick={handleCopy}
            >
              {copied ? (
                <>
                  <span className="text-green-500 font-bold mr-2">
                    ¡Copiado!
                  </span>
                  <Check className="h-4 w-4 text-green-500" />
                </>
              ) : (
                <>
                  {email}
                  <Copy className="ml-2 h-4 w-4 text-cyber-muted" />
                </>
              )}
            </Button>
          </div>
        </motion.div>

        {/* Footer Links */}
        <footer className="mt-24 pt-8 border-t border-cyber-border flex flex-col md:flex-row justify-between items-center text-cyber-muted text-sm font-mono">
          <p>© 2026 Iham Vivanco. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a
              href="https://github.com/ihamsvs"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyber-primary transition-colors uppercase font-bold"
            >
              GITHUB
            </a>
            <a
              href="https://www.linkedin.com/in/ihamvs/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyber-primary transition-colors uppercase font-bold"
            >
              LINKEDIN
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
