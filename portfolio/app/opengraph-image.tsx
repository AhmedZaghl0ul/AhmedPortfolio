import { ImageResponse } from "next/og"

export const alt = "Ahmed Alaa Zaghloul — AI Engineer"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#020617",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(45,212,191,0.18), transparent 45%), radial-gradient(circle at 15% 85%, rgba(29,78,216,0.22), transparent 50%)",
          padding: "72px 84px",
          color: "#f1f5f9",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 22,
            color: "#5eead4",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: "#5eead4",
            }}
          />
          zaghl0ul.me
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#f8fafc",
            }}
          >
            Ahmed Alaa Zaghloul
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 500,
              color: "#cbd5e1",
            }}
          >
            AI Engineer · Computer Vision &amp; Deep Learning
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: 22,
            color: "#94a3b8",
          }}
        >
          <span>Python</span>
          <span>·</span>
          <span>TensorFlow</span>
          <span>·</span>
          <span>OpenCV</span>
          <span>·</span>
          <span>MediaPipe</span>
          <span>·</span>
          <span>FastAPI</span>
        </div>
      </div>
    ),
    { ...size },
  )
}
