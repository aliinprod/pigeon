// Pigeon app demo (v2): the real desktop app, 56 s, silent, captions are the headlines.
// Every UI image is a crop of a real app screenshot (app/screenshots, Windows build), see README.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import {
  grotesk,
  inter,
  mono,
  INK,
  PAPER,
  SIGNAL,
  MIST,
  FrameCtx,
  useF,
  SizeContext,
  enter,
  speedBlur,
  useExit,
  DarkBg,
  LightBg,
  Logo,
  Words,
  Chip,
  FileIcon,
  LockIcon,
  Cursor,
  Word,
} from "./Promo";

// Scene timeline, in frames at 30 fps.
const T = {
  hook: [0, 135],
  pitch: [135, 270],
  install: [270, 450],
  pair: [450, 660],
  browse: [660, 840],
  get: [840, 1020],
  verified: [1020, 1200],
  proof: [1200, 1395],
  trust: [1395, 1500],
  end: [1500, 1680],
} as const;
export const DEMO_FRAMES = T.end[1];

const useL = () => {
  const cfg = useVideoConfig();
  const ctx = React.useContext(SizeContext);
  const width = ctx?.width ?? cfg.width;
  const height = ctx?.height ?? cfg.height;
  const portrait = height > width;
  const u = portrait ? width / 1080 : width / 1920;
  return { width, height, portrait, u };
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------- real app screenshots (crops made from app/screenshots, footers with paths removed) ---------- */

type Src = { src: string; w: number; h: number };
const APP = {
  welcome: { src: "app/welcome.png", w: 1100, h: 740 },
  code: { src: "app/code.png", w: 1100, h: 740 },
  paired: { src: "app/paired.png", w: 530, h: 170 },
  browseRoot: { src: "app/browse-root.png", w: 1100, h: 700 },
  browse: { src: "app/browse.png", w: 1100, h: 700 },
  transfers: { src: "app/transfers.png", w: 1100, h: 700 },
  browseDark: { src: "app/browse-dark.png", w: 1100, h: 700 },
} satisfies Record<string, Src>;

type View = { x: number; y: number; w: number; h: number };
// Shows a real screenshot (or one region of it, `view`, in source pixels) at width w.
// Overlays are drawn in source pixels: children get the scale s.
const Shot: React.FC<{ img: Src; w: number; view?: View; dark?: boolean; children?: (s: number) => React.ReactNode; style?: React.CSSProperties; radius?: number }> = ({
  img,
  w,
  view,
  dark,
  children,
  style,
  radius = 14,
}) => {
  const v = view ?? { x: 0, y: 0, w: img.w, h: img.h };
  const s = w / v.w;
  return (
    <div
      style={{
        width: w,
        height: v.h * s,
        position: "relative",
        overflow: "hidden",
        borderRadius: radius,
        background: PAPER,
        boxShadow: dark
          ? "0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.10)"
          : "0 40px 100px rgba(11,11,11,0.18), 0 0 0 1px rgba(11,11,11,0.08)",
        ...style,
      }}
    >
      <div style={{ position: "absolute", left: -v.x * s, top: -v.y * s, width: img.w * s, height: img.h * s }}>
        <Img src={staticFile(img.src)} style={{ position: "absolute", left: 0, top: 0, width: img.w * s, height: img.h * s }} />
        {children ? children(s) : null}
      </div>
    </div>
  );
};

// Portrait (9:16) cards zoom into the part of the window that matters, so the UI stays readable on a phone.
const PV = {
  welcome: { x: 330, y: 215, w: 670, h: 320 },
  code: { x: 405, y: 230, w: 520, h: 280 },
  browse: { x: 245, y: 8, w: 845, h: 250 },
  transfers: { x: 245, y: 90, w: 580, h: 320 },
  browseLeft: { x: 245, y: 8, w: 640, h: 250 },
} satisfies Record<string, View>;

// Ring around a region, in source-image pixels.
const Ring: React.FC<{ s: number; x: number; y: number; w: number; h: number; p: number; r?: number }> = ({ s, x, y, w, h, p, r = 8 }) => (
  <div
    style={{
      position: "absolute",
      left: (x - 5) * s,
      top: (y - 5) * s,
      width: (w + 10) * s,
      height: (h + 10) * s,
      borderRadius: r * s,
      border: `${Math.max(3, 3.2 * s)}px solid ${SIGNAL}`,
      opacity: p,
      transform: `scale(${1.15 - 0.15 * p})`,
    }}
  />
);

const RealTag: React.FC<{ dark?: boolean; text?: string }> = ({ dark, text = "Real app · Windows beta build" }) => {
  const { u, portrait } = useL();
  return (
    <div
      style={{
        position: "absolute",
        left: portrait ? 60 * u : 110 * u,
        bottom: portrait ? 90 * u : 46 * u,
        fontFamily: mono,
        fontSize: (portrait ? 26 : 22) * u,
        color: dark ? "#7a7f88" : MIST,
        letterSpacing: 0.5,
        display: "flex",
        alignItems: "center",
        gap: 12 * u,
      }}
    >
      <span style={{ width: 10 * u, height: 10 * u, borderRadius: 10 * u, background: SIGNAL }} />
      {text}
    </div>
  );
};

const StepLabel: React.FC<{ n: string; text: string; dark?: boolean }> = ({ n, text, dark }) => {
  const { u, portrait } = useL();
  const f = useF();
  const { fps } = useVideoConfig();
  const p = enter(f, fps, 0);
  const fs = (portrait ? 30 : 26) * u;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 * u, fontFamily: mono, fontSize: fs, color: MIST, marginBottom: 22 * u, opacity: p }}>
      <span
        style={{
          width: fs * 1.6,
          height: fs * 1.6,
          borderRadius: 99,
          border: `2px solid ${dark ? "#3a3a40" : "#dcdce0"}`,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          color: dark ? PAPER : INK,
          fontSize: fs * 0.85,
        }}
      >
        {n}
      </span>
      {text}
    </div>
  );
};

