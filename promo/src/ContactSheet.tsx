import React from "react";
import { AbsoluteFill } from "remotion";
import { Promo, PROMO_FRAMES, SizeContext } from "./Promo";
import { Demo, DEMO_FRAMES } from "./Demo";

// One frame every 2 s (t = 1 s, 3 s, 5 s, ...), rendered live from the video itself.
const FPS = 30;
export type Cut = "promo" | "demo";
const CUTS: Record<Cut, { frames: number; C: React.FC<{ at?: number }> }> = {
  promo: { frames: PROMO_FRAMES, C: Promo },
  demo: { frames: DEMO_FRAMES, C: Demo },
};

export const sheetFrames = (cut: Cut): number[] => {
  const out: number[] = [];
  for (let f = FPS; f < CUTS[cut].frames; f += 2 * FPS) out.push(f);
  return out;
};

const portrait = (w: number, h: number) => h > w;

export const sheetSize = (w: number, h: number, cut: Cut = "promo") => {
  const cols = portrait(w, h) ? 7 : 4;
  const tileW = portrait(w, h) ? 270 : 480;
  const tileH = (tileW * h) / w;
  const gap = 8;
  const label = 28;
  const rows = Math.ceil(sheetFrames(cut).length / cols);
  return {
    cols,
    tileW,
    tileH,
    gap,
    label,
    width: cols * tileW + (cols + 1) * gap,
    height: rows * (tileH + label) + (rows + 1) * gap,
  };
};

export const ContactSheet: React.FC<{ w: number; h: number; cut?: Cut }> = ({ w, h, cut = "promo" }) => {
  const s = sheetSize(w, h, cut);
  const { C } = CUTS[cut];
  return (
    <AbsoluteFill style={{ background: "#0B0B0B" }}>
      <SizeContext.Provider value={{ width: w, height: h }}>
        {sheetFrames(cut).map((f, i) => {
          const col = i % s.cols;
          const row = Math.floor(i / s.cols);
          return (
            <div
              key={f}
              style={{
                position: "absolute",
                left: s.gap + col * (s.tileW + s.gap),
                top: s.gap + row * (s.tileH + s.label + s.gap),
                width: s.tileW,
                height: s.tileH + s.label,
              }}
            >
              <div style={{ height: s.label, color: "#8A8F98", fontFamily: "monospace", fontSize: 18 }}>
                {(f / FPS).toFixed(0)} s · frame {f}
              </div>
              <div style={{ width: s.tileW, height: s.tileH, overflow: "hidden", position: "relative" }}>
                <div style={{ width: w, height: h, transform: `scale(${s.tileW / w})`, transformOrigin: "0 0", position: "absolute" }}>
                  <C at={f} />
                </div>
              </div>
            </div>
          );
        })}
      </SizeContext.Provider>
    </AbsoluteFill>
  );
};
