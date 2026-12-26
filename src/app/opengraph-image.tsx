import { ImageResponse } from "next/og";

export const alt = "Rudrapratap Singh Rathore — Building Ideas Into Products.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0d0e0d",
          color: "#f2ede4",
          padding: "72px 84px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 560,
            height: 560,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(143,163,139,0.28) 0%, rgba(13,14,13,0) 70%)",
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(242,237,228,0.14)",
            paddingBottom: "24px",
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#a3a098",
          }}
        >
          <span>RSR — Portfolio</span>
          <span style={{ color: "#8fa38b" }}>Dehradun, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 92,
              lineHeight: 0.94,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Building ideas</span>
            <span style={{ color: "#8fa38b" }}>into products.</span>
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#d4d0c7",
              maxWidth: 820,
              lineHeight: 1.35,
            }}
          >
            Rudrapratap Singh Rathore — Product Developer, Entrepreneur &amp;
            Co-founder.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(242,237,228,0.14)",
            paddingTop: "24px",
            fontSize: 18,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#a3a098",
          }}
        >
          <span>The Vahan · Aavora Global</span>
          <span>portfolio-0-bice.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