const subStyle = (u: number, portrait: boolean, dark?: boolean): React.CSSProperties => ({
  fontFamily: inter,
  fontSize: (portrait ? 38 : 32) * u,
  lineHeight: 1.35,
  color: dark ? "#b4b7be" : "#55595f",
});

// Headline (the caption) + one real UI card.
const Step: React.FC<{
  duration: number;
  dark?: boolean;
  label: [string, string];
  words: Word[];
  sub?: React.ReactNode;
  card: (cardW: number) => React.ReactNode;
  cardW?: number; // landscape card width at u = 1
  textW?: number;
  tag?: string;
}> = ({ duration, dark, label, words, sub, card, cardW = 1100, textW = 560, tag }) => {
  const f = useF();
  const { fps } = useVideoConfig();
  const { u, portrait } = useL();
  const exit = useExit(duration);
  const delay = 8;
  const p = enter(f, fps, delay, 20);
  const blur = speedBlur(f, fps, delay, 70);
  const Bg = dark ? DarkBg : LightBg;
  const drift = interpolate(f, [0, duration], [1, 1.035]);
  const w = portrait ? 960 * u : cardW * u;
  return (
    <Bg>
      <AbsoluteFill
        style={{
          ...exit,
          display: "flex",
          flexDirection: portrait ? "column" : "row",
          alignItems: portrait ? "flex-start" : "center",
          justifyContent: portrait ? "center" : "space-between",
          padding: portrait ? `${120 * u}px ${60 * u}px ${300 * u}px` : `0 ${90 * u}px 0 ${110 * u}px`,
          gap: portrait ? 64 * u : 50 * u,
        }}
      >
        <div style={{ width: portrait ? "100%" : textW * u, flexShrink: 0 }}>
          <StepLabel n={label[0]} text={label[1]} dark={dark} />
          <Words size={(portrait ? 96 : 84) * u} color={dark ? PAPER : INK} delay={2} stagger={4} words={words} />
          {sub ? <div style={{ marginTop: 28 * u, opacity: enter(f, fps, 22), transform: `translateY(${(1 - enter(f, fps, 22)) * 20 * u}px)` }}>{sub}</div> : null}
        </div>
        <div
          style={{
            flex: portrait ? undefined : 1,
            width: portrait ? "100%" : undefined,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: p,
            transform: `translateX(${portrait ? 0 : (1 - p) * 240 * u}px) translateY(${portrait ? (1 - p) * 220 * u : 0}px) scale(${(0.92 + 0.08 * p) * drift})`,
            filter: `blur(${blur}px)`,
          }}
        >
          {card(w)}
        </div>
      </AbsoluteFill>
      <RealTag dark={dark} text={tag} />
    </Bg>
  );
};

