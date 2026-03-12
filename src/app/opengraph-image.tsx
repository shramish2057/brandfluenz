import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Brandfluenz — Der Creator-Marktplatz für Deutschland";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          backgroundColor: "#111111",
          padding: "80px 100px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,92,53,0.12) 0%, transparent 70%)",
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 6,
            backgroundColor: "#FF5C35",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 18,
            backgroundColor: "#FF5C35",
            marginBottom: 40,
            fontSize: 38,
            fontStyle: "italic",
            color: "white",
            fontFamily: "Georgia",
            letterSpacing: "-1px",
          }}
        >
          Bf
        </div>

        <div
          style={{
            fontSize: 76,
            fontStyle: "italic",
            color: "#F5F5F3",
            fontFamily: "Georgia",
            letterSpacing: "-2px",
            lineHeight: 1,
            marginBottom: 20,
          }}
        >
          brandfluenz
        </div>

        <div
          style={{
            fontSize: 26,
            color: "#999999",
            fontFamily: "Inter, sans-serif",
            marginBottom: 16,
          }}
        >
          Der Creator-Marktplatz für Deutschland
        </div>

        <div
          style={{
            fontSize: 22,
            color: "#FF5C35",
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            letterSpacing: "0.5px",
          }}
        >
          brandfluenz.de
        </div>
      </div>
    ),
    { ...size }
  );
}
