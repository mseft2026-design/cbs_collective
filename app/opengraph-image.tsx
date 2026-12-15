import { ImageResponse } from "next/og";

export const alt = "CBS CUSAT — Academic Batch 2026–2028";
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
          padding: "64px 72px",
          backgroundColor: "#F7F6F2",
          color: "#12263F",
          borderTop: "12px solid #12263F",
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#8A5A12",
          }}
        >
          Centre for Budget Studies · CUSAT
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.15,
              color: "#12263F",
            }}
          >
            M.Sc. Econometrics and Financial Technology
          </div>
          <div style={{ fontSize: 30, color: "#5B6676" }}>
            Class of 2026–2028 · Our Students
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E3E1DA",
            paddingTop: 24,
            fontSize: 22,
            color: "#5B6676",
          }}
        >
          <span>Cochin University of Science and Technology, Kochi</span>
          <span style={{ color: "#12263F", fontWeight: 600 }}>CBS CUSAT</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