/* ---------- small vector icons (not app UI) ---------- */

const Monitor: React.FC<{ s: number; color: string }> = ({ s, color }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="3.5" width="19" height="13" rx="1.8" />
    <path d="M8.5 20.5h7M12 16.5v4" />
  </svg>
);

/* ---------- scenes ---------- */

const HookScene: React.FC<{ duration: number }> = ({ duration }) => {
  const f = useF();
  const { fps } = useVideoConfig();
  const { u, portrait } = useL();
  const exit = useExit(duration);
  const size = (portrait ? 112 : 124) * u;
  const devP = enter(f, fps, 40);
  const fileP = enter(f, fps, 52);
  const qP = enter(f, fps, 70);
  const dash = interpolate(f, [56, 80], [0, 1], clamp);
  const dev = (label: string, sub: string, withFile: boolean) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 * u, position: "relative" }}>
      <div style={{ position: "relative" }}>
        <Monitor s={150 * u} color="#d5d7dc" />
        {withFile ? (
          <div
            style={{
              position: "absolute",
              left: 50 * u,
              top: 26 * u,
              opacity: fileP,
              transform: `translateY(${(1 - fileP) * -40 * u}px)`,
            }}
          >
            <FileIcon s={50 * u} color={SIGNAL} />
          </div>
        ) : null}
      </div>
      <div style={{ fontFamily: grotesk, fontWeight: 700, fontSize: 36 * u, color: PAPER }}>{label}</div>
      <div style={{ fontFamily: inter, fontSize: 26 * u, color: MIST }}>{sub}</div>
    </div>
  );
  return (
    <DarkBg>
      <AbsoluteFill
        style={{
          ...exit,
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          padding: portrait ? `0 ${70 * u}px` : `0 ${160 * u}px`,
          gap: (portrait ? 110 : 80) * u,
        }}
      >
        <Words
          size={size}
          align="center"
          delay={4}
          stagger={5}
          words={["Left", "the", { text: "file", chip: <Chip size={size} dark><FileIcon s={size * 0.52} color={PAPER} /></Chip> }, "on", "the", "other", { text: "computer?", hi: true }]}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 40 * u, opacity: devP, transform: `translateY(${(1 - devP) * 50 * u}px)` }}>
          {dev("Work", "where the file is", true)}
          <div style={{ width: (portrait ? 220 : 320) * u, position: "relative", height: 40 * u, marginBottom: 90 * u }}>
            <div
              style={{
                position: "absolute",
                top: 19 * u,
                left: 0,
                width: `${dash * 100}%`,
                borderTop: `3px dashed #4a4a52`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: -26 * u,
                transform: `translateX(-50%) scale(${qP})`,
                fontFamily: grotesk,
                fontWeight: 700,
                fontSize: 64 * u,
                color: SIGNAL,
              }}
            >
              ?
            </div>
          </div>
          {dev("Home", "where you are", false)}
        </div>
      </AbsoluteFill>
    </DarkBg>
  );
};

