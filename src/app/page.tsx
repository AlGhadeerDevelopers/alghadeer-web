"use client";
import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  Sun, Moon, Volume2, VolumeX, ArrowUpRight, ShieldCheck,
  GraduationCap, LayoutDashboard, ExternalLink, CheckCircle2, XCircle
} from "lucide-react";
import { CinematicEarth3D } from "@/components/CinematicEarth3D";
import { ProjectDiagnostic } from "@/components/ProjectDiagnostic";
import { COMPANY, CREDENTIALS } from "@/data/companyData";
import { soundEngine } from "@/lib/soundEngine";

gsap.registerPlugin(ScrollTrigger);

const PALETTES: Record<string, { label: string; accent: string; soft: string }> = {
  emerald: { label: "Emerald", accent: "#059669", soft: "rgba(5,150,105,0.14)" },
  sapphire: { label: "Sapphire", accent: "#2563EB", soft: "rgba(37,99,235,0.14)" },
  amethyst: { label: "Amethyst", accent: "#7C3AED", soft: "rgba(124,58,237,0.14)" },
  amber: { label: "Amber", accent: "#D97706", soft: "rgba(217,119,6,0.14)" },
  rose: { label: "Rose", accent: "#E11D48", soft: "rgba(225,29,72,0.14)" },
};

const CAPABILITIES = [
  { num: "01", title: "Custom Software & Cloud ERP", desc: "3-role operating systems (CEO, Staff, Client), real-time CRM, Kanban boards, and FBR-ready PKR/USD invoicing.", proof: "Live at alghadeer-erp.vercel.app with Supabase Realtime." },
  { num: "02", title: "Next.js & 3D WebGL Platforms", desc: "High-speed interactive websites, real-time 3D Earth shaders, and GSAP choreographed motion on Vercel Edge.", proof: "60 FPS WebGL graphics with crisp Light & Dark UI." },
  { num: "03", title: "AI, OCR & Document Studios", desc: "Browser-native PDF utilities, live OCR editors, and intelligent workflow automation tailored for enterprises.", proof: "Al Ghadeer OmniTools, GS Studio & Master CV Studio." },
  { num: "04", title: "Mobile Apps (iOS & Android)", desc: "Cross-platform React Native & Flutter applications with push notifications, offline sync, and cloud APIs.", proof: "End-to-end Play Store & App Store release readiness." },
  { num: "05", title: "UI/UX & Corporate Brand Kits", desc: "Figma design systems, print-ready corporate letterheads, bilingual Urdu/English composing, and brand identity.", proof: "Strict anti-AI craft with clean vector typography." },
  { num: "06", title: "Al Ghadeer IT & Typing Academy", desc: "3-month quarterly batches across 10 IT courses, 3D Typing Studio (>=35 WPM exam), and QR-verified certificates.", proof: "Live at alghadeer-academy-rosy.vercel.app." },
];

const SHOWCASE_PRODUCTS = [
  { tag: "Live EdTech Portal", title: "Al Ghadeer Academy", url: process.env.NEXT_PUBLIC_ACADEMY_URL || "https://alghadeer-academy-rosy.vercel.app", desc: "3D Liquid Glass English Typing Studio (>=35 WPM exam), Crystal Word Rush Game, 10 IT courses & real QR certificates.", stats: [["10", "IT Courses"], ["35+ WPM", "Official Exam"], ["QR Live", "Auto Verified"]] },
  { tag: "3-Role Cloud OS", title: "Al Ghadeer Cloud ERP", url: process.env.NEXT_PUBLIC_PORTAL_URL || "https://alghadeer-erp.vercel.app", desc: "Real-time Supabase ERP with CRM, Kanban, PKR/USD Invoicing, FBR Tax CSV, Student Roster & Certificate Studio.", stats: [["3 Roles", "Admin/Staff/Client"], ["Realtime", "Supabase Sync"], ["FBR CSV", "Tax Ready"]] },
  { tag: "Graphic Design SaaS", title: "AL Ghadeer GS Studio", url: "https://alghadeer-gs-project.vercel.app/", desc: "Browser-based Canva-grade studio with 20+ print/merch templates, 200k+ SVG icons, QR/Barcode & 3D mockups.", stats: [["200K+", "SVG Icons"], ["20+", "Print Templates"], ["3D View", "Mockup Engine"]] },
  { tag: "Privacy-First Suite", title: "Al Ghadeer OmniTools", url: "https://alghadeerdevelopers.github.io/Al-Ghadeer-OmniTools/", desc: "Zero-upload client-side PDF, image, and document processing utilities engineered for instant browser execution.", stats: [["100%", "Client-Side"], ["0ms", "Server Wait"], ["PDF/IMG", "Multi-Tool"]] },
];

