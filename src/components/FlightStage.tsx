"use client";
import { useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import confetti from "canvas-confetti";
import Envelope from "./Envelope";
import { EVENT } from "@/config/event";

const COLORS = ["#E9C46A", "#F7E3A1", "#FBF6EA", "#1F7A4D", "#B23A2E"];

function burst() {
  const base = { colors: COLORS, ticks: 260, scalar: 1.1, disableForReducedMotion: true };
  confetti({ ...base, particleCount: 140, spread: 90, startVelocity: 48, origin: { x: 0.5, y: 0.6 } });
  setTimeout(() => {
    confetti({ ...base, particleCount: 70, angle: 60, spread: 70, origin: { x: 0, y: 0.75 } });
    confetti({ ...base, particleCount: 70, angle: 120, spread: 70, origin: { x: 1, y: 0.75 } });
  }, 220);
  setTimeout(() => confetti({ ...base, particleCount: 60, spread: 160, startVelocity: 25, shapes: ["star"], origin: { x: 0.5, y: 0.35 } }), 520);
}

/** A chapter of the 4-year story, visible during its slice of the flight. */
function Chapter({ p, i, year, title, line }: { p: MotionValue<number>; i: number; year: string; title: string; line: string }) {
  const s = 0.05 + i * 0.12;
  const opacity = useTransform(p, [s, s + 0.03, s + 0.09, s + 0.12], [0, 1, 1, 0]);
  const y = useTransform(p, [s, s + 0.12], [30, -30]);
  const blur = useTransform(p, [s, s + 0.03, s + 0.09, s + 0.12], ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"]);
  return (
    <motion.div className="chapter" style={{ opacity, y, filter: blur }}>
      <span className="chapter-year">{year}</span>
      <h3>{title}</h3>
      <p>{line}</p>
    </motion.div>
  );
}

/**
 * Scenes 1–2, one tall scroll track with a sticky stage:
 *   0.00–0.55  the envelope flies through the night sky while the 4 chapters play
 *   0.55–0.70  wax seal breaks, flap hinges open
 *   0.70–0.82  invitation card slides out → confetti
 *   0.82–1.00  "{Name}, you are invited."
 */
export default function FlightStage({ guestName }: { guestName: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  // flight path
  const x = useTransform(p, [0, 0.13, 0.26, 0.39, 0.52], ["0vw", "-26vw", "24vw", "-16vw", "0vw"]);
  const y = useTransform(p, [0, 0.13, 0.26, 0.39, 0.52], ["0vh", "-6vh", "8vh", "-3vh", "0vh"]);
  const rotate = useTransform(p, [0, 0.13, 0.26, 0.39, 0.52], [0, -18, 15, -9, 0]);
  const rotateY = useTransform(p, [0, 0.13, 0.26, 0.39, 0.52], [0, 28, -28, 16, 0]);
  const scale = useTransform(p, [0, 0.1, 0.45, 0.55, 0.82, 1], [1, 0.62, 0.78, 1, 1, 0.94]);

  // opening
  const sealOpacity = useTransform(p, [0.56, 0.61], [1, 0]);
  const sealScale = useTransform(p, [0.56, 0.61], [1, 1.6]);
  const flapRotate = useTransform(p, [0.6, 0.7], [0, 180]);
  const flapZ = useTransform(flapRotate, (v): number => (v > 90 ? 1 : 4));
  const cardY = useTransform(p, [0.7, 0.82], ["0%", "-64%"]);
  const glow = useTransform(p, [0.55, 0.82], [0.15, 1]);

  // copy
  const introOpacity = useTransform(p, [0, 0.04], [1, 0]);
  const sealHint = useTransform(p, [0.5, 0.55, 0.6], [0, 1, 0]);
  const headOpacity = useTransform(p, [0.82, 0.9], [0, 1]);
  const headY = useTransform(p, [0.82, 0.9], [30, 0]);

  const fired = useRef(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.8 && !fired.current) {
      fired.current = true;
      burst();
    }
    if (v < 0.68) fired.current = false;
  });

  return (
    <section ref={ref} className="flight">
      <div className="stage">
        <motion.p className="stage-intro" style={{ opacity: introOpacity }}>
          Four years in the making.<br />
          <span>Scroll — follow your envelope ↓</span>
        </motion.p>

        <div className="chapters">
          {EVENT.journey.map((c, i) => (
            <Chapter key={c.year} p={p} i={i} {...c} />
          ))}
        </div>

        <motion.div className="stage-glow" style={{ opacity: glow }} />

        <motion.div className="flyer-wrap" style={{ x, y, rotate, rotateY, scale }}>
          <div className="bob">
            <Envelope guestName={guestName} flapRotate={flapRotate} flapZ={flapZ} sealOpacity={sealOpacity} sealScale={sealScale} cardY={cardY} />
          </div>
        </motion.div>

        <motion.p className="stage-hint" style={{ opacity: sealHint }}>
          Keep scrolling to break the seal
        </motion.p>

        <motion.div className="stage-head" style={{ opacity: headOpacity, y: headY }}>
          <p className="script">{guestName},</p>
          <p className="serif">you are invited.</p>
        </motion.div>
      </div>
    </section>
  );
}
