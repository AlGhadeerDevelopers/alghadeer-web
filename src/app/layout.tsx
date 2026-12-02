import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "AL GHADEER DIGITAL SERVICES (SMC-PRIVATE) LIMITED",
  description: "SECP & FBR Registered Pakistani IT Company — Custom SaaS, Web, AI, Cloud, and Brand Engineering.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${space.variable} ${jakarta.variable} ${mono.variable}`}>
      <body className="font-sans bg-[#f4f7f6] text-slate-900 dark:bg-[#070d12] dark:text-slate-100 antialiased transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
