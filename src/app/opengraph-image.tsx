import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { event } from "@/content/site";

// Social sharing card, rendered once at build time.
export const alt = `${event.fullTitle} — ${event.dateDisplay}, ${event.venue.full}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asset = (p: string) => readFile(join(process.cwd(), "src/assets", p));

export default async function Image() {
  const [logo, photo] = await Promise.all([asset("logos/nepal-agritech-9th.png"), asset("photos/expo-power-tools-demo.jpg")]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a2b4a" }}>
        <div style={{ width: 640, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", padding: "56px 60px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="" width={380} height={111} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 26, color: "#158847", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>
              International B2B Exhibition
            </div>
            <div style={{ display: "flex", fontSize: 64, color: "#0a2b4a", fontWeight: 800, lineHeight: 1.05, marginTop: 18 }}>{event.dateDisplay}</div>
            <div style={{ display: "flex", fontSize: 32, color: "#4a5864", marginTop: 18 }}>{event.venue.full}</div>
          </div>
          <div style={{ display: "flex", height: 12, width: 160, background: "#f2b630" }} />
        </div>
        <div style={{ flex: 1, display: "flex", position: "relative" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoSrc} alt="" width={560} height={630} style={{ objectFit: "cover", width: 560, height: 630 }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
