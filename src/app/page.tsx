"use client";
import { useState, useEffect } from "react";
import {
  Sun, Moon, Volume2, VolumeX, ArrowUpRight, ShieldCheck,
  GraduationCap, LayoutDashboard, Code2, Smartphone, Cpu,
  Palette, Cloud, TrendingUp, Lock, Compass, ExternalLink
} from "lucide-react";
import ThreeStarfield from "@/components/ThreeStarfield";
import { NetworkGlobe3D } from "@/components/NetworkGlobe3D";
import CostEstimator from "@/components/CostEstimator";
import { COMPANY, SERVICES, PORTFOLIO, CREDENTIALS } from "@/data/companyData";
import { soundEngine } from "@/lib/soundEngine";

const PALETTES: Record<string, { label: string; accent: string; soft: string }> = {
  emerald: { label: "Emerald", accent: "#10b981", soft: "rgba(16,185,129,0.14)" },
  sapphire: { label: "Sapphire", accent: "#3b82f6", soft: "rgba(59,130,246,0.14)" },
  amethyst: { label: "Amethyst", accent: "#a855f7", soft: "rgba(168,85,247,0.14)" },
  amber: { label: "Amber", accent: "#f59e0b", soft: "rgba(245,158,11,0.14)" },
  rose: { label: "Rose", accent: "#f43f5e", soft: "rgba(244,63,94,0.14)" },
};

const SERVICE_ICONS: Record<string, typeof Code2> = {
  saas: Code2,
  web: Smartphone,
  ai: Cpu,
  design: Palette,
  cloud: Cloud,
  marketing: TrendingUp,
  security: Lock,
  consulting: Compass,
};

