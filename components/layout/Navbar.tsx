"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Terminal, Menu, X, Github, Linkedin } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const NAV_ITEMS = [
  { name: "Proyectos", href: "#projects" },
  { name: "Stack", href: "#stack" },
  { name: "Sobre mí", href: "#about" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-cyber-border/40 bg-cyber-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo / Identidad */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-cyber-primary/10 text-cyber-primary group-hover:bg-cyber-primary group-hover:text-white transition-colors">
            <Terminal size={18} />
          </div>
          <span className="font-mono text-sm font-bold tracking-tight">
            IHAM.DEV
            <span className="animate-pulse text-cyber-primary">_</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ThemeToggle />
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-cyber-muted hover:text-cyber-primary transition-colors relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyber-primary transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Redes / Botón Contacto */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex gap-2 text-cyber-muted">
            <a
              href="https://github.com/ihamsvs"
              target="_blank"
              className="hover:text-cyber-text transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/ihamvs/"
              target="_blank"
              className="hover:text-cyber-text transition-colors"
            >
              <Linkedin size={18} />
            </a>
          </div>
          <Link
            href="mailto:ihamvivanco5@gmail.com"
            className="hidden md:inline-flex h-9 items-center justify-center rounded border border-cyber-border bg-cyber-card px-4 text-xs font-mono font-medium shadow-sm transition-colors hover:bg-cyber-bg hover:text-cyber-primary"
          >
            CONTACT_ME
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-cyber-text"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-16 left-0 right-0 bg-cyber-bg border-b border-cyber-border p-4 md:hidden flex flex-col gap-4 shadow-lg"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-sm font-mono text-cyber-muted hover:text-cyber-primary py-2 block border-l-2 border-transparent hover:border-cyber-primary pl-4 hover:bg-cyber-primary/5"
            >
              {item.name}
            </Link>
          ))}
        </motion.div>
      )}
    </header>
  );
}
