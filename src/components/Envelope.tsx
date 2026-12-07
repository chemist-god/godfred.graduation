"use client";
import { motion, type MotionValue } from "framer-motion";
import { EVENT } from "@/config/event";

type Props = {
  guestName: string;
  flapRotate?: MotionValue<number> | number;
  flapZ?: MotionValue<number> | number;
  sealOpacity?: MotionValue<number> | number;
  sealScale?: MotionValue<number> | number;
  cardY?: MotionValue<string> | string;
  mini?: boolean;
};

/** A 3-D paper envelope: back → card → front pocket → flap (+ wax seal). The flap really hinges open. */
export default function Envelope({ guestName, flapRotate = 0, flapZ = 4, sealOpacity = 1, sealScale = 1, cardY = "0%", mini }: Props) {
  const g = EVENT.graduate;
  return (
    <div className={`env ${mini ? "env--mini" : ""}`}>
      <div className="env-back" />

      {!mini && (
        <motion.div className="env-card" style={{ y: cardY }}>
          <p className="card-eyebrow">For {guestName}</p>
          <p className="card-invited">You&rsquo;re invited</p>
          <p className="card-name">{g.fullName}</p>
          <p className="card-meta">
            {g.degree} · Class of {g.classOf}
          </p>
          <div className="card-rule" />
        </motion.div>
      )}

      <div className="env-pocket">
        {!mini && (
          <div className="env-address">
            <strong>{guestName}</strong>
          </div>
        )}
      </div>

      <motion.div className="env-flap" style={{ rotateX: flapRotate, zIndex: flapZ }}>
        <div className="env-flap-face front" />
        <div className="env-flap-face back" />
      </motion.div>

      <motion.div className="env-seal" style={{ x: "-50%", y: "-50%", opacity: sealOpacity, scale: sealScale }}>
        <span>{g.monogram}</span>
      </motion.div>
    </div>
  );
}
