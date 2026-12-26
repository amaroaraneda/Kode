import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const alt = "Amaro Araneda · Full Stack Junior";
export default function Cover() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          background: "#20241e",
          color: "#f6f3e9",
          padding: 90,
          justifyContent: "space-between",
        }}
      >
        <div style={{ color: "#ffa887", fontSize: 32 }}>SANTIAGO / CHILE</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 105, letterSpacing: -6 }}>Amaro Araneda</div>
          <div style={{ fontSize: 54 }}>Desarrollador Full Stack Junior</div>
        </div>
        <div style={{ color: "#ffa887", fontSize: 32 }}>
          TypeScript · React · Node.js · PostgreSQL
        </div>
      </div>
    ),
    size,
  );
}
export const dynamic = "force-static"