export default function HomePage() {
  const [isDark, setIsDark] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [paletteKey, setPaletteKey] = useState("emerald");

  const theme = PALETTES[paletteKey];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = () => {
    soundEngine.playChime();
    setIsDark((d) => !d);
  };

  const toggleSound = () => {
    soundEngine.enabled = !soundOn;
    setSoundOn(!soundOn);
    if (!soundOn) soundEngine.playClick();
  };

  return (
    <main className="min-h-screen relative overflow-x-hidden">
      <ThreeStarfield isDark={isDark} />

      <header className="sticky top-4 z-50 max-w-6xl mx-auto px-4">
        <nav className="liquid-glass rounded-full px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Al Ghadeer Digital Services Logo" className="w-10 h-10 rounded-full object-contain" />
            <div>
              <div className="font-display font-bold text-sm leading-tight tracking-tight">AL GHADEER DIGITAL</div>
              <div className="font-mono text-[10px] opacity-70">SECP {COMPANY.cuin} • NTN {COMPANY.ntn}</div>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-5 text-xs font-semibold">
            <a href="#services" className="hover:opacity-100 opacity-80 transition">Services</a>
            <a href="#portfolio" className="hover:opacity-100 opacity-80 transition">Products</a>
            <a href="#credentials" className="hover:opacity-100 opacity-80 transition">Credentials</a>
            <a href="#estimator" className="hover:opacity-100 opacity-80 transition">Estimator</a>
            <a
              href={process.env.NEXT_PUBLIC_ACADEMY_URL || "#"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-bold transition"
              style={{ color: theme.accent }}
            >
              <GraduationCap className="w-3.5 h-3.5" /> Academy
            </a>
            <a
              href={process.env.NEXT_PUBLIC_PORTAL_URL || "#"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 opacity-85 hover:opacity-100 transition"
            >
              <LayoutDashboard className="w-3.5 h-3.5" /> ERP Portal
            </a>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-1 rounded-full border border-current/15">
              {Object.entries(PALETTES).map(([key, val]) => (
                <button
                  key={key}
                  onClick={() => { soundEngine.playClick(); setPaletteKey(key); }}
                  aria-label={val.label}
                  className={`w-3.5 h-3.5 rounded-full transition-transform ${paletteKey === key ? "scale-125 ring-2 ring-offset-1 ring-current" : "opacity-75 hover:opacity-100"}`}
                  style={{ background: val.accent }}
                />
              ))}
            </div>
            <button onClick={toggleSound} aria-label="Toggle Sound" className="p-2 rounded-full border border-current/15 hover:border-current/40 transition">
              {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
            <button onClick={toggleTheme} aria-label="Toggle Theme" className="p-2 rounded-full text-white transition" style={{ background: theme.accent }}>
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Hero with 3D Interactive Network Globe */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 liquid-glass rounded-3xl p-8 md:p-10 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full font-mono text-[11px] font-bold mb-5" style={{ background: theme.soft, color: theme.accent }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: theme.accent }} />
            SECP CUIN {COMPANY.cuin} • FBR NTN {COMPANY.ntn} • UNGM #{COMPANY.ungm}
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">
            Empowering the Future of Digital Innovation.
          </h1>
          <p className="mt-5 text-sm md:text-base opacity-80 leading-relaxed">
            {COMPANY.legalName} engineers production SaaS platforms, AI workflow engines, 3D web experiences, and QR-verified IT training ecosystems.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#estimator" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-bold text-sm shadow-lg transition hover:-translate-y-0.5" style={{ background: theme.accent }}>
              Start Project Estimate <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href={process.env.NEXT_PUBLIC_ACADEMY_URL || "#"} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-current/15 font-bold text-sm transition hover:-translate-y-0.5">
              <GraduationCap className="w-4 h-4" /> Al Ghadeer Academy
            </a>
          </div>
        </div>
        <div className="lg:col-span-5 flex items-center justify-center">
          <NetworkGlobe3D accent={theme.accent} />
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-14 relative z-10">
        <div className="mb-8">
          <div className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: theme.accent }}>Full-Spectrum Capabilities</div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight mt-1">Enterprise IT &amp; Digital Services</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((s) => {
            const Icon = SERVICE_ICONS[s.id] || Code2;
            return (
              <div key={s.id} className="liquid-glass rounded-2xl p-5 flex flex-col justify-between hover:-translate-y-1 transition">
                <div>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: theme.soft, color: theme.accent }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-[11px] font-mono uppercase tracking-wider opacity-65">{s.category}</div>
                  <h3 className="font-bold text-base mt-1">{s.title}</h3>
                  <p className="text-xs opacity-75 mt-2 leading-relaxed">{s.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-current/10 flex justify-between items-center text-xs font-mono font-bold">
                  <span style={{ color: theme.accent }}>From PKR {s.pkr.toLocaleString()}</span>
                  <span className="opacity-65">{s.weeks}w avg</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="max-w-6xl mx-auto px-6 py-14 relative z-10">
        <div className="mb-8">
          <div className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: theme.accent }}>Live Shipped Products</div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight mt-1">In-House Software Portfolio</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PORTFOLIO.map((p) => (
            <div key={p.title} className="liquid-glass rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono font-bold uppercase" style={{ color: theme.accent }}>{p.category}</div>
                <h3 className="font-bold text-lg mt-1">{p.title}</h3>
                <p className="text-xs opacity-75 mt-2 leading-relaxed">{p.desc}</p>
              </div>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: theme.accent }}>
                  Launch Live Product <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="mt-5 inline-block text-xs font-mono opacity-60">Enterprise Desktop / Cloud Suite</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Credentials */}
      <section id="credentials" className="max-w-6xl mx-auto px-6 py-14 relative z-10">
        <div className="mb-8">
          <div className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: theme.accent }}>Verified Corporate Standing</div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight mt-1">Government &amp; International Registrations</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CREDENTIALS.map((c) => (
            <a key={c.id} href={c.url} target="_blank" rel="noreferrer" className="liquid-glass rounded-2xl p-6 block hover:-translate-y-1 transition">
              <div className="flex items-center justify-between mb-3">
                <ShieldCheck className="w-5 h-5" style={{ color: theme.accent }} />
                <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full" style={{ background: theme.soft, color: theme.accent }}>{c.status}</span>
              </div>
              <h3 className="font-bold text-base">{c.title}</h3>
              <p className="text-xs opacity-70 mt-1">{c.issuer}</p>
              <div className="mt-4 font-mono text-xs font-bold flex items-center justify-between">
                <span>{c.id}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Estimator */}
      <section id="estimator" className="max-w-6xl mx-auto px-6 py-14 relative z-10">
        <CostEstimator />
      </section>

      <footer className="max-w-6xl mx-auto px-6 pt-14 pb-10 relative z-10">
        <div className="liquid-glass rounded-3xl p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-current/10 text-xs">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-3">
                <img src="/logo.png" alt="Al Ghadeer Digital Services Logo" className="w-10 h-10 rounded-full object-contain" />
                <div>
                  <div className="font-display font-extrabold text-sm tracking-tight">{COMPANY.legalName}</div>
                  <div className="font-mono text-[10.5px] opacity-70">SECP CUIN: {COMPANY.cuin} • FBR NTN: {COMPANY.ntn} • UNGM #{COMPANY.ungm}</div>
                </div>
              </div>
              <p className="opacity-75 leading-relaxed max-w-md">{COMPANY.address}</p>
            </div>

            <div className="space-y-2.5">
              <div className="font-bold uppercase tracking-wider text-[11px]" style={{ color: theme.accent }}>Ecosystem</div>
              <div className="flex flex-col gap-1.5 opacity-80">
                <a href="#services" className="hover:opacity-100 transition">Enterprise Services</a>
                <a href="#portfolio" className="hover:opacity-100 transition">Software Portfolio</a>
                <a href={process.env.NEXT_PUBLIC_ACADEMY_URL || "#"} target="_blank" rel="noreferrer" className="hover:opacity-100 transition">Al Ghadeer Academy</a>
                <a href={process.env.NEXT_PUBLIC_PORTAL_URL || "#"} target="_blank" rel="noreferrer" className="hover:opacity-100 transition">Cloud ERP &amp; Client Portal</a>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="font-bold uppercase tracking-wider text-[11px]" style={{ color: theme.accent }}>Contact &amp; Official</div>
              <div className="flex flex-col gap-1.5 opacity-80">
                <a href={`mailto:${COMPANY.email}`} className="hover:underline">{COMPANY.email}</a>
                <span>{COMPANY.phone}</span>
                <a href={COMPANY.facebook} target="_blank" rel="noreferrer" className="hover:underline font-semibold">Official Facebook Page</a>
                <a href="https://leap.secp.gov.pk/#/verify-company-info/0368510" target="_blank" rel="noreferrer" className="hover:underline">Verify SECP Registration</a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap justify-between items-center gap-3 text-[11.5px] opacity-75">
            <div>&copy; {new Date().getFullYear()} <strong>{COMPANY.legalName}</strong>. All Rights Reserved.</div>
            <div className="font-mono">Incorporated in Pakistan • SECP CUIN {COMPANY.cuin}</div>
          </div>
        </div>
      </footer>
    </main>
  );
}
