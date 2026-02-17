"use client";

import * as React from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import {
  Terminal,
  User,
  Briefcase,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Copy,
} from "lucide-react";
import { toast } from "sonner"; // Opcional: Si usas notificaciones

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  // Efecto para escuchar Ctrl+K o Cmd+K
  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  // Función para manejar acciones
  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false);
    command();
  }, []);

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Global Command Menu"
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[640px] w-full max-h-[80vh] bg-cyber-bg/95 backdrop-blur-xl border border-cyber-border shadow-2xl rounded-xl z-[9999] overflow-hidden p-2"
    >
      <div className="flex items-center border-b border-cyber-border/50 px-3 pb-2">
        <Terminal className="mr-2 h-4 w-4 text-cyber-muted" />
        <Command.Input
          placeholder="Escribe un comando o busca..."
          className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-cyber-muted disabled:cursor-not-allowed disabled:opacity-50 text-cyber-text font-mono"
        />
      </div>

      <Command.List className="overflow-y-auto max-h-[300px] py-2 px-1 scroll-py-2">
        <Command.Empty className="py-6 text-center text-sm text-cyber-muted font-mono">
          No results found.
        </Command.Empty>

        <Command.Group
          heading="Navegación"
          className="text-xs font-mono text-cyber-muted px-2 py-1.5 uppercase"
        >
          <Command.Item
            onSelect={() => runCommand(() => router.push("#projects"))}
            className="flex items-center px-2 py-2 rounded-md hover:bg-cyber-primary/10 hover:text-cyber-primary cursor-pointer transition-colors group text-sm text-cyber-text font-sans"
          >
            <Briefcase className="mr-2 h-4 w-4" />
            <span>Ir a Proyectos</span>
            <span className="ml-auto text-xs opacity-50 group-hover:opacity-100 font-mono">
              P
            </span>
          </Command.Item>

          <Command.Item
            onSelect={() => runCommand(() => router.push("#about"))}
            className="flex items-center px-2 py-2 rounded-md hover:bg-cyber-primary/10 hover:text-cyber-primary cursor-pointer transition-colors group text-sm text-cyber-text font-sans"
          >
            <User className="mr-2 h-4 w-4" />
            <span>Sobre Mí (Perfil)</span>
            <span className="ml-auto text-xs opacity-50 group-hover:opacity-100 font-mono">
              A
            </span>
          </Command.Item>
        </Command.Group>

        <Command.Separator className="h-px bg-cyber-border/50 my-2" />

        <Command.Group
          heading="Social & Contacto"
          className="text-xs font-mono text-cyber-muted px-2 py-1.5 uppercase"
        >
          <Command.Item
            onSelect={() =>
              runCommand(() => window.open("https://github.com", "_blank"))
            }
            className="flex items-center px-2 py-2 rounded-md hover:bg-cyber-primary/10 hover:text-cyber-primary cursor-pointer transition-colors text-sm text-cyber-text font-sans"
          >
            <Github className="mr-2 h-4 w-4" />
            <span>GitHub</span>
            <ExternalLink className="ml-auto h-3 w-3 opacity-50" />
          </Command.Item>

          <Command.Item
            onSelect={() =>
              runCommand(() => window.open("https://linkedin.com", "_blank"))
            }
            className="flex items-center px-2 py-2 rounded-md hover:bg-cyber-primary/10 hover:text-cyber-primary cursor-pointer transition-colors text-sm text-cyber-text font-sans"
          >
            <Linkedin className="mr-2 h-4 w-4" />
            <span>LinkedIn</span>
            <ExternalLink className="ml-auto h-3 w-3 opacity-50" />
          </Command.Item>

          <Command.Item
            onSelect={() =>
              runCommand(() => {
                navigator.clipboard.writeText("contacto@iham.dev");
                alert("Email copiado al portapapeles"); // O usa un toast mejor
              })
            }
            className="flex items-center px-2 py-2 rounded-md hover:bg-cyber-primary/10 hover:text-cyber-primary cursor-pointer transition-colors text-sm text-cyber-text font-sans"
          >
            <Mail className="mr-2 h-4 w-4" />
            <span>Copiar Email</span>
            <Copy className="ml-auto h-3 w-3 opacity-50" />
          </Command.Item>
        </Command.Group>
      </Command.List>

      <div className="border-t border-cyber-border/50 px-3 py-2 flex items-center justify-between">
        <span className="text-[10px] text-cyber-muted font-mono">
          Usa las flechas ↑↓ para navegar
        </span>
        <span className="text-[10px] text-cyber-muted font-mono bg-cyber-border/30 px-1.5 py-0.5 rounded">
          ESC para cerrar
        </span>
      </div>
    </Command.Dialog>
  );
}
