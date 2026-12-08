"use client";
import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useState, type FormEvent } from "react";
import { ChevronLeft, ChevronRight, FileDown, Send, X } from "lucide-react";
import { profile } from "@/data/portfolio";
import { skills } from "@/data/skills";
import { certificates } from "@/data/certificates";
import { journey } from "@/data/journey";
import { journals } from "@/data/journals";
import { gallery, categories } from "@/data/gallery";

export type Go = (id: string) => void;
const Chips = ({ items }: { items: string[] }) => <>{items.map((t) => <span className="chip" key={t}>{t}</span>)}</>;
const List = ({ items }: { items: string[] }) => <ul className="list-disc pl-5 mu text-sm">{items.map((t) => <li key={t}>{t}</li>)}</ul>;

export function Home({ go }: { go: Go }) {
  return (
    <div className="text-center">
      <div className="label">// {profile.initials} &nbsp;&bull;&nbsp; PORTFOLIO</div>
      <h1 className="head title">PORTFOLIO</h1>
      <p className="head text-lg">A Journey of Learning, Exploring, and Building.</p>
      <p className="mu my-3">{profile.intro}</p>
      <button className="btn" onClick={() => go("about")}>START EXPLORING</button>
      <p className="mono mu mt-4 text-xs">Drive with W A S D or the arrow keys, or tap a zone in the menu.</p>
    </div>
  );
}

export function About() {
  return (
    <div>
      <div className="label">// WHO AM I?</div>
      <div className="flex items-center gap-4 mt-3">
        <div className="avatar">{profile.photo ? <Image src={profile.photo} alt={profile.name} fill sizes="84px" className="object-cover" /> : <span className="head">{profile.initials}</span>}</div>
        <div><h2 className="head text-2xl font-bold">{profile.name}</h2><p className="mu text-sm">{profile.intro}</p></div>
      </div>
      <div className="grid gap-3 mt-4 sm:grid-cols-3">
        <div className="card"><div className="label">// Interests</div><Chips items={profile.interests} /></div>
        <div className="card"><div className="label">// Education</div><p className="text-sm mt-1">{profile.school}</p><p className="mu text-sm">{profile.course}</p><p className="mu text-sm">{profile.status}</p></div>
        <div className="card"><div className="label">// Goals</div><p className="mu text-sm mt-1">{profile.goals}</p></div>
      </div>
      {profile.resume && <a className="btn mt-4" href={profile.resume} download><FileDown size={16} /> RESUME</a>}
    </div>
  );
}