const PitchScene: React.FC<{ duration: number }> = ({ duration }) => {
  const f = useF();
  const { fps } = useVideoConfig();
  const { u, portrait } = useL();
  const exit = useExit(duration);
  const lp = enter(f, fps, 0, 14);
  const size = (portrait ? 100 : 104) * u;
  return (
    <DarkBg>
      <AbsoluteFill style={{ ...exit, alignItems: "center", justifyContent: "center", flexDirection: "column", padding: `0 ${(portrait ? 70 : 200) * u}px`, gap: 44 * u }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24 * u,
            opacity: lp,
            transform: `translateX(${(1 - lp) * -220 * u}px) rotate(${(1 - lp) * -10}deg)`,
            filter: `blur(${speedBlur(f, fps, 0, 140)}px)`,
          }}
        >
          <Logo w={120 * u} dark />
          <span style={{ fontFamily: grotesk, fontWeight: 700, fontSize: 80 * u, color: PAPER, letterSpacing: -2 * u }}>Pigeon</span>
        </div>
        <Words size={size} align="center" delay={14} stagger={4} words={["Get", "any", "file", "from", "your", "other", "computer."]} />
        <Words size={size * 0.8} align="center" delay={56} stagger={6} color="#c9cbd1" words={["No", "cloud.", "No", { text: "VPN.", hi: true }]} />
      </AbsoluteFill>
    </DarkBg>
  );
};

const InstallScene: React.FC<{ duration: number }> = ({ duration }) => {
  const { u, portrait } = useL();
  const f = useF();
  const { fps } = useVideoConfig();
  const pill = (label: string, i: number) => {
    const p = enter(f, fps, 30 + i * 6);
    return (
      <div
        key={label}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12 * u,
          padding: `${12 * u}px ${22 * u}px`,
          borderRadius: 999,
          border: "1.5px solid #dcdce0",
          background: PAPER,
          fontFamily: inter,
          fontWeight: 600,
          fontSize: (portrait ? 32 : 28) * u,
          color: INK,
          opacity: p,
          transform: `translateY(${(1 - p) * 20 * u}px)`,
        }}
      >
        <Monitor s={(portrait ? 34 : 30) * u} color={INK} />
        {label}
      </div>
    );
  };
  return (
    <Step
      duration={duration}
      label={["1", "Set up"]}
      words={["Install", "Pigeon", "on", "both", { text: "computers.", hi: true }]}
      sub={
        <div>
          <div style={{ display: "flex", gap: 14 * u, flexWrap: "wrap" }}>
            {pill("Work computer", 0)}
            {pill("Home computer", 1)}
          </div>
          <div style={{ ...subStyle(u, portrait), marginTop: 24 * u }}>macOS, Windows or Linux. One app: share, get, or both.</div>
        </div>
      }
      card={(w) => <Shot img={APP.welcome} w={w} view={portrait ? PV.welcome : undefined} radius={16 * u} />}
    />
  );
};

const PairScene: React.FC<{ duration: number }> = ({ duration }) => {
  const f = useF();
  const { fps } = useVideoConfig();
  const { u, portrait } = useL();
  const ring = interpolate(f, [40, 52], [0, 1], clamp);
  const done = enter(f, fps, 118, 16);
  return (
    <Step
      duration={duration}
      dark
      label={["2", "Pair once"]}
      words={["Pair", "with", { text: "4 words.", hi: true }]}
      sub={<div style={subStyle(u, portrait, true)}>The work computer shows a 4-word code. Type it at home. Single use.</div>}
      card={(w) => (
        <div style={{ position: "relative" }}>
          <Shot img={APP.code} w={w} view={portrait ? PV.code : undefined} radius={16 * u} dark>
            {(s) => (
              <>
                {/* the four word boxes: source x 425..905, y 378..416 */}
                <Ring s={s} x={425} y={378} w={480} h={38} p={ring * (1 - done)} r={8} />
                <div style={{ position: "absolute", inset: 0, background: "rgba(11,11,11,0.45)", opacity: done }} />
              </>
            )}
          </Shot>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              opacity: done,
              transform: `translate(-50%, -50%) translateY(${(1 - done) * 60 * u}px) scale(${0.9 + 0.1 * done})`,
              filter: `blur(${speedBlur(f, fps, 118, 70)}px)`,
            }}
          >
            <Shot img={APP.paired} w={w * (portrait ? 0.92 : 0.78)} radius={14 * u} dark style={{ padding: 0 }} />
          </div>
        </div>
      )}
    />
  );
};

