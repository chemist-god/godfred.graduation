import type { Metadata } from "next";
import Experience from "@/components/Experience";
import { allGuestSlugs, getGuest } from "@/lib/guests";
import { EVENT } from "@/config/event";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ msg?: string }> };

export function generateStaticParams() {
  return allGuestSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuest(slug);
  const title = `${g.displayName}, you're invited 🎓`;
  const description = `A sealed invitation from ${EVENT.graduate.fullName} — ${EVENT.graduate.degree}, Class of ${EVENT.graduate.classOf}. Tap to open.`;
  return { title, description, openGraph: { title, description, type: "website" }, twitter: { card: "summary_large_image", title, description } };
}

export default async function InvitePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { msg } = await searchParams;
  return <Experience guest={getGuest(slug, msg)} />;
}
