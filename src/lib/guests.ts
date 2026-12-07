import raw from "@/data/guests.json";
import { DEFAULT_MESSAGE } from "@/config/event";

type GuestRecord = { slug: string; salutation?: string; name: string; phone?: string; message?: string };

export type Guest = {
  slug: string;
  /** "Mr. Kofi Buedu" */
  displayName: string;
  /** "Kofi" — used for the intimate lines */
  firstName: string;
  message: string;
};

const guests = raw as GuestRecord[];

export const allGuestSlugs = () => guests.map((g) => g.slug);

const titleCase = (s: string) =>
  s.split(/[-_\s]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(" ");

function build(name: string, salutation = "", message?: string, slug = ""): Guest {
  const clean = name.trim() || "Friend";
  return {
    slug,
    displayName: [salutation, clean].filter(Boolean).join(" "),
    firstName: clean.split(" ")[0],
    message: message?.trim() || DEFAULT_MESSAGE,
  };
}

/**
 * Known slug → their saved name + message.
 * Unknown slug → name is read straight from the link (/invite/ama-serwaa → "Ama Serwaa"),
 * so you can invite anyone instantly without editing the list.
 */
export function getGuest(slug: string, overrideMessage?: string): Guest {
  const decoded = decodeURIComponent(slug);
  const found = guests.find((g) => g.slug.toLowerCase() === decoded.toLowerCase());
  if (found) return build(found.name, found.salutation, overrideMessage || found.message, found.slug);
  return build(titleCase(decoded), "", overrideMessage, decoded);
}

export function guestFromQuery(name?: string, message?: string): Guest {
  return build(name ?? "Friend", "", message);
}
