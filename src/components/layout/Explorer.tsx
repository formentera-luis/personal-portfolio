"use client";
import { useCallback, useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import { MotionConfig, motion } from "framer-motion";
import { zones } from "@/data/zones";
import { About, Certs, Contact, Gallery, Home, Journals, Journey, Tech, type Go } from "@/components/sections/Sections";

const views: Record<string, ComponentType<{ go: Go }>> = {
  home: Home, about: About, tech: Tech, certificates: Certs, journey: Journey, journals: Journals, gallery: Gallery, contact: Contact,
};
const BOUNDS = { x: [-1800, 3200], y: [-3000, 3000] };

export default function Explorer() {
  const world = useRef<HTMLDivElement>(null);
  const s = useRef({ x: 0, y: 160, vx: 0, vy: 0, a: 0, t: null as { x: number; y: number } | null, keys: new Set<string>() });
  const [seen, setSeen] = useState<string[]>(["home"]);
  const [cur, setCur] = useState("home");
  const [spd, setSpd] = useState(0);
  const [open, setOpen] = useState(false);
  const mapCar = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  const go: Go = useCallback((id) => {
    const z = zones.find((q) => q.id === id);
    if (!z) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.innerWidth < 900) {
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      return;
    }
    const t = { x: z.x, y: z.side === "c" ? 160 : z.y };
    if (reduce) { s.current.x = t.x; s.current.y = t.y; } else s.current.t = t;
  }, []);

  useEffect(() => {
    const st = s.current;
    const mq = window.matchMedia("(min-width:900px)");
    const drive = ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"];
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (!drive.includes(k) || document.querySelector("[data-modal]") || (e.target as HTMLElement).closest("input,textarea")) return;
      st.keys.add(k); st.t = null;
      if (k.startsWith("arrow")) e.preventDefault();
    };
    const up = (e: KeyboardEvent) => { st.keys.delete(e.key.toLowerCase()); };
    window.addEventListener("keydown", down); window.addEventListener("keyup", up);

    let last = performance.now(), raf = 0, n = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const el = world.current;
      if (!el) return;
      if (!mq.matches) { el.style.transform = ""; return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const k = st.keys;
      let dx = (k.has("d") || k.has("arrowright") ? 1 : 0) - (k.has("a") || k.has("arrowleft") ? 1 : 0);
      let dy = (k.has("s") || k.has("arrowdown") ? 1 : 0) - (k.has("w") || k.has("arrowup") ? 1 : 0);
      let sp = 520;
      if (st.t) {
        const ex = st.t.x - st.x, ey = st.t.y - st.y, d = Math.hypot(ex, ey);
        if (d < 8) st.t = null; else { sp = Math.min(2600, 300 + d * 3); dx = ex / d; dy = ey / d; }
      }
      const m = Math.hypot(dx, dy) || 1, f = Math.min(1, dt * 8);
      st.vx += ((dx / m) * sp * (dx || dy ? 1 : 0) - st.vx) * f;
      st.vy += ((dy / m) * sp * (dx || dy ? 1 : 0) - st.vy) * f;
      st.x = Math.max(BOUNDS.x[0], Math.min(BOUNDS.x[1], st.x + st.vx * dt));
      st.y = Math.max(BOUNDS.y[0], Math.min(BOUNDS.y[1], st.y + st.vy * dt));
      const v = Math.hypot(st.vx, st.vy);
      if (v > 20) st.a = (Math.atan2(st.vy, st.vx) * 180) / Math.PI + 90;
      el.style.transform = `translate(${-st.x}px,${-st.y}px)`;
      const car = el.querySelector<HTMLElement>(".car");
      if (car) car.style.transform = `translate(${st.x}px,${st.y}px) rotate(${st.a}deg)`;
      if (mapCar.current) mapCar.current.style.transform = `translate(${((st.x + 1800) * 0.022).toFixed(1)}px,${((st.y + 3000) * 0.022).toFixed(1)}px)`;
      if (++n % 6 === 0) {
        setSpd(Math.round(v / 8));
        const near = zones.find((z) => Math.hypot(z.x - st.x, (z.side === "c" ? 0 : z.y) - st.y) < 450);
        if (near) { setCur(near.id); setSeen((p) => (p.includes(near.id) ? p : [...p, near.id])); }
      }
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);

  // Mobile: highlight the section in view and show a scroll progress bar
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      if (window.innerWidth >= 900) return;
      es.forEach((e) => { if (e.isIntersecting) { setCur(e.target.id); setSeen((p) => (p.includes(e.target.id) ? p : [...p, e.target.id])); } });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll(".zone").forEach((el) => io.observe(el));
    const sc = () => { if (bar.current) bar.current.style.width = (window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)) * 100 + "%"; };
    window.addEventListener("scroll", sc, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", sc); };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <main>
      <div className="progress" ref={bar} />
      <div className="hud dt tl">EXPLORED {seen.length} / {zones.length} ZONES</div>
      <div className="hud dt tr">SPEED {spd} km/h</div>
      <div className="hud dt mini" aria-hidden="true">
        {zones.map((z) => <i key={z.id} style={{ left: (z.x + 1800) * 0.022, top: (z.y + 3000) * 0.022, background: z.color }} />)}
        <b ref={mapCar} />
      </div>
      <div className="hud dt bl">DRIVE: W A S D or ARROWS &nbsp;|&nbsp; or use the menu below</div>
      <button className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "CLOSE" : "MENU"}</button>
      <nav className={"nav" + (open ? " open" : "")} aria-label="Sections">
        {zones.map((z) => (
          <button key={z.id} className={cur === z.id ? "on" : ""} style={{ "--c": z.color } as CSSProperties} onClick={() => { go(z.id); setOpen(false); }}>
            {z.label}
          </button>
        ))}
      </nav>
      <div className="world" ref={world}>
        <div className="road rv" /><div className="road rh" />
        {zones.map((z) => {
          const V = views[z.id];
          const px = z.side === "v" ? z.x + 110 : z.side === "h" ? z.x - 380 : -380;
          const py = z.side === "v" ? z.y - 270 : z.side === "h" ? z.y + 110 : -430;
          const my = z.y + (z.side === "c" ? 60 : 0);
          const style = { "--c": z.color, "--px": px + "px", "--py": py + "px", "--mx": z.x - px + "px", "--my": my - py + "px" } as CSSProperties;
          return (
            <section key={z.id} id={z.id} className={"zone" + (cur === z.id ? " on" : "")} style={style} aria-label={z.label}>
              <div className="marker mono">{z.label}</div>
              <motion.div className="panel" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.05 }} transition={{ duration: 0.5 }}><V go={go} /></motion.div>
            </section>
          );
        })}
        <div className="car" aria-hidden="true" />
      </div>
    </main>
    </MotionConfig>
  );
}
