"use client";

import { cn } from "@/lib/utils";

interface CyberFrameProps {
  children: React.ReactNode;
  className?: string;
  url?: string;
}

export function CyberFrame({
  children,
  className,
  url = "localhost:3000",
}: CyberFrameProps) {
  return (
    <div
      className={cn(
        "relative rounded-lg border border-cyber-border bg-cyber-bg/50 backdrop-blur-sm shadow-xl overflow-hidden group",
        className,
      )}
    >
      {/* Barra de Navegador Ficticia (Estilo Y2K) */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-cyber-border bg-cyber-card/50 backdrop-blur-md z-20 relative">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
        </div>

        {/* Barra de URL falsa */}
        <div className="mx-auto w-full max-w-[200px] rounded-md bg-cyber-bg/80 px-2 py-0.5 text-center text-[10px] font-mono text-cyber-muted/60 border border-cyber-border/50">
          {url}
        </div>
      </div>

      {/* Contenedor de la Imagen */}
      <div className="relative w-full overflow-hidden">
        {/* Overlay Cyber al hacer Hover (Opcional) */}
        <div className="absolute inset-0 bg-cyber-primary/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none mix-blend-overlay" />

        {/* Scanline effect (Muy Cybercore) */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.02)_50%)] bg-[length:100%_4px] pointer-events-none z-20" />

        {children}
      </div>
    </div>
  );
}
