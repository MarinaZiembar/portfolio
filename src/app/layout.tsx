import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import PageTransition, { pageTransitionScript } from "@/components/PageTransition";

const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://marina-ziembar.vercel.app"),
  // No indexar en buscadores (Google, etc.)
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  title: "Marina Ziembar — Sr Front-end Engineer & Creative Technologist",
  description:
    "Desarrolladora front-end con formación en Diseño Gráfico y UX/UI, en Buenos Aires. React, Next.js, TypeScript y Tailwind.",
  openGraph: {
    title: "Marina Ziembar — Sr Front-end Engineer & Creative Technologist",
    description: "Experiencias web pulidas e interactivas, donde el diseño y el código trabajan juntos.",
    locale: "es_AR",
    type: "website",
    siteName: "Marina Ziembar",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#E63B2A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pageTransitionScript }} />
      </head>
      <body>
        {children}
        <PageTransition />
      </body>
    </html>
  );
}
