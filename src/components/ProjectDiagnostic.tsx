"use client";
import React, { useState } from "react";
import { RotateCcw, Send, ExternalLink, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { COMPANY } from "@/data/companyData";
import { soundEngine } from "@/lib/soundEngine";

const QUESTIONS = [
  {
    q: "What are you looking to build with Al Ghadeer Digital Services?",
    opts: [
      { t: "Custom SaaS / Cloud ERP", pkr: 150000, tag: "Custom SaaS & ERP" },
      { t: "High-End 3D Website / Store", pkr: 95000, tag: "3D Web Platform" },
      { t: "AI / OCR Automation or App", pkr: 120000, tag: "AI & Mobile App" },
    ],
  },
  {
    q: "Do you need multi-role login (Admin, Staff, Client) & real-time database?",
    opts: [
      { t: "Yes — Full 3-Role Supabase Cloud", pkr: 45000, tag: "Realtime RLS" },
      { t: "Admin Dashboard Only", pkr: 20000, tag: "Admin CMS" },
      { t: "No — Public Showcase Only", pkr: 0, tag: "Public Site" },
    ],
  },
  {
    q: "Will you need QR-verified invoicing, certificates, or FBR tax exports?",
    opts: [
      { t: "Yes — Full QR Verification & FBR CSV", pkr: 30000, tag: "QR + FBR Ready" },
      { t: "Invoices Only", pkr: 15000, tag: "Invoicing" },
      { t: "Not Needed Right Now", pkr: 0, tag: "Core Scope" },
    ],
  },
  {
    q: "What is your target launch timeline?",
    opts: [
      { t: "Priority Express (2 Weeks)", pkr: 25000, tag: "Priority Delivery" },
      { t: "Standard Sprint (3–4 Weeks)", pkr: 0, tag: "Standard Delivery" },
      { t: "Flexible / Phased Rollout", pkr: 0, tag: "Phased" },
    ],
  },
];

export function ProjectDiagnostic({ accent }: { accent: string }) {
  const [step, setStep] = useState(0);
  const [total, setTotal] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("");

  const pick = (pkr: number, tag: string) => {
    soundEngine.playClick();
    setTotal((prev) => prev + pkr);
    setTags((prev) => [...prev, tag]);
    setStep((prev) => prev + 1);
  };

  const reset = () => {
    soundEngine.playClick();
    setStep(0); setTotal(0); setTags([]); setStatus("");
  };

  const submitToErp = async (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playChime();
    if (supabase) {
      const { error } = await supabase.from("leads").insert([{
        full_name: name,
        email,
        phone,
        selected_services: tags,
        currency: "PKR",
        estimated_budget: total,
        timeline: tags[3] || "Standard",
        status: "new",
      }]);
      if (error) {
        setStatus(`Could not sync: ${error.message}`);
        return;
      }
      setStatus("Synced live to Al Ghadeer CEO ERP CRM!");
      setName(""); setEmail(""); setPhone("");
    } else {
      setStatus("Scope ready — connect Supabase env keys for live ERP CRM sync.");
    }
  };

  const usd = Math.round(total / 278);
  const waUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    `Assalam o Alaikum Al Ghadeer Digital Services! Project Diagnostic: ${tags.join(" + ")} — Est: PKR ${total.toLocaleString()} (~USD ${usd}).`
  )}`;

  return (
    <div className="liquid-glass rounded-3xl p-6 md:p-8">
      {step < QUESTIONS.length ? (
        <div className="space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-2 pb-4 border-b border-current/10">
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider" style={{ color: accent }}>
              Question {step + 1} of {QUESTIONS.length}
            </span>
            <span className="font-mono text-xs font-bold opacity-70">
              Running Estimate: PKR {total.toLocaleString()}
            </span>
          </div>
          <h3 className="font-display text-xl md:text-2xl font-extrabold">{QUESTIONS[step].q}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {QUESTIONS[step].opts.map((opt) => (
              <button
                key={opt.t}
                onClick={() => pick(opt.pkr, opt.tag)}
                className="text-left p-4 rounded-2xl border border-current/15 bg-white/60 dark:bg-slate-900/60 hover:-translate-y-0.5 transition font-bold text-sm"
              >
                <div>{opt.t}</div>
                <div className="font-mono text-xs mt-2 opacity-70" style={{ color: accent }}>
                  {opt.pkr > 0 ? `+ PKR ${opt.pkr.toLocaleString()}` : "Included"}
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-3 pb-4 border-b border-current/10">
            <span className="font-mono text-xs font-extrabold uppercase" style={{ color: accent }}>Diagnostic Complete</span>
            <button onClick={reset} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-current/15 text-xs font-bold">
              <RotateCcw className="w-3.5 h-3.5" /> Retake Check
            </button>
          </div>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-extrabold">Recommended Stack: {tags.join(" • ")}</h3>
            <p className="mt-2 text-sm opacity-80">
              Estimated Investment:{" "}
              <strong className="font-mono text-2xl font-extrabold" style={{ color: accent }}>PKR {total.toLocaleString()}</strong>{" "}
              <span className="font-mono text-xs opacity-70">(~USD {usd.toLocaleString()})</span>
            </p>
          </div>

          <form onSubmit={submitToErp} className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Full Name" className="p-3 rounded-xl border border-current/15 bg-white/80 dark:bg-slate-950/80 text-sm" />
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Work Email" className="p-3 rounded-xl border border-current/15 bg-white/80 dark:bg-slate-950/80 text-sm" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="WhatsApp / Phone" className="p-3 rounded-xl border border-current/15 bg-white/80 dark:bg-slate-950/80 text-sm" />
            <div className="md:col-span-3 flex flex-wrap items-center gap-3 pt-2">
              <button type="submit" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-bold text-sm" style={{ background: accent }}>
                <Send className="w-4 h-4" /> Sync Inquiry to CEO ERP
              </button>
              <a href={waUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-current/20 font-bold text-sm">
                Send via WhatsApp <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            {status && (
              <p className="md:col-span-3 inline-flex items-center gap-1.5 text-sm font-bold" style={{ color: accent }}>
                <CheckCircle2 className="w-4 h-4" /> {status}
              </p>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
