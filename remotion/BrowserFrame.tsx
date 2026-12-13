import React from "react";
import { COLORS } from "./theme";
import { condensed } from "./fonts";

export function BrowserFrame({
  url,
  children,
}: {
  url: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: COLORS.black,
        border: `1px solid ${COLORS.gray600}`,
        borderRadius: 18,
        overflow: "hidden",
        boxShadow: "0 40px 120px rgba(0,0,0,0.55)",
      }}
    >
      <div
        style={{
          height: 52,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "0 18px",
          background: COLORS.gray800,
          borderBottom: `1px solid ${COLORS.gray600}`,
        }}
      >
        <span style={dot("#ff5f57")} />
        <span style={dot("#febc2e")} />
        <span style={dot("#28c840")} />
        <div
          style={{
            marginLeft: 16,
            flex: 1,
            height: 28,
            borderRadius: 8,
            background: COLORS.black,
            color: COLORS.gray200,
            fontFamily: condensed,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            padding: "0 14px",
          }}
        >
          {url}
        </div>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
}

function dot(color: string): React.CSSProperties {
  return {
    width: 12,
    height: 12,
    borderRadius: 99,
    background: color,
    display: "inline-block",
  };
}
