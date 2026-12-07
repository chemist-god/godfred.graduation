/**
 * ─────────────────────────────────────────────────────────────
 *  EVERYTHING ABOUT THE CELEBRATION LIVES HERE.
 *  Anything in [square brackets] is a placeholder — replace it.
 * ─────────────────────────────────────────────────────────────
 */
export const EVENT = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  graduate: {
    fullName: "Godfred Tenkorang",
    firstName: "Godfred",
    monogram: "GT",
    degree: "BSc Computer Science",
    school: "[University Name]",
    classOf: "2026",
    /** Put your photo in /public (e.g. /public/gt.jpg) and set "/gt.jpg". null = monogram. */
    photo: null as string | null,
  },

  theme: {
    title: "The Becoming",
    subtitle: "A four-year journey, finally compiled.",
  },

  ceremony: {
    /** ISO date-time with timezone. Ghana is UTC+0. Drives the countdown + calendar. */
    startISO: "2027-01-23T09:00:00+00:00",
    durationHours: 4,
    dateLabel: "[Saturday, 23rd January 2027]",
    timeLabel: "[9:00 AM prompt]",
    venue: "[Ceremony Venue / Great Hall]",
    address: "[Campus, City, Ghana]",
    mapsUrl: "https://maps.google.com/?q=[Venue]",
    dressCode: "[Elegant — touch of gold, navy or kente]",
    afterParty: "[Reception & photos right after the ceremony]",
  },

  /** Digits only, with country code — e.g. 233241234567 */
  rsvpWhatsApp: "233000000000",

  gift: {
    enabled: true,
    note: "Your presence is the gift. If you'd still love to support the celebration:",
    network: "[MTN MoMo]",
    accountName: "[Godfred Tenkorang]",
    number: "[024 000 0000]",
  },

  /** The four chapters shown while the envelope flies. Draft copy — make it yours. */
  journey: [
    { year: "Year 01", title: "Hello, World.", line: "Curious, nervous, and wildly unsure. Every bug felt personal." },
    { year: "Year 02", title: "Debugging life.", line: "Late nights, data structures, and learning that every error is a lesson." },
    { year: "Year 03", title: "Building things.", line: "Projects, teams, and the first time something I built helped someone." },
    { year: "Year 04", title: "Becoming.", line: "Final project shipped. The student became a builder." },
  ],
} as const;

export const DEFAULT_MESSAGE =
  "You have been part of this story in ways you may never fully know. Four years of code, coffee, and becoming — and I want you there when the final commit is pushed. Please come celebrate with me.";
