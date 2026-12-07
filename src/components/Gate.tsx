"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Graduate from "./Graduate";
import Envelope from "./Envelope";

/** Scene 0 — a terminal "finds" their invite, then a graduate holds out a sealed envelope. Tap to receive. */
export default function Gate({ guestName, onOpen }: { guestName: string; onOpen: () => void }) {
  const lines = [`$ ./invite --to "${guestName}"`, "> 1 sealed invitation found ✓"];
  const full = lines.join("\n");
  const firstLen = lines[0].length;
  const [typed, setTyped] = useState(0);
  const [taken, setTaken] = useState(false);

  useEffect(() => {
    if (typed >= full.length) return;
    const t = setTimeout(() => setTyped((n) => n + 1), typed < firstLen ? 30 : 16);
    return () => clearTimeout(t);
  }, [typed, full.length, firstLen]);

  const ready = typed >= full.length;

  const take = () => {
    if (taken) return;
    setTaken(true);
    setTimeout(onOpen, 900);
  };

  return (
    <motion.section className="gate" exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
      <pre className="terminal">
        {full.slice(0, typed)}
        <span className="caret">▍</span>
      </pre>

      <motion.div
        className="gate-figure"
        initial={{ opacity: 0, y: 40 }}
        animate={taken ? { opacity: 0, y: 30, scale: 0.96 } : { opacity: ready ? 1 : 0.15, y: 0 }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <Graduate className="graduate" />
        <motion.button
          type="button"
          className="gate-envelope"
          onClick={take}
          aria-label="Open your invitation"
          animate={taken ? { x: "-110%", y: "-40%", scale: 2.4, rotate: 0, opacity: 0 } : { rotate: [-8, -4, -8], y: [0, -6, 0] }}
          transition={taken ? { duration: 0.9, ease: [0.6, 0, 0.2, 1] } : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Envelope guestName={guestName} mini />
        </motion.button>
      </motion.div>

      <motion.p className="gate-hint" animate={{ opacity: ready && !taken ? 1 : 0 }}>
        <span className="pulse-dot" /> Tap the envelope — it&rsquo;s for you
      </motion.p>
    </motion.section>
  );
}
