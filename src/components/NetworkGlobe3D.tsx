"use client";
import React, { useEffect, useRef } from "react";

export function NetworkGlobe3D({ accent }: { accent: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const points: { lat: number; lon: number }[] = [];
    for (let i = 0; i < 160; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 160);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      points.push({ lat: phi, lon: theta });
    }

    let raf = 0;
    const draw = () => {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.37;
      const t = Date.now() * 0.00055;

      // Ambient Glow
      const glow = ctx.createRadialGradient(cx, cy, R * 0.15, cx, cy, R * 1.25);
      glow.addColorStop(0, `${accent}44`);
      glow.addColorStop(0.6, `${accent}14`);
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, Math.PI * 2); ctx.fill();

      // Core Glass Sphere
      const sphere = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
      sphere.addColorStop(0, "#ffffff33");
      sphere.addColorStop(0.45, `${accent}44`);
      sphere.addColorStop(1, "#042f2e99");
      ctx.fillStyle = sphere;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

      // Orbital Gold & Accent Rings
      for (let r = 0; r < 2; r++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(r === 0 ? 0.35 : -0.45);
        ctx.scale(1, 0.36);
        ctx.strokeStyle = r === 0 ? "rgba(197, 155, 39, 0.65)" : `${accent}88`;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, R * 1.18, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      // 3D Projected Network Nodes
      const projected = points.map((p) => {
        const lon = p.lon + t;
        const x = Math.sin(p.lat) * Math.cos(lon);
        const y = Math.cos(p.lat);
        const z = Math.sin(p.lat) * Math.sin(lon);
        return { sx: cx + x * R, sy: cy + y * R, z };
      });

      ctx.strokeStyle = `${accent}35`;
      ctx.lineWidth = 0.8;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.z < -0.1) continue;
        for (let j = i + 1; j < projected.length; j += 7) {
          const b = projected[j];
          if (b.z < -0.1) continue;
          const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (d < 52) {
            ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
          }
        }
      }

      projected.forEach((p, idx) => {
        if (p.z < -0.15) return;
        const alpha = Math.max(0.15, (p.z + 1) / 2);
        ctx.fillStyle = idx % 5 === 0 ? `rgba(212, 175, 55, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath(); ctx.arc(p.sx, p.sy, p.z > 0.4 ? 2.6 : 1.7, 0, Math.PI * 2); ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [accent]);

  return <canvas ref={ref} width={440} height={380} className="w-full max-w-[420px] h-auto mx-auto" />;
}