const BrowseScene: React.FC<{ duration: number }> = ({ duration }) => {
  const f = useF();
  const { u, portrait } = useL();
  // cursor goes to the "ForHome" row (source ~ 315,144), clicks, then the folder opens.
  const clickAt = 66;
  const move = interpolate(f, [26, clickAt - 4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cx = interpolate(move, [0, 1], [portrait ? 640 : 700, 318]);
  const cy = interpolate(move, [0, 1], [portrait ? 235 : 460, 146]);
  const press = interpolate(f, [clickAt - 3, clickAt, clickAt + 4], [0, 1, 0], clamp);
  const ripple = interpolate(f, [clickAt, clickAt + 14], [0, 1], clamp);
  const swap = interpolate(f, [clickAt + 6, clickAt + 14], [0, 1], clamp);
  return (
    <Step
      duration={duration}
      label={["3", "At home"]}
      words={["Browse", "the", "other", { text: "computer.", hi: true }]}
      sub={<div style={subStyle(u, portrait)}>Only the folders it shares. Read-only. Files stay there.</div>}
      card={(w) => (
        <Shot img={APP.browseRoot} w={w} view={portrait ? PV.browseLeft : undefined} radius={16 * u}>
          {(s) => (
            <>
              <Img src={staticFile(APP.browse.src)} style={{ position: "absolute", left: 0, top: 0, width: APP.browse.w * s, height: APP.browse.h * s, opacity: swap }} />
              <div
                style={{
                  position: "absolute",
                  left: (cx - 40) * s,
                  top: (cy - 40) * s,
                  width: 80 * s,
                  height: 80 * s,
                  borderRadius: 99,
                  border: `${3 * s}px solid ${SIGNAL}`,
                  opacity: ripple > 0 && ripple < 1 ? 1 - ripple : 0,
                  transform: `scale(${0.3 + ripple})`,
                }}
              />
              <div style={{ position: "absolute", left: cx * s, top: cy * s, opacity: 1 - swap * 0.0 }}>
                <Cursor size={36 * s} press={press} />
              </div>
            </>
          )}
        </Shot>
      )}
    />
  );
};

const GetScene: React.FC<{ duration: number }> = ({ duration }) => {
  const f = useF();
  const { fps } = useVideoConfig();
  const { u, portrait } = useL();
  // Get button on the report-q4.pdf row: source x 1005..1066, y 217..241.
  const gx = 1036;
  const gy = 229;
  const clickAt = 74;
  const move = interpolate(f, [24, clickAt - 4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cx = interpolate(move, [0, 1], [318, gx - 4]);
  const cy = interpolate(move, [0, 1], [146, gy - 2]);
  const press = interpolate(f, [clickAt - 3, clickAt, clickAt + 4], [0, 1, 0], clamp);
  const ripple = interpolate(f, [clickAt, clickAt + 16], [0, 1], clamp);
  const zoom = 1 + (portrait ? 0 : 0.4) * enter(f, fps, 34, 24);
  const ring = interpolate(f, [clickAt + 2, clickAt + 12], [0, 1], clamp);
  return (
    <Step
      duration={duration}
      label={["4", "Pick a file"]}
      words={["Click", { text: "Get.", hi: true }]}
      sub={<div style={subStyle(u, portrait)}>A copy lands on this computer. The original stays where it was.</div>}
      textW={500}
      cardW={1180}
      card={(w) => (
        <div style={{ borderRadius: 16 * u, overflow: "hidden", boxShadow: "0 40px 100px rgba(11,11,11,0.18), 0 0 0 1px rgba(11,11,11,0.08)" }}>
          <div style={{ transform: `scale(${zoom})`, transformOrigin: portrait ? `${((gx - PV.browse.x) / PV.browse.w) * 100}% ${((gy - PV.browse.y) / PV.browse.h) * 100}%` : `${(gx / APP.browse.w) * 100}% ${(gy / APP.browse.h) * 100}%` }}>
            <Shot img={APP.browse} w={w} view={portrait ? PV.browse : undefined} radius={0} style={{ boxShadow: "none" }}>
              {(s) => (
                <>
                  <Ring s={s} x={1005} y={217} w={61} h={24} p={ring} r={7} />
                  <div
                    style={{
                      position: "absolute",
                      left: (gx - 40) * s,
                      top: (gy - 40) * s,
                      width: 80 * s,
                      height: 80 * s,
                      borderRadius: 99,
                      border: `${3 * s}px solid ${SIGNAL}`,
                      opacity: ripple > 0 && ripple < 1 ? 1 - ripple : 0,
                      transform: `scale(${0.3 + ripple})`,
                    }}
                  />
                  <div style={{ position: "absolute", left: cx * s, top: cy * s }}>
                    <Cursor size={30 * s} press={press} />
                  </div>
                </>
              )}
            </Shot>
          </div>
        </div>
      )}
    />
  );
};

const VerifiedScene: React.FC<{ duration: number }> = ({ duration }) => {
  const f = useF();
  const { fps } = useVideoConfig();
  const { u, portrait } = useL();
  const ring = interpolate(f, [34, 46], [0, 1], clamp);
  const badge = enter(f, fps, 40);
  return (
    <Step
      duration={duration}
      label={["5", "On the home computer"]}
      words={["It", "arrives.", { text: "Checked.", hi: true }]}
      sub={
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14 * u,
              fontFamily: mono,
              fontWeight: 600,
              fontSize: (portrait ? 40 : 30) * u,
              color: INK,
              padding: `${14 * u}px ${24 * u}px`,
              borderRadius: 14 * u,
              border: `2px solid ${SIGNAL}`,
              background: "#FFF6F2",
              whiteSpace: "nowrap",
              opacity: badge,
              transform: `scale(${0.92 + 0.08 * badge})`,
            }}
          >
            ✓ SHA‑256 verified · Direct
          </div>
          <div style={{ ...subStyle(u, portrait), marginTop: 24 * u }}>Every file is hash-checked. Nothing is overwritten.</div>
        </div>
      }
      card={(w) => (
        <Shot img={APP.transfers} w={w} view={portrait ? PV.transfers : undefined} radius={16 * u}>
          {(s) => (
            // "SHA-256 verified" + "Direct" on the report-q4.pdf row: source x 299..465, y 381..401
            <Ring s={s} x={298} y={380} w={168} h={22} p={ring} r={6} />
          )}
        </Shot>
      )}
    />
  );
};

const ProofScene: React.FC<{ duration: number }> = ({ duration }) => {
  const f = useF();
  const { fps } = useVideoConfig();
  const { u, portrait } = useL();
  const exit = useExit(duration);
  // DEVLOG Day 4 (origin/day-4-office-test, 050c671): 50 MiB in 2.44 s, 21.5 MB/s, direct, SHA-256 match.
  const secs = interpolate(f, [16, 60], [0, 2.44], { ...clamp, easing: Easing.out(Easing.cubic) });
  const done = f >= 60;
  const a = enter(f, fps, 2);
  const big = (portrait ? 150 : 190) * u;
  const chips = ["21.5 MB/s", "Direct", "✓ SHA‑256 match"];
  const both = enter(f, fps, 96);
  return (
    <DarkBg>
      <AbsoluteFill style={{ ...exit, alignItems: "center", justifyContent: "center", flexDirection: "column", padding: 60 * u }}>
        <div style={{ fontFamily: mono, fontSize: (portrait ? 30 : 28) * u, color: MIST, letterSpacing: 2, opacity: a, marginBottom: 30 * u, textAlign: "center", lineHeight: 1.5 }}>
          REAL TEST · OFFICE MAC → HOME PC{portrait ? <br /> : " · "}TWO NETWORKS
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: portrait ? "column" : "row",
            alignItems: portrait ? "center" : "baseline",
            gap: (portrait ? 0 : 34) * u,
            opacity: a,
            transform: `translateY(${(1 - a) * 40 * u}px)`,
          }}
        >
          <span style={{ fontFamily: mono, fontWeight: 600, fontSize: big, color: PAPER, letterSpacing: -4 * u }}>50 MiB</span>
          <span style={{ fontFamily: grotesk, fontWeight: 500, fontSize: big * 0.42, color: MIST }}>in</span>
          <span style={{ fontFamily: mono, fontWeight: 600, fontSize: big, color: done ? SIGNAL : PAPER, letterSpacing: -4 * u, minWidth: big * 2.75, textAlign: portrait ? "center" : "left" }}>
            {secs.toFixed(2)} s
          </span>
        </div>
        <div style={{ display: "flex", gap: 16 * u, marginTop: 44 * u, flexWrap: "wrap", justifyContent: "center" }}>
          {chips.map((c, i) => {
            const p = enter(f, fps, 62 + i * 6);
            return (
              <div
                key={c}
                style={{
                  fontFamily: mono,
                  fontSize: (portrait ? 36 : 36) * u,
                  color: PAPER,
                  padding: `${12 * u}px ${26 * u}px`,
                  borderRadius: 999,
                  border: "1.5px solid #3a3a40",
                  background: "#18181b",
                  opacity: p,
                  transform: `translateY(${(1 - p) * 30 * u}px)`,
                }}
              >
                {c}
              </div>
            );
          })}
        </div>
        <div
          style={{
            marginTop: 46 * u,
            display: "flex",
            alignItems: "center",
            gap: 16 * u,
            fontFamily: grotesk,
            fontWeight: 700,
            fontSize: (portrait ? 52 : 50) * u,
            color: PAPER,
            opacity: both,
            transform: `translateY(${(1 - both) * 30 * u}px)`,
          }}
        >
          <span style={{ color: SIGNAL, fontFamily: mono }}>⇄</span> Both directions tested.
        </div>
        <div style={{ fontFamily: inter, fontSize: (portrait ? 26 : 24) * u, color: "#6b7079", marginTop: 34 * u, opacity: enter(f, fps, 104), textAlign: "center", lineHeight: 1.5, maxWidth: 1300 * u }}>
          Measured 23 Nov 2026 with Pigeon's command-line build; pairing tested both ways 24 Nov.{portrait ? <br /> : " "}Your speed depends on your networks.
        </div>
      </AbsoluteFill>
    </DarkBg>
  );
};

