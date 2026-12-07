"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EVENT } from "@/config/event";
import type { Guest } from "@/lib/guests";

const ease = [0.2, 0.8, 0.2, 1] as const;

function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/* ── The flyer ─────────────────────────────────────────────── */
export function Flyer() {
  const g = EVENT.graduate;
  const c = EVENT.ceremony;
  const details = [
    { k: "Date", v: c.dateLabel, i: "◷" },
    { k: "Time", v: c.timeLabel, i: "✦" },
    { k: "Venue", v: `${c.venue}\n${c.address}`, i: "⌖" },
    { k: "Dress code", v: c.dressCode, i: "♛" },
  ];
  return (
    <section className="flyer">
      <div className="kente-band" aria-hidden />
      <Reveal>
        <p className="eyebrow">{EVENT.theme.title} · Class of {g.classOf}</p>
      </Reveal>

      <Reveal delay={0.1} className="arch">
        {g.photo ? <img src={g.photo} alt={g.fullName} /> : <span className="arch-mono">{g.monogram}</span>}
      </Reveal>

      <Reveal delay={0.15}>
        <h1 className="grad-name">{g.fullName}</h1>
        <p className="grad-degree">{g.degree}</p>
        <p className="grad-school">{g.school}</p>
      </Reveal>

      <Reveal delay={0.2}>
        <p className="request">
          Four years of code, coffee and becoming have compiled into one moment.
          <br />I would be honoured to have you there as I graduate.
        </p>
      </Reveal>

      <div className="details">
        {details.map((d, i) => (
          <Reveal key={d.k} delay={0.08 * i} className="detail">
            <span className="detail-icon">{d.i}</span>
            <span className="detail-k">{d.k}</span>
            <span className="detail-v">{d.v}</span>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="after">{c.afterParty}</p>
      </Reveal>
    </section>
  );
}

/* ── The personal letter ───────────────────────────────────── */
export function Letter({ guest }: { guest: Guest }) {
  return (
    <section className="letter-section">
      <Reveal>
        <p className="eyebrow">A note, just for you</p>
      </Reveal>
      <Reveal delay={0.1} className="letter">
        <p className="letter-dear">Dear {guest.firstName},</p>
        <p className="letter-body">{guest.message}</p>
        <p className="letter-sign">
          With love &amp; gratitude,
          <br />
          <span>{EVENT.graduate.firstName}</span>
        </p>
        <div className="letter-stamp" aria-hidden>
          {EVENT.graduate.monogram}
        </div>
      </Reveal>
    </section>
  );
}

/* ── Countdown ─────────────────────────────────────────────── */
function useCountdown(iso: string) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (now === null) return null;
  const diff = Math.max(0, new Date(iso).getTime() - now);
  return {
    done: diff === 0,
    parts: [
      ["Days", Math.floor(diff / 864e5)],
      ["Hours", Math.floor(diff / 36e5) % 24],
      ["Minutes", Math.floor(diff / 6e4) % 60],
      ["Seconds", Math.floor(diff / 1e3) % 60],
    ] as const,
  };
}

export function Countdown() {
  const cd = useCountdown(EVENT.ceremony.startISO);
  return (
    <section className="countdown">
      <Reveal>
        <p className="eyebrow">Until I walk the stage</p>
      </Reveal>
      <Reveal delay={0.1} className="cd-grid">
        {(cd?.parts ?? (["Days", "Hours", "Minutes", "Seconds"].map((k) => [k, null]) as [string, number | null][])).map(([k, v]) => (
          <div key={k} className="cd-cell">
            <motion.span key={String(v)} className="cd-num" initial={{ rotateX: -90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ duration: 0.35 }}>
              {v === null ? "--" : String(v).padStart(2, "0")}
            </motion.span>
            <span className="cd-label">{k}</span>
          </div>
        ))}
      </Reveal>
      {cd?.done && <p className="cd-done">Today is the day. 🎓</p>}
    </section>
  );
}

/* ── Actions: RSVP, calendar, directions, support ──────────── */
const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

function calendarBits() {
  const c = EVENT.ceremony;
  const start = new Date(c.startISO);
  const end = new Date(start.getTime() + c.durationHours * 36e5);
  const title = `${EVENT.graduate.fullName}'s Graduation 🎓`;
  const where = `${c.venue}, ${c.address}`;
  return { start, end, title, where };
}

function downloadIcs() {
  const { start, end, title, where } = calendarBits();
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//becoming-gt//invite//EN", "BEGIN:VEVENT",
    `UID:${stamp(start)}-becoming-gt`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${title}`, `LOCATION:${where}`, `DESCRIPTION:${EVENT.theme.title} — ${EVENT.theme.subtitle}`,
    "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Graduation tomorrow!", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "graduation.ics" });
  a.click();
  URL.revokeObjectURL(url);
}

export function Actions({ guest }: { guest: Guest }) {
  const [copied, setCopied] = useState(false);
  const { start, end, title, where } = calendarBits();
  const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${stamp(start)}/${stamp(end)}&location=${encodeURIComponent(where)}`;
  const rsvp = `https://wa.me/${EVENT.rsvpWhatsApp}?text=${encodeURIComponent(
    `Hi ${EVENT.graduate.firstName}! 🎓 It's ${guest.displayName} — I got my invite and I'll be there to celebrate you!`,
  )}`;
  const gift = EVENT.gift;

  return (
    <section className="actions">
      <Reveal>
        <p className="eyebrow">Will you be there?</p>
        <h2 className="actions-title">Save your seat</h2>
      </Reveal>
      <Reveal delay={0.1} className="btns">
        <a className="btn btn-gold" href={rsvp} target="_blank" rel="noreferrer">✓ RSVP on WhatsApp</a>
        <a className="btn" href={gcal} target="_blank" rel="noreferrer">＋ Google Calendar</a>
        <button className="btn" type="button" onClick={downloadIcs}>＋ Apple / Outlook</button>
        <a className="btn" href={EVENT.ceremony.mapsUrl} target="_blank" rel="noreferrer">⌖ Directions</a>
      </Reveal>

      {gift.enabled && (
        <Reveal delay={0.15} className="gift">
          <p>{gift.note}</p>
          <div className="gift-card">
            <span>{gift.network}</span>
            <strong>{gift.number}</strong>
            <span>{gift.accountName}</span>
            <button
              type="button"
              className="btn btn-small"
              onClick={() => {
                navigator.clipboard?.writeText(gift.number.replace(/[^\d+]/g, ""));
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              }}
            >
              {copied ? "Copied ✓" : "Copy number"}
            </button>
          </div>
        </Reveal>
      )}
    </section>
  );
}

/* ── Closing terminal ──────────────────────────────────────── */
export function Finale({ onReplay }: { onReplay: () => void }) {
  return (
    <footer className="finale">
      <Reveal className="terminal terminal--block">
        <div className="term-bar"><i /><i /><i /></div>
        <code>
          <span className="t-dim">~/life</span> <span className="t-gold">$</span> git commit -m &quot;{EVENT.graduate.degree}&quot;
          <br />
          [main {EVENT.graduate.classOf}] 4 years, countless bugs, 1 degree
          <br />
          <span className="t-dim">~/life</span> <span className="t-gold">$</span> git push origin future
          <br />
          <span className="t-green">✓ Deployed. Thank you for being part of the build.</span>
        </code>
      </Reveal>
      <button type="button" className="btn btn-ghost" onClick={onReplay}>↺ Open the envelope again</button>
      <p className="sig">Designed &amp; built by {EVENT.graduate.fullName} · {EVENT.graduate.monogram}</p>
    </footer>
  );
}
