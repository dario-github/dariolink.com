import { ImageResponse } from "next/og";

export const alt = "Dongcheng (Dario) Zhang";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", backgroundColor: "#fff", color: "#1b1b1b", padding: "0 96px" }}>
      <div style={{ display: "flex", borderTop: "6px solid #1b1b1b", paddingTop: 36, fontSize: 68 }}>Dongcheng (Dario) Zhang</div>
      <div style={{ display: "flex", fontSize: 36, marginTop: 14 }}>Head of Product & Engineering, AI Platform</div>
      <div style={{ display: "flex", fontSize: 28, marginTop: 40, paddingTop: 24, borderTop: "2px solid #1b1b1b", color: "#1f3f7a" }}>dariolink.com</div>
    </div>,
    { ...size },
  );
}
