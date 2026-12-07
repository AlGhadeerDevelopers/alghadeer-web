import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "AL GHADEER DIGITAL SERVICES (SMC-PRIVATE) LIMITED",
  description: "SECP (0368510) & FBR (K718254) Registered Pakistani IT Company — Custom SaaS, 3D WebGL, AI Automation, Cloud ERP & Certified IT Academy.",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AL GHADEER DIGITAL SERVICES (SMC-PRIVATE) LIMITED",
  url: "https://alghadeer-web.vercel.app",
  logo: "https://alghadeer-web.vercel.app/logo.png",
  email: "info.alghadeer@yahoo.com",
  telephone: "+92-328-7892826",
  foundingDate: "2026-11-25",
  founder: { "@type": "Person", name: "Junaid Ali" },
  sameAs: [
    "https://www.facebook.com/profile.php?id=61596034725172",
    "https://www.crunchbase.com/organization/al-ghadeer-digital-services",
    "https://github.com/alghadeerdigital"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${space.variable} ${jakarta.variable} ${mono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="font-sans bg-[#f7f9f8] text-slate-900 dark:bg-[#050a0e] dark:text-slate-100 antialiased transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