const TrustScene: React.FC<{ duration: number }> = ({ duration }) => {
  const f = useF();
  const { fps } = useVideoConfig();
  const { u, portrait } = useL();
  const exit = useExit(duration);
  const lines = ["No cloud copy.", "No VPN.", "No open ports."];
  const size = (portrait ? 110 : 120) * u;
  const e2e = enter(f, fps, 42);
  return (
    <LightBg>
      <AbsoluteFill style={{ ...exit, alignItems: portrait ? "center" : "flex-start", justifyContent: "center", flexDirection: "column", padding: `0 ${(portrait ? 70 : 150) * u}px` }}>
        {lines.map((l, i) => {
          const d = i * 10;
          const p = enter(f, fps, d);
          return (
            <div
              key={l}
              style={{
                fontFamily: grotesk,
                fontWeight: 700,
                fontSize: size,
                letterSpacing: -size * 0.025,
                lineHeight: 1.12,
                color: INK,
                opacity: p,
                transform: `translateX(${(1 - p) * -80 * u}px)`,
                filter: `blur(${speedBlur(f, fps, d, 90)}px)`,
              }}
            >
              {l}
            </div>
          );
        })}
        <div style={{ marginTop: 40 * u, display: "flex", alignItems: "center", gap: 18 * u, opacity: e2e, transform: `translateY(${(1 - e2e) * 30 * u}px)` }}>
          <Chip size={70 * u}>
            <LockIcon s={38 * u} color={SIGNAL} />
          </Chip>
          <span style={{ fontFamily: inter, fontWeight: 600, fontSize: (portrait ? 46 : 50) * u, color: INK }}>End‑to‑end encrypted.</span>
        </div>
      </AbsoluteFill>
    </LightBg>
  );
};

