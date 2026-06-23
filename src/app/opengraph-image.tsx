import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Trendora Clout — Where Brands Meet the New Creator Economy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Og() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "radial-gradient(120% 90% at 50% 0%, #0d2b2a 0%, #0A0F14 60%)",
          color: "#E6EBEF",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 18,
              height: 18,
              background: "#36E3D9",
              transform: "rotate(45deg)",
              boxShadow: "0 0 30px #36E3D9",
            }}
          />
          <div
            style={{
              fontSize: 26,
              letterSpacing: 8,
              color: "#36E3D9",
              fontFamily: "sans-serif",
            }}
          >
            TRENDORA CLOUT
          </div>
        </div>
        <div style={{ fontSize: 78, lineHeight: 1.05, marginTop: 36, color: "#fff" }}>
          Where Brands Meet
        </div>
        <div style={{ fontSize: 78, lineHeight: 1.05, color: "#36E3D9" }}>
          The New Creator Economy
        </div>
        <div
          style={{
            fontSize: 28,
            marginTop: 36,
            color: "#8a97a3",
            fontFamily: "sans-serif",
          }}
        >
          See beyond · Plan smarter · Create impact
        </div>
      </div>
    ),
    { ...size },
  );
}
