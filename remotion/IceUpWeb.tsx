import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame } from "./BrowserFrame";
import { body, condensed } from "./fonts";
import { COLORS, PRODUCTS } from "./theme";

export function IceUpWeb() {
  return (
    <AbsoluteFill style={{ background: COLORS.black, fontFamily: body }}>
      <Sequence from={0} durationInFrames={90} name="Intro">
        <Intro />
      </Sequence>
      <Sequence from={80} durationInFrames={160} name="Home">
        <FadeIn>
          <HomeScene />
        </FadeIn>
      </Sequence>
      <Sequence from={230} durationInFrames={190} name="Coleccion">
        <FadeIn>
          <CollectionScene />
        </FadeIn>
      </Sequence>
      <Sequence from={410} durationInFrames={220} name="Producto">
        <FadeIn>
          <ProductScene />
        </FadeIn>
      </Sequence>
      <Sequence from={620} durationInFrames={150} name="Guia">
        <FadeIn>
          <SizeGuideScene />
        </FadeIn>
      </Sequence>
      <Sequence from={770} durationInFrames={130} name="Cierre">
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
}

function FadeIn({ children }: { children: ReactNode }) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
}

function Intro() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 14 } });
  const opacity = interpolate(frame, [0, 12, 78, 90], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity,
        background: COLORS.black,
      }}
    >
      <Img
        src={staticFile("brand/lettering.png")}
        style={{
          width: 720,
          transform: `scale(${0.86 + scale * 0.14})`,
          filter: "drop-shadow(0 0 40px rgba(255,255,255,0.12))",
        }}
      />
      <p
        style={{
          marginTop: 28,
          fontFamily: condensed,
          fontWeight: 800,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: COLORS.gray200,
          fontSize: 22,
        }}
      >
        El Chico de Hielo · Streetwear
      </p>
    </AbsoluteFill>
  );
}

function HomeScene() {
  const frame = useCurrentFrame();
  const y = interpolate(frame, [0, 160], [24, -18], {
    extrapolateRight: "clamp",
  });

  return (
    <Stage>
      <BrowserFrame url="iceupbrand.com">
        <div
          style={{
            height: "100%",
            background: COLORS.black,
            transform: `translateY(${y}px)`,
          }}
        >
          <SiteHeader active="Inicio" />
          <Ticker />
          <div style={{ position: "relative", height: 780 }}>
            <Img
              src={staticFile("images/hero-poster-cinematic.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(10,10,10,0.72), transparent 45%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 64,
                bottom: 64,
                color: COLORS.white,
              }}
            >
              <p style={labelStyle}>Drop activo</p>
              <h1
                style={{
                  fontFamily: condensed,
                  fontWeight: 900,
                  fontSize: 72,
                  letterSpacing: "-0.02em",
                  textTransform: "uppercase",
                  margin: "8px 0 24px",
                }}
              >
                ICE UP!
              </h1>
              <span style={ctaStyle}>Ver colección</span>
            </div>
          </div>
        </div>
      </BrowserFrame>
    </Stage>
  );
}

function CollectionScene() {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 190], [40, -80], {
    extrapolateRight: "clamp",
  });

  return (
    <Stage>
      <BrowserFrame url="iceupbrand.com/coleccion">
        <div style={{ height: "100%", background: COLORS.black, padding: "28px 48px" }}>
          <SiteHeader active="Colección" />
          <p style={{ ...labelStyle, marginTop: 28 }}>Drop activo</p>
          <h2
            style={{
              fontFamily: condensed,
              fontWeight: 900,
              fontSize: 56,
              textTransform: "uppercase",
              color: COLORS.white,
              margin: "6px 0 28px",
            }}
          >
            Colección
          </h2>
          <div
            style={{
              display: "flex",
              gap: 22,
              transform: `translateX(${x}px)`,
            }}
          >
            {PRODUCTS.map((product) => (
              <article
                key={product.title}
                style={{
                  width: 380,
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    height: 480,
                    background: COLORS.gray800,
                    overflow: "hidden",
                  }}
                >
                  <Img
                    src={staticFile(product.image)}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <p
                  style={{
                    fontFamily: condensed,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    color: COLORS.white,
                    margin: "14px 0 4px",
                    fontSize: 18,
                  }}
                >
                  {product.title}
                </p>
                <p style={{ ...labelStyle, color: COLORS.gray200 }}>{product.price}</p>
              </article>
            ))}
          </div>
        </div>
      </BrowserFrame>
    </Stage>
  );
}

function ProductScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = spring({ frame, fps, config: { damping: 16 } });

  return (
    <Stage>
      <BrowserFrame url="iceupbrand.com/producto/logo-tee-negro">
        <div
          style={{
            height: "100%",
            background: COLORS.black,
            display: "grid",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: 48,
            padding: "36px 56px 48px",
          }}
        >
          <div>
            <SiteHeader active="Colección" />
            <div
              style={{
                marginTop: 28,
                height: 760,
                background: COLORS.gray800,
                overflow: "hidden",
                transform: `scale(${0.96 + appear * 0.04})`,
              }}
            >
              <Img
                src={staticFile("products/logo-tee-negro-fold.png")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
          <div style={{ paddingTop: 92, color: COLORS.white }}>
            <p style={labelStyle}>Gélido Origins</p>
            <h2
              style={{
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 52,
                textTransform: "uppercase",
                margin: "8px 0 12px",
              }}
            >
              Logo Tee Negro
            </h2>
            <p
              style={{
                fontFamily: condensed,
                fontWeight: 800,
                fontSize: 28,
                marginBottom: 28,
              }}
            >
              38 €
            </p>
            <p style={labelStyle}>Talla</p>
            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              {["S", "M", "L", "XL"].map((size, index) => (
                <span
                  key={size}
                  style={{
                    border: `2px solid ${index === 1 ? COLORS.white : COLORS.gray400}`,
                    background: index === 1 ? COLORS.white : "transparent",
                    color: index === 1 ? COLORS.black : COLORS.white,
                    padding: "10px 18px",
                    fontFamily: condensed,
                    fontWeight: 800,
                    fontSize: 16,
                  }}
                >
                  {size}
                </span>
              ))}
            </div>
            <p
              style={{
                ...labelStyle,
                marginTop: 18,
                textDecoration: "underline",
                textUnderlineOffset: 4,
              }}
            >
              Guía de tallas
            </p>
            <div
              style={{
                marginTop: 28,
                background: COLORS.white,
                color: COLORS.black,
                textAlign: "center",
                padding: "18px 0",
                fontFamily: condensed,
                fontWeight: 900,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Añadir al carrito
            </div>
          </div>
        </div>
      </BrowserFrame>
    </Stage>
  );
}

function SizeGuideScene() {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [8, 22, 132, 148], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Stage>
      <BrowserFrame url="iceupbrand.com/producto/logo-tee-negro">
        <AbsoluteFill style={{ background: "rgba(0,0,0,0.72)" }}>
          <div
            style={{
              width: 760,
              margin: "140px auto 0",
              background: COLORS.black,
              border: `1px solid ${COLORS.gray600}`,
              padding: 40,
              opacity,
            }}
          >
            <p
              style={{
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 32,
                textTransform: "uppercase",
                color: COLORS.white,
                margin: 0,
              }}
            >
              Guía de tallas — camisetas
            </p>
            <p style={{ ...labelStyle, marginTop: 8 }}>
              Medidas en cm · prenda tumbada · fit relaxed
            </p>
            <table
              style={{
                width: "100%",
                marginTop: 28,
                borderCollapse: "collapse",
                color: COLORS.white,
                fontFamily: condensed,
                fontWeight: 700,
                fontSize: 20,
              }}
            >
              <thead>
                <tr style={{ color: COLORS.gray200 }}>
                  {["Talla", "Pecho", "Largo", "Manga"].map((col) => (
                    <th
                      key={col}
                      style={{
                        textAlign: "left",
                        padding: "10px 8px",
                        borderBottom: `1px solid ${COLORS.gray600}`,
                        fontSize: 14,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["S", "54", "70", "21"],
                  ["M", "57", "72", "22"],
                  ["L", "60", "74", "23"],
                  ["XL", "64", "76", "24"],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td
                        key={cell}
                        style={{
                          padding: "12px 8px",
                          borderBottom: `1px solid ${COLORS.gray800}`,
                        }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AbsoluteFill>
      </BrowserFrame>
    </Stage>
  );
}

function Outro() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 14 } });
  const opacity = interpolate(frame, [0, 16], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity,
        background: COLORS.black,
      }}
    >
      <Img
        src={staticFile("brand/lettering.png")}
        style={{ width: 640, transform: `scale(${0.9 + scale * 0.1})` }}
      />
      <p
        style={{
          marginTop: 24,
          fontFamily: condensed,
          fontWeight: 800,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: COLORS.white,
          fontSize: 24,
        }}
      >
        iceupbrand.com
      </p>
    </AbsoluteFill>
  );
}

function Stage({ children }: { children: ReactNode }) {
  return (
    <AbsoluteFill
      style={{
        padding: 56,
        background:
          "radial-gradient(ellipse at center, #1a1a1a 0%, #0a0a0a 70%)",
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

function SiteHeader({ active }: { active: string }) {
  const links = ["Inicio", "Colección", "Archivo", "Atelier"];
  return (
    <div
      style={{
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: `1px solid ${COLORS.gray600}`,
        padding: "0 8px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Img src={staticFile("brand/isotipo.png")} style={{ height: 28 }} />
        <Img
          src={staticFile("brand/wordmark.png")}
          style={{ height: 18, filter: "brightness(0) invert(1)" }}
        />
      </div>
      <div style={{ display: "flex", gap: 28 }}>
        {links.map((link) => (
          <span
            key={link}
            style={{
              fontFamily: condensed,
              fontWeight: 800,
              fontSize: 14,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: link === active ? COLORS.white : COLORS.gray200,
            }}
          >
            {link}
          </span>
        ))}
      </div>
      <span style={{ ...labelStyle, color: COLORS.white }}>Carrito (0)</span>
    </div>
  );
}

function Ticker() {
  return (
    <div
      style={{
        overflow: "hidden",
        borderBottom: `1px solid ${COLORS.gray600}`,
        padding: "10px 0",
      }}
    >
      <p
        style={{
          ...labelStyle,
          margin: 0,
          whiteSpace: "nowrap",
          color: COLORS.white,
        }}
      >
        ICE UP! // EDICIÓN LIMITADA // HOOD&apos;S CHÂTEAU // MADE IN L&apos;HOSPITALET // DROP
        ACTIVO
      </p>
    </div>
  );
}

const labelStyle: CSSProperties = {
  fontFamily: condensed,
  fontWeight: 700,
  fontSize: 13,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: COLORS.gray200,
  margin: 0,
};

const ctaStyle: CSSProperties = {
  display: "inline-block",
  background: COLORS.white,
  color: COLORS.black,
  fontFamily: condensed,
  fontWeight: 900,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  padding: "14px 28px",
  fontSize: 14,
};
