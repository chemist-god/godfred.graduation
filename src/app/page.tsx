import Experience from "@/components/Experience";
import { guestFromQuery } from "@/lib/guests";

/** Generic invite. Also supports quick links: /?name=Ama%20Serwaa&msg=Your%20note */
export default async function Home({ searchParams }: { searchParams: Promise<{ name?: string; msg?: string }> }) {
  const { name, msg } = await searchParams;
  return <Experience guest={guestFromQuery(name, msg)} />;
}
