import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 64,
          background: "#F5F5F6",
          color: "#111827",
          border: "1px solid rgba(45,102,166,0.45)",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 8, color: "#64748B" }}>MARCANTONIO</div>
        <div style={{ display: "flex", fontSize: 74, lineHeight: 1.05, marginTop: 20 }}>
          NATURALE. DISCRETO. TUO.
        </div>
        <div style={{ marginTop: 30, fontSize: 28, color: "#1F2937" }}>L&apos;HAIR SYSTEM DESIGN</div>
      </div>
    ),
    size,
  );
}
