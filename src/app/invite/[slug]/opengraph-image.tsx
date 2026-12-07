import { ImageResponse } from "next/og";
import { getGuest } from "@/lib/guests";
import { EVENT } from "@/config/event";

/** The personalised preview card WhatsApp shows before they even tap the link. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "A personal graduation invitation";

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuest(slug);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          background: "radial-gradient(circle at 50% 30%, #1B2A6B 0%, #0E1638 45%, #070B1F 100%)", color: "#F7E3A1", fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 10, color: "#E9C46A", textTransform: "uppercase" }}>
          {`${EVENT.theme.title} · Class of ${EVENT.graduate.classOf}`}
        </div>
        <div style={{ display: "flex", marginTop: 40, width: 260, height: 170, background: "#F1E7CF", borderRadius: 12, position: "relative", alignItems: "center", justifyContent: "center" }}>
          <div style={{ display: "flex", width: 64, height: 64, borderRadius: 64, background: "#8E1B2C", color: "#F7E3A1", fontSize: 26, alignItems: "center", justifyContent: "center" }}>
            {EVENT.graduate.monogram}
          </div>
        </div>
        <div style={{ display: "flex", marginTop: 44, fontSize: 68, color: "#FBF6EA" }}>{`${g.displayName},`}</div>
        <div style={{ display: "flex", fontSize: 46, color: "#E9C46A", fontStyle: "italic" }}>you are invited.</div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 26, color: "#C9CFEA" }}>
          {`${EVENT.graduate.fullName} · ${EVENT.graduate.degree}`}
        </div>
      </div>
    ),
    size,
  );
}