export default function HomePage() {
  const [isDark, setIsDark] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [paletteKey, setPaletteKey] = useState("emerald");
  const [activeProd, setActiveProd] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const mainRef = useRef<HTMLDivElement | null>(null);

  const theme = PALETTES[paletteKey];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  // Lenis Smooth Scroll + GSAP ScrollTrigger Choreography
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onScroll = () => {
      const h = document.documentElement;
      setScrollPct((h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100);
    };
    window.addEventListener("scroll", onScroll);

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", { y: 34, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });
    }, mainRef);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    e.currentTarget.style.setProperty("--spot", theme.soft);
  };

  const academyUrl = process.env.NEXT_PUBLIC_ACADEMY_URL || "https://alghadeer-academy-rosy.vercel.app";
  const portalUrl = process.env.NEXT_PUBLIC_PORTAL_URL || "https://alghadeer-erp.vercel.app";

  return (
    <div ref={mainRef} className="min-h-screen relative overflow-x-hidden">
      {/* Top Scroll Progress Line */}
      <div className="fixed top-0 left-0 h-[3px] z-[999] transition-all duration-75" style={{ width: `${scrollPct}%`, background: `linear-gradient(90deg, #064E3B, ${theme.accent}, #C59B27)` }} />

      {/* Top Official Identity Strip */}
      <div className="text-white text-[11px] font-semibold py-2 px-4" style={{ background: "#064E3B" }}>
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <span>{COMPANY.legalName} • Incorporated in Pakistan</span>
          <span className="font-mono opacity-90">SECP CUIN: {COMPANY.cuin} • FBR NTN: {COMPANY.ntn} • UNGM #{COMPANY.ungm}</span>
        </div>
      </div>

      {/* Sticky Editorial Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/85 dark:bg-[#050a0e]/85 border-b border-slate-200/70 dark:border-slate-800">
        <nav className="max-w-6xl mx-auto px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-3">
            <img src="/logo.png" alt="Al Ghadeer Digital Services Logo" className="w-10 h-10 rounded-full object-contain" />
            <div>
              <div className="font-display font-extrabold text-sm leading-tight tracking-tight">AL GHADEER DIGITAL</div>
              <div className="font-mono text-[10px] opacity-65">Software • AI • Cloud • Academy</div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-6 text-xs font-bold">
            <a href="#capabilities" className="opacity-75 hover:opacity-100 transition">Capabilities</a>
            <a href="#showcase" className="opacity-75 hover:opacity-100 transition">Products</a>
            <a href="#standard" className="opacity-75 hover:opacity-100 transition">Standard</a>
            <a href="#diagnostic" className="opacity-75 hover:opacity-100 transition">Project Finder</a>
            <a href={academyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5" style={{ color: theme.accent }}>
              <GraduationCap className="w-3.5 h-3.5" /> Academy
            </a>
            <a href={portalUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-white" style={{ background: theme.accent }}>
              <LayoutDashboard className="w-3.5 h-3.5" /> ERP Portal
            </a>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-1 rounded-full border border-current/15">
              {Object.entries(PALETTES).map(([k, v]) => (
                <button key={k} onClick={() => { soundEngine.playClick(); setPaletteKey(k); }} aria-label={v.label} className={`w-3.5 h-3.5 rounded-full transition-transform ${paletteKey === k ? "scale-125 ring-2 ring-offset-1 ring-current" : "opacity-70"}`} style={{ background: v.accent }} />
              ))}
            </div>
            <button onClick={() => { soundEngine.enabled = !soundOn; setSoundOn(!soundOn); if (!soundOn) soundEngine.playClick(); }} aria-label="Toggle Sound" className="p-2 rounded-full border border-current/15">
              {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
            <button onClick={() => { soundEngine.playChime(); setIsDark((d) => !d); }} aria-label="Toggle Theme" className="p-2 rounded-full text-white" style={{ background: theme.accent }}>
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* HERO WITH REAL THREE.JS 3D GLOBAL EARTH */}
      <section id="top" className="max-w-6xl mx-auto px-5 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="hero-stagger inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider" style={{ color: theme.accent }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: theme.accent }} />
            Global Engineering Hub • Layyah, Pakistan to the World
          </div>
          <h1 className="hero-stagger font-display text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.04]">
            Build real software.{" "}
            <span style={{ color: theme.accent }}>Scale globally.</span>
          </h1>
          <p className="hero-stagger text-sm md:text-base opacity-80 leading-relaxed max-w-xl">
            Custom SaaS platforms, AI &amp; OCR engines, 3D WebGL experiences, and QR-verified IT training — engineered by a SECP, FBR, and UNGM registered Pakistani technology company.
          </p>
          <div className="hero-stagger flex flex-wrap gap-2 font-mono text-[11px] font-bold">
            <span className="px-3 py-1 rounded-full border border-current/15">#SECP0368510</span>
            <span className="px-3 py-1 rounded-full border border-current/15">#FBRK718254</span>
            <span className="px-3 py-1 rounded-full border border-current/15">#UNGM1313250</span>
            <span className="px-3 py-1 rounded-full border border-current/15">#RealtimeCloud</span>
          </div>
          <div className="hero-stagger flex flex-wrap gap-3 pt-2">
            <a href="#diagnostic" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-white font-bold text-sm shadow-lg hover:-translate-y-0.5 transition" style={{ background: theme.accent }}>
              Take 60-Second Project Check <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href={academyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-current/15 font-bold text-sm hover:-translate-y-0.5 transition">
              <GraduationCap className="w-4 h-4" /> Explore Academy
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 hero-stagger">
          <div className="relative rounded-3xl h-[420px] md:h-[470px] overflow-hidden border border-slate-800 shadow-2xl" style={{ background: "radial-gradient(circle at 50% 45%, #0a1f2c 0%, #040910 74%, #020509 100%)" }}>
            <CinematicEarth3D paletteKey={paletteKey} />
            <div className="absolute top-3.5 left-4 right-4 flex justify-between items-center pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-slate-950/75 border border-white/15 text-slate-200 font-mono text-[11px] font-bold inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> 3D WebGL Earth • 60 FPS
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-950/75 border border-white/15 text-slate-200 font-mono text-[11px] font-bold">Drag 360°</span>
            </div>
            <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap justify-between gap-2 pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-slate-950/75 border border-white/15 text-slate-200 font-mono text-[10.5px]">HQ: Layyah, Pakistan (30.9°N, 70.9°E)</span>
              <span className="px-3 py-1 rounded-full bg-slate-950/75 border border-white/15 text-emerald-300 font-mono text-[10.5px]">PK → UAE • UK • US • SG</span>
            </div>
          </div>
        </div>
      </section>

      {/* KINETIC MARQUEE */}
      <div className="marquee-wrap py-3.5 text-white overflow-hidden" style={{ background: "#064E3B" }}>
        <div className="marquee-track gap-10">
          {[1, 2].map((dup) => (
            <React.Fragment key={dup}>
              <span className="text-xs font-bold whitespace-nowrap"><strong className="font-mono text-amber-300 mr-2">#CustomSaaS</strong>Multi-tenant cloud ERPs &amp; POS systems</span>
              <span className="text-xs font-bold whitespace-nowrap"><strong className="font-mono text-amber-300 mr-2">#NextJS15</strong>Production web apps with Supabase Realtime</span>
              <span className="text-xs font-bold whitespace-nowrap"><strong className="font-mono text-amber-300 mr-2">#AIAutomation</strong>OCR document pipelines &amp; intelligent agents</span>
              <span className="text-xs font-bold whitespace-nowrap"><strong className="font-mono text-amber-300 mr-2">#Academy</strong>English Typing (&gt;=35 WPM) &amp; 10 IT Courses</span>
              <span className="text-xs font-bold whitespace-nowrap"><strong className="font-mono text-amber-300 mr-2">#QRVerified</strong>Real-time online credential verification</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 01-06 NUMBERED CAPABILITIES */}
      <section id="capabilities" className="max-w-6xl mx-auto px-5 py-16">
        <div className="gsap-reveal mb-8">
          <div className="font-mono text-xs font-extrabold uppercase tracking-widest" style={{ color: theme.accent }}>Know Our Capabilities</div>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight mt-1">Six core engines we build &amp; deploy</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPABILITIES.map((c) => (
            <div key={c.num} onMouseMove={handleCardMove} className="gsap-reveal liquid-glass spotlight-card rounded-2xl p-6 flex flex-col justify-between gap-4 hover:-translate-y-1">
              <div>
                <div className="font-mono text-2xl font-extrabold" style={{ color: theme.accent }}>{c.num}</div>
                <h3 className="font-display text-lg font-extrabold mt-2">{c.title}</h3>
                <p className="text-xs opacity-75 mt-2 leading-relaxed">{c.desc}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border-l-2 text-xs" style={{ borderColor: theme.accent }}>
                <div className="font-mono text-[10px] font-extrabold uppercase" style={{ color: theme.accent }}>Live Proof</div>
                <div className="mt-0.5 opacity-85">{c.proof}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE LIVE PRODUCT SHOWCASE */}
      <section id="showcase" className="max-w-6xl mx-auto px-5 py-16">
        <div className="gsap-reveal mb-8">
          <div className="font-mono text-xs font-extrabold uppercase tracking-widest" style={{ color: theme.accent }}>Shipped In-House Ecosystem</div>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight mt-1">Interactive Software Showcase</h2>
        </div>
        <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-2.5">
            {SHOWCASE_PRODUCTS.map((p, idx) => (
              <button
                key={p.title}
                onClick={() => { soundEngine.playClick(); setActiveProd(idx); }}
                className={`w-full text-left p-4 rounded-2xl border transition ${activeProd === idx ? "liquid-glass" : "border-current/10 hover:border-current/30"}`}
                style={activeProd === idx ? { borderColor: theme.accent } : {}}
              >
                <div className="font-mono text-[10px] font-extrabold uppercase" style={{ color: theme.accent }}>{p.tag}</div>
                <div className="font-bold text-sm mt-0.5">{p.title}</div>
                <div className="text-xs opacity-70 mt-1 line-clamp-2">{p.desc}</div>
              </button>
            ))}
          </div>
          <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 flex flex-col justify-between gap-6">
            <div className="rounded-2xl border border-current/10 overflow-hidden bg-slate-50 dark:bg-slate-950">
              <div className="px-4 py-2.5 border-b border-current/10 flex justify-between items-center text-[11px] font-mono opacity-75">
                <span>{SHOWCASE_PRODUCTS[activeProd].url.replace("https://", "")}</span>
                <span style={{ color: theme.accent }}>PRODUCTION LIVE</span>
              </div>
              <div className="p-6 space-y-5">
                <div>
                  <div className="font-mono text-[11px] font-bold uppercase" style={{ color: theme.accent }}>{SHOWCASE_PRODUCTS[activeProd].tag}</div>
                  <h3 className="font-display text-2xl font-extrabold mt-1">{SHOWCASE_PRODUCTS[activeProd].title}</h3>
                  <p className="text-xs md:text-sm opacity-75 mt-2">{SHOWCASE_PRODUCTS[activeProd].desc}</p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {SHOWCASE_PRODUCTS[activeProd].stats.map(([val, lbl]) => (
                    <div key={lbl} className="p-3 rounded-xl border border-current/10 bg-white dark:bg-slate-900">
                      <div className="font-mono text-base font-extrabold" style={{ color: theme.accent }}>{val}</div>
                      <div className="text-[11px] opacity-65">{lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <a href={SHOWCASE_PRODUCTS[activeProd].url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-xs font-bold" style={{ background: theme.accent }}>
                Launch Live Platform <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RED FLAGS VS AL GHADEER STANDARD */}
      <section id="standard" className="max-w-6xl mx-auto px-5 py-16">
        <div className="gsap-reveal mb-8">
          <div className="font-mono text-xs font-extrabold uppercase tracking-widest" style={{ color: theme.accent }}>Read The Signs</div>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight mt-1">Typical agency red flags vs. Al Ghadeer standard</h2>
        </div>
        <div className="gsap-reveal grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-3xl p-7 border border-rose-500/25 bg-rose-500/5 space-y-3">
            <h3 className="font-display text-lg font-extrabold text-rose-600 dark:text-rose-400">Red Flags (What We Never Do)</h3>
            {[
              "Unregistered freelancers disappearing mid-project with no legal accountability",
              "Static demo dashboards filled with fake numbers instead of live cloud databases",
              "Bloated copy-paste templates that break on mobile screens",
              "Unverifiable PDF certificates and invoices with no QR authenticity check",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-xs md:text-sm font-medium">
                <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" /><span>{item}</span>
              </div>
            ))}
          </div>
          <div className="rounded-3xl p-7 border border-emerald-500/30 bg-emerald-500/5 space-y-3">
            <h3 className="font-display text-lg font-extrabold" style={{ color: theme.accent }}>Green Flags (Al Ghadeer Standard)</h3>
            {[
              "Legally incorporated SECP (0368510), FBR (K718254) & UNGM (#1313250) company",
              "100% live Supabase PostgreSQL & Row Level Security on every project",
              "Custom Next.js 15, Three.js WebGL & GSAP motion craft",
              "Real-time scannable QR verification for every invoice and certificate",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-xs md:text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: theme.accent }} /><span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 4-QUESTION DIAGNOSTIC */}
      <section id="diagnostic" className="max-w-6xl mx-auto px-5 py-16">
        <div className="gsap-reveal mb-6">
          <div className="font-mono text-xs font-extrabold uppercase tracking-widest" style={{ color: theme.accent }}>Interactive Scope Check</div>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight mt-1">Find your exact system &amp; estimate in 4 clicks</h2>
        </div>
        <div className="gsap-reveal">
          <ProjectDiagnostic accent={theme.accent} />
        </div>
      </section>

      {/* VERIFIED CREDENTIALS */}
      <section id="credentials" className="max-w-6xl mx-auto px-5 py-12">
        <div className="gsap-reveal grid grid-cols-1 md:grid-cols-3 gap-4">
          {CREDENTIALS.map((c) => (
            <a key={c.id} href={c.url} target="_blank" rel="noreferrer" className="liquid-glass rounded-2xl p-6 block hover:-translate-y-1 transition">
              <div className="flex justify-between items-center mb-3">
                <ShieldCheck className="w-5 h-5" style={{ color: theme.accent }} />
                <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full" style={{ background: theme.soft, color: theme.accent }}>{c.status}</span>
              </div>
              <h3 className="font-bold text-base">{c.title}</h3>
              <p className="text-xs opacity-70 mt-1">{c.issuer}</p>
              <div className="mt-4 font-mono text-xs font-bold flex items-center justify-between">
                <span>{c.id}</span><ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* CORPORATE FOOTER */}
      <footer className="max-w-6xl mx-auto px-5 pt-10 pb-12">
        <div className="liquid-glass rounded-3xl p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-current/10 text-xs">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-3">
                <img src="/logo.png" alt="Al Ghadeer Logo" className="w-10 h-10 rounded-full object-contain" />
                <div>
                  <div className="font-display font-extrabold text-sm">{COMPANY.legalName}</div>
                  <div className="font-mono text-[10.5px] opacity-70">SECP CUIN: {COMPANY.cuin} • FBR NTN: {COMPANY.ntn} • UNGM #{COMPANY.ungm}</div>
                </div>
              </div>
              <p className="opacity-75 leading-relaxed max-w-md">{COMPANY.address}</p>
            </div>
            <div className="space-y-2">
              <div className="font-bold uppercase tracking-wider text-[11px]" style={{ color: theme.accent }}>Ecosystem</div>
              <div className="flex flex-col gap-1.5 opacity-80">
                <a href="#capabilities" className="hover:opacity-100">Capabilities</a>
                <a href="#showcase" className="hover:opacity-100">Software Portfolio</a>
                <a href={academyUrl} target="_blank" rel="noreferrer" className="hover:opacity-100">Al Ghadeer Academy</a>
                <a href={portalUrl} target="_blank" rel="noreferrer" className="hover:opacity-100">Cloud ERP &amp; Client Portal</a>
              </div>
            </div>
            <div className="space-y-2">
              <div className="font-bold uppercase tracking-wider text-[11px]" style={{ color: theme.accent }}>Contact &amp; Official</div>
              <div className="flex flex-col gap-1.5 opacity-80">
                <a href={`mailto:${COMPANY.email}`} className="hover:underline">{COMPANY.email}</a>
                <span>{COMPANY.phone}</span>
                <a href={COMPANY.facebook} target="_blank" rel="noreferrer" className="hover:underline font-semibold">Official Facebook Page</a>
                <a href="https://www.crunchbase.com/organization/al-ghadeer-digital-services" target="_blank" rel="noreferrer" className="hover:underline">Crunchbase Profile</a>
              </div>
            </div>
          </div>
          <div className="pt-6 flex flex-wrap justify-between items-center gap-3 text-[11.5px] opacity-75">
            <div>&copy; {new Date().getFullYear()} <strong>{COMPANY.legalName}</strong>. All Rights Reserved.</div>
            <div className="font-mono">Incorporated in Pakistan • SECP CUIN {COMPANY.cuin}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
