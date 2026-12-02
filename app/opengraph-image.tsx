import { ImageResponse } from "next/og"

export const alt = "Priyank Tyagi, AI-Native Full-Stack Engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 88px",
          background: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://github.com/PriyankTyagii.png"
          width={260}
          height={260}
          alt=""
          style={{ borderRadius: 9999, border: "4px solid #27272a" }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>Priyank Tyagi</div>
          <div style={{ fontSize: 36, color: "#a1a1aa" }}>AI-Native Full-Stack Engineer</div>
          <div style={{ fontSize: 28, color: "#71717a", maxWidth: 680 }}>
            Founding Engineer at PeakRoutine · iOS, Next.js, Spring Boot, FastAPI, LLMs
          </div>
        </div>
      </div>
    ),
    size,
  )
}