const EndScene: React.FC = () => {
  const f = useF();
  const { fps } = useVideoConfig();
  const { u, portrait, width, height } = useL();
  const bg = enter(f, fps, 0, 26);
  const a = enter(f, fps, 4);
  const b = enter(f, fps, 14);
  const c = enter(f, fps, 24);
  const d = enter(f, fps, 34);
  const bgW = Math.max(width, height) * 0.95;
  return (
    <DarkBg>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: 0.35 * bg }}>
        <div style={{ transform: `scale(${1.08 - 0.08 * bg}) rotate(-6deg) translateY(${interpolate(f, [0, 180], [0, -30]) * u}px)`, filter: "blur(6px)" }}>
          <Shot img={APP.browseDark} w={bgW} dark />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(closest-side, rgba(11,11,11,0.9), rgba(11,11,11,0.45))" }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", padding: `0 ${60 * u}px`, textAlign: "center" }}>
        <div style={{ opacity: a, transform: `translateY(${(1 - a) * 40 * u}px)`, display: "flex", alignItems: "center", gap: 28 * u }}>
          <Logo w={150 * u} dark />
          <span style={{ fontFamily: grotesk, fontWeight: 700, fontSize: 120 * u, color: PAPER, letterSpacing: -4 * u }}>Pigeon</span>
        </div>
        <div style={{ fontFamily: grotesk, fontWeight: 500, fontSize: (portrait ? 54 : 50) * u, color: PAPER, marginTop: 20 * u, opacity: a, maxWidth: (portrait ? 900 : 1400) * u, lineHeight: 1.2 }}>
          Get any file from your other computer.
        </div>
        <div style={{ fontFamily: inter, fontWeight: 500, fontSize: (portrait ? 40 : 38) * u, color: "#c9cbd1", marginTop: 12 * u, opacity: a }}>No cloud. No VPN.</div>
        <div
          style={{
            marginTop: 50 * u,
            opacity: b,
            transform: `scale(${0.9 + 0.1 * b})`,
            fontFamily: grotesk,
            fontWeight: 700,
            fontSize: (portrait ? 42 : 50) * u,
            color: PAPER,
            background: SIGNAL,
            whiteSpace: "nowrap",
            padding: `${16 * u}px ${44 * u}px`,
            borderRadius: 999,
            lineHeight: 1.15,
          }}
        >
          Free beta for macOS, Windows, Linux
        </div>
        <div style={{ marginTop: 40 * u, fontFamily: mono, fontWeight: 600, fontSize: (portrait ? 52 : 46) * u, color: PAPER, opacity: c }}>flypigeon.pages.dev</div>
        <div style={{ marginTop: 18 * u, fontFamily: inter, fontSize: (portrait ? 28 : 26) * u, color: MIST, opacity: d }}>
          Early beta · unsigned builds · open source · built in public
        </div>
      </AbsoluteFill>
    </DarkBg>
  );
};

/* ---------- the cut ---------- */

const len = (k: keyof typeof T) => T[k][1] - T[k][0];

const SCENES: [keyof typeof T, React.ReactNode][] = [
  ["hook", <HookScene duration={len("hook")} />],
  ["pitch", <PitchScene duration={len("pitch")} />],
  ["install", <InstallScene duration={len("install")} />],
  ["pair", <PairScene duration={len("pair")} />],
  ["browse", <BrowseScene duration={len("browse")} />],
  ["get", <GetScene duration={len("get")} />],
  ["verified", <VerifiedScene duration={len("verified")} />],
  ["proof", <ProofScene duration={len("proof")} />],
  ["trust", <TrustScene duration={len("trust")} />],
  ["end", <EndScene />],
];

export const Demo: React.FC<{ at?: number }> = ({ at }) => {
  const real = useCurrentFrame();
  const g = at ?? real;
  const current = SCENES.find(([k]) => g >= T[k][0] && g < T[k][1]);
  return (
    <AbsoluteFill style={{ background: INK }}>
      {current ? (
        <FrameCtx.Provider key={current[0]} value={g - T[current[0]][0]}>
          {current[1]}
        </FrameCtx.Provider>
      ) : null}
    </AbsoluteFill>
  );
};
