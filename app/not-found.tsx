"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-cyber-bg text-cyber-text relative overflow-hidden">
      {/* Fondo Matrix Sutil */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--cyber-border)_1px,transparent_1px),linear_gradient(to_bottom,var(--cyber-border)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none" />

      <h1 className="text-9xl font-bold font-mono text-cyber-primary opacity-50">
        404
      </h1>
      <h2 className="text-2xl font-bold mt-4 mb-2">SYSTEM FAILURE</h2>
      <p className="text-cyber-muted mb-8 text-center max-w-md">
        La ruta solicitada no existe en este sector del sistema. El enlace
        podría estar roto o haber sido eliminado.
      </p>

      <Link href="/">
        <Button className="bg-cyber-primary text-white hover:bg-cyber-accent font-mono">
          {`< VOLVER_AL_INICIO />`}
        </Button>
      </Link>
    </div>
  );
}
