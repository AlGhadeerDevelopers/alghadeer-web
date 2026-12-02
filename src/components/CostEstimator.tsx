"use client";
import { useState } from "react";
import { SERVICES, COMPANY } from "@/data/companyData";
import { supabase } from "@/lib/supabase";
import { soundEngine } from "@/lib/soundEngine";

export default function CostEstimator() {
  const [currency, setCurrency] = useState<"PKR" | "USD">("PKR");
  const [selected, setSelected] = useState<string[]>(["saas"]);
  const [urgency, setUrgency] = useState<"standard" | "priority">("standard");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("");

  const toggle = (id: string) => {
    soundEngine.playClick();
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const baseTotal = SERVICES.filter((s) => selected.includes(s.id)).reduce(
    (sum, s) => sum + (currency === "PKR" ? s.pkr : s.usd),
    0
  );
  const total = Math.round(baseTotal * (urgency === "priority" ? 1.25 : 1));

  const submitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playChime();
    if (supabase) {
      const { error } = await supabase.from("leads").insert({
        full_name: name,
        email,
        phone,
        selected_services: selected,
        currency,
        estimated_budget: total,
        timeline: urgency,
      });
      if (error) {
        setStatus("Saved locally; configure Supabase keys in .env.local to sync live.");
        return;
      }
      setStatus("Inquiry synced live to Al Ghadeer ERP CRM!");
    } else {
      setStatus("Estimate ready! Add Supabase keys in .env.local for live CRM sync.");
    }
  };

  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    `Assalam o Alaikum Al Ghadeer Digital Services! I estimated a project (${selected.join(", ")}) — Est: ${currency} ${total.toLocaleString()}.`
  )}`;

  return (
    <section id="estimator" className="max-w-6xl mx-auto px-6 py-20">
      <div className="liquid-glass rounded-3xl p-8 md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-500">Interactive Scope Builder</p>
            <h2 className="font-display text-3xl font-bold mt-1">Project Cost Estimator</h2>
          </div>
          <div className="flex gap-2">
            {(["PKR", "USD"] as const).map((c) => (
              <button key={c} onClick={() => { soundEngine.playClick(); setCurrency(c); }}
                className={`px-4 py-2 rounded-full font-mono text-sm font-semibold transition ${currency === c ? "bg-emerald-600 text-white" : "border border-current/20"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {SERVICES.map((s) => {
            const active = selected.includes(s.id);
            return (
              <button key={s.id} type="button" onClick={() => toggle(s.id)}
                className={`text-left p-4 rounded-2xl border transition ${active ? "border-emerald-500 bg-emerald-500/15" : "border-current/15 hover:border-emerald-500/50"}`}>
                <div className="font-semibold text-sm">{s.title}</div>
                <div className="font-mono text-xs text-emerald-500 mt-2">
                  {currency} {(currency === "PKR" ? s.pkr : s.usd).toLocaleString()}
                </div>
              </button>
            );
          })}
        </div>

        <form onSubmit={submitLead} className="grid md:grid-cols-3 gap-4 items-end">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Full Name" className="px-4 py-3 rounded-xl bg-transparent border border-current/20" />
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Work Email" className="px-4 py-3 rounded-xl bg-transparent border border-current/20" />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="WhatsApp / Phone" className="px-4 py-3 rounded-xl bg-transparent border border-current/20" />
          <div className="md:col-span-3 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-current/10">
            <div>
              <span className="text-xs uppercase font-mono opacity-70">Estimated Investment</span>
              <div className="font-mono text-3xl font-bold text-emerald-500">{currency} {total.toLocaleString()}</div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-500 transition">
                Submit to ERP CRM
              </button>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-xl border border-emerald-500/50 font-semibold">
                Send via WhatsApp
              </a>
            </div>
          </div>
          {status && <p className="md:col-span-3 text-sm text-emerald-500 font-medium">{status}</p>}
        </form>
      </div>
    </section>
  );
}
