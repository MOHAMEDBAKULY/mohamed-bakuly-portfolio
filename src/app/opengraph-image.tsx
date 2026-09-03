import { ImageResponse } from "next/og";

export const alt = "Mohamed Bakuly — Graphic, Brand & UX/UI Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#12110f",
          color: "#f4f0e8",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase" }}>
          Nairobi, Kenya
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, letterSpacing: -3, lineHeight: 0.95 }}>Mohamed Bakuly</div>
          <div style={{ fontSize: 28, color: "#c24a1a" }}>
            Graphic · Brand · UX/UI · AI Community
          </div>
        </div>
      </div>
    ),
    size,
  );
}
