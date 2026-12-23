import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Tech Defenders — Software Development, Web, Mobile, AI Automation & Cybersecurity in Ahmedabad";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "72px",
          background:
            "linear-gradient(135deg, #030508 0%, #071222 55%, #041b26 100%)",
          color: "#f0f4f8",
          fontFamily: "sans-serif",
          border: "2px solid rgba(53, 230, 196, 0.25)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: 22,
              letterSpacing: 6,
              color: "#35e6c4",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: "#35e6c4",
              }}
            />
            TECH DEFENDERS
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#7e8b9b",
              letterSpacing: 3,
            }}
          >
            AHMEDABAD, INDIA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: "980px",
            }}
          >
            Software, Web, AI & Cybersecurity Engineering
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#94a3b8",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            Custom Software · Next.js Websites · Mobile Apps · ERP/CRM · AI
            Automation · Cloud DevOps · Security Audits
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "28px",
            fontSize: 22,
            color: "#35e6c4",
          }}
        >
          <span>www.techdefenderss.com</span>
          <span style={{ color: "#cbd5e1" }}>+91 7600426578</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
