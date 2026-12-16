import { ImageResponse } from "next/og";

export const alt = "Jay Sharma, Full Stack Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#07070a",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 84, fontWeight: 700 }}>Jay Sharma</div>
        <div style={{ fontSize: 44, marginTop: 16 }}>
          Full Stack Web Developer
        </div>
        <div style={{ fontSize: 30, marginTop: 32, color: "#a1a1aa" }}>
          Next.js · React · Node.js · WordPress · eCommerce
        </div>
      </div>
    ),
    size
  );
}