export function Tech() {
  return (
    <div>
      <div className="label">// STACK &amp; TOOLS</div>
      <div className="grid gap-3 mt-3 sm:grid-cols-2">
        {skills.map((g) => (
          <div className="card" key={g.category}>
            <div className="label">// {g.category}</div>
            {g.items.map((t) => (
              <span className="chip" key={t.name} style={{ cursor: "default" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://cdn.simpleicons.org/${t.icon}/white`} alt="" width={13} height={13} loading="lazy" style={{ display: "inline", marginRight: 6, verticalAlign: "-2px" }} onError={(e) => { e.currentTarget.style.display = "none"; }} />
                {t.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Certs() {
  return (
    <div>
      <div className="label">// ACHIEVEMENTS</div>
      {certificates.length === 0 ? (
        <p className="mu mt-3">No certificates yet. Add images to <code>public/images/certificates/</code> and an entry in <code>src/data/certificates.ts</code>.</p>
      ) : (
        <div className="grid gap-3 mt-3 sm:grid-cols-2">
          {certificates.map((c) => (
            <div className="card" key={c.title}>
              {c.image && <div className="thumb" style={{ cursor: "default" }}><Image src={c.image} alt={c.title} fill sizes="360px" className="object-cover" /></div>}
              <h3 className="head font-bold mt-2">{c.title}</h3>
              <p className="mu text-sm">{c.issuer} &bull; {c.date}</p>
              {c.description && <p className="text-sm mt-1">{c.description}</p>}
              {(c.file || c.image) && <a className="btn mt-2" href={c.file ?? c.image} target="_blank" rel="noreferrer">VIEW CERTIFICATE</a>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function Journey({ go }: { go: Go }) {
  return (
    <div>
      <div className="label">// EDUCATIONAL TOUR &bull; COMPANY VISITS</div>
      <div className="grid gap-3 mt-3 sm:grid-cols-2">
        {journey.map((v) => (
          <div className="card" key={v.id}>
            <div className="thumb" style={{ cursor: "default" }}><Image src={v.cover} alt={v.company} fill sizes="360px" className="object-cover" /></div>
            <h3 className="head text-lg font-bold mt-2">{v.company}</h3>
            <p className="mono mu text-xs">{v.date}</p>
            <p className="text-sm mt-1">{v.intro}</p>
            <div className="label mt-2">// Activities</div><List items={v.activities} />
            <div className="label mt-2">// Topics</div><Chips items={v.topics} />
            <div className="label mt-2">// Observed &amp; learned</div><p className="mu text-sm">{v.learned}</p>
            <button className="btn mt-3" onClick={() => { window.dispatchEvent(new CustomEvent("open-journal", { detail: v.journalId })); go("journals"); }}>OPEN JOURNAL</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Journals() {
  const [id, setId] = useState(journals[0]?.id);
  useEffect(() => {
    const h = (e: Event) => setId((e as CustomEvent<string>).detail);
    window.addEventListener("open-journal", h);
    return () => window.removeEventListener("open-journal", h);
  }, []);
  const j = journals.find((x) => x.id === id) ?? journals[0];
  if (!j) return <p className="mu">No journals yet. Add one in <code>src/data/journals.ts</code>.</p>;
  return (
    <div>
      <div className="label">// FIELD JOURNAL</div>
      <div className="mt-2">{journals.map((x) => <button key={x.id} className={"chip" + (x.id === j.id ? " on" : "")} onClick={() => setId(x.id)}>{x.company}</button>)}</div>
      <article className="mt-3">
        <div className="thumb" style={{ cursor: "default", aspectRatio: "16/7" }}><Image src={j.coverImage} alt={j.title} fill sizes="720px" className="object-cover" /></div>
        <h3 className="head text-xl font-bold mt-3">{j.title}</h3>
        <p className="mono mu text-xs">{j.company} &bull; {j.date}</p>
        <div className="label mt-3">// Reflection</div><p className="text-sm">{j.reflection}</p>
        <div className="label mt-3">// Key observations</div><List items={j.observations} />
        <div className="label mt-3">// Lessons learned</div><List items={j.lessonsLearned} />
        {j.additionalImages.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mt-3">
            {j.additionalImages.map((src) => <div className="thumb" style={{ cursor: "default" }} key={src}><Image src={src} alt="" fill sizes="240px" className="object-cover" /></div>)}
          </div>
        )}
        <div className="mt-3"><Chips items={j.tags} /></div>
      </article>
    </div>
  );
}

export function Gallery() {
  const [f, setF] = useState("all");
  const [i, setI] = useState<number | null>(null);
  const list = f === "all" ? gallery : gallery.filter((g) => g.cats.includes(f));
  const n = list.length;
  useEffect(() => {
    if (i === null) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") setI((v) => (v === null ? v : (v + 1) % n));
      if (e.key === "ArrowLeft") setI((v) => (v === null ? v : (v - 1 + n) % n));
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [i, n]);
  const p = i === null ? null : list[i];
  return (
    <div>
      <div className="label">// TOUR MEMORIES</div>
      <div className="mt-2">{categories.map((c) => <button key={c.id} className={"chip" + (f === c.id ? " on" : "")} onClick={() => { setF(c.id); setI(null); }}>{c.label}</button>)}</div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3">
        {list.map((g, k) => (
          <button key={g.src} className="thumb" onClick={() => setI(k)} aria-label={"Open: " + g.caption}>
            <Image src={g.src} alt={g.caption} fill sizes="240px" className="object-cover" />
          </button>
        ))}
      </div>
      {p && createPortal(
        <div data-modal role="dialog" aria-modal="true" aria-label={p.caption} className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-black/90 p-4" onClick={() => setI(null)}>
          <div className="relative w-full max-w-5xl h-[75vh]" onClick={(e) => e.stopPropagation()}>
            <Image src={p.src} alt={p.caption} fill sizes="100vw" className="object-contain" />
          </div>
          <p className="text-sm" onClick={(e) => e.stopPropagation()}>{p.caption} &nbsp;<span className="mono mu">{(i ?? 0) + 1}/{n}</span></p>
          <div className="flex gap-3" onClick={(e) => e.stopPropagation()}>
            <button className="btn" aria-label="Previous photo" onClick={() => setI(((i ?? 0) - 1 + n) % n)}><ChevronLeft size={18} /></button>
            <button className="btn" aria-label="Close" onClick={() => setI(null)}><X size={18} /></button>
            <button className="btn" aria-label="Next photo" onClick={() => setI(((i ?? 0) + 1) % n)}><ChevronRight size={18} /></button>
          </div>
        </div>, document.body)}
    </div>
  );
}

export function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState("sending"); setMsg("");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) throw new Error(j.error || "Something went wrong.");
      form.reset(); setState("ok"); setMsg("Message sent. Thank you!");
    } catch (err) {
      setState("err"); setMsg(err instanceof Error ? err.message : "Could not send. Please try again.");
    }
  }
  const links = profile.socials.filter((s) => s.url);
  return (
    <div>
      <div className="label">// FINAL DESTINATION</div>
      <form onSubmit={submit} className="mt-3 grid gap-3" aria-busy={state === "sending"}>
        <label className="text-sm">Full Name<input className="field" name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
        <label className="text-sm">Email Address<input className="field" name="email" type="email" required maxLength={200} autoComplete="email" /></label>
        <label className="text-sm">Message<textarea className="field" name="message" rows={4} required minLength={10} maxLength={5000} /></label>
        <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="flex items-center gap-3 flex-wrap">
          <button className="btn" type="submit" disabled={state === "sending"}><Send size={16} />{state === "sending" ? "SENDING..." : "SEND MESSAGE"}</button>
          <span role="status" className={"text-sm " + (state === "ok" ? "text-green-400" : "text-red-400")}>{msg}</span>
        </div>
      </form>
      {links.length > 0 && <div className="mt-4">{links.map((s) => <a key={s.label} className="chip" href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}</div>}
    </div>
  );
}
