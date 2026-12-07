"use client";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { Guest } from "@/lib/guests";
import Starfield from "./Starfield";
import Gate from "./Gate";
import FlightStage from "./FlightStage";
import { Actions, Countdown, Finale, Flyer, Letter } from "./Sections";

export default function Experience({ guest }: { guest: Guest }) {
  const [opened, setOpened] = useState(false);

  // Always start at the top, and lock scrolling until the envelope is taken.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = opened ? "" : "hidden";
    if (!opened) window.scrollTo(0, 0);
  }, [opened]);

  return (
    <main>
      <Starfield />
      <AnimatePresence>{!opened && <Gate key="gate" guestName={guest.displayName} onOpen={() => setOpened(true)} />}</AnimatePresence>
      <FlightStage guestName={guest.displayName} />
      <Flyer />
      <Letter guest={guest} />
      <Countdown />
      <Actions guest={guest} />
      <Finale onReplay={() => setOpened(false)} />
    </main>
  );
}
