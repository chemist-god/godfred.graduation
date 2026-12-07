// npm run links  → prints every guest's personal link + a ready WhatsApp share link.
// Set NEXT_PUBLIC_SITE_URL to your deployed domain first, e.g.
//   NEXT_PUBLIC_SITE_URL=https://becoming-gt.vercel.app npm run links
import { readFileSync } from "node:fs";

const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const guests = JSON.parse(readFileSync(new URL("../src/data/guests.json", import.meta.url), "utf8"));

for (const g of guests) {
  const link = `${site}/invite/${g.slug}`;
  const first = g.name.split(" ")[0];
  const text = `Hi ${first} 🎓✨ I've sealed something special just for you. Tap to open your invitation:\n${link}`;
  const wa = `https://wa.me/${g.phone || ""}?text=${encodeURIComponent(text)}`;
  console.log(`\n${[g.salutation, g.name].filter(Boolean).join(" ")}\n  invite:   ${link}\n  whatsapp: ${wa}`);
}
console.log("");
