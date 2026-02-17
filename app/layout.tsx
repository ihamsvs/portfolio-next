import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Iham Vivanco | Full Stack Developer",
  description:
    "Desarrollador Full Stack especializado en el ecosistema TypeScript (Next.js & NestJS). Construyendo soluciones escalables y arquitecturas robustas.",
  keywords: [
    "Full Stack",
    "Developer",
    "Next.js",
    "NestJS",
    "TypeScript",
    "React",
    "Chile",
  ],
  authors: [{ name: "Iham Vivanco" }],
  creator: "Iham Vivanco",
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "https://tu-dominio.vercel.app",
    title: "Iham Vivanco | Portfolio",
    description:
      "Desarrollador Full Stack. TypeScript, Next.js, NestJS y Arquitectura Cloud.",
    siteName: "Iham Vivanco Portfolio",
    images: [
      {
        url: "/og-image.jpg", // Tienes que crear esta imagen (1200x630px)
        width: 1200,
        height: 630,
        alt: "Iham Vivanco Portfolio Preview",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      {/* ^^^ suppressHydrationWarning es vital para evitar errores de mismatch */}
      <body className="...">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Grid de fondo: Lo hacemos dinámico con opacity */}
          <div className="fixed inset-0 -z-10 h-full w-full bg-cyber-bg transition-colors duration-300">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--cyber-border)_1px,transparent_1px),linear_gradient(to_bottom,var(--cyber-border)_1px,transparent_1px)] bg-[size:14px_24px] opacity-20"></div>
            <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-cyber-primary opacity-10 blur-[100px]"></div>
          </div>

          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
