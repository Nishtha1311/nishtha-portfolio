import { ImageResponse } from "next/og";

export const alt = "Nishtha Vatsa, Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "linear-gradient(135deg, #020617 0%, #0f172a 60%, #083344 100%)",
          color: "#f1f5f9",
        }}
      >
        <div style={{ fontSize: 32, color: "#22d3ee" }}>Portfolio</div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 16 }}>Nishtha Vatsa</div>
        <div style={{ fontSize: 44, color: "#94a3b8", marginTop: 12 }}>Full Stack Developer</div>
        <div style={{ fontSize: 28, color: "#94a3b8", marginTop: 40 }}>
          React · Next.js · Node.js · TypeScript · PostgreSQL
        </div>
      </div>
    ),
    size
  );
}
