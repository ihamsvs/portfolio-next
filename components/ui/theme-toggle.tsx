"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon"
      className="h-9 w-9 border-cyber-border bg-cyber-bg hover:bg-cyber-primary/10 hover:text-cyber-primary hover:border-cyber-primary transition-all rounded-md relative overflow-hidden"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      aria-label="Cambiar tema"
    >
      {/* Sol: Visible en Light, oculto en Dark */}
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-cyber-text" />

      {/* Luna: Oculta en Light, visible en Dark */}
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-cyber-text" />
    </Button>
  );
}
