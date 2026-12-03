import React from "react";
import { Composition } from "remotion";
import { Promo, PROMO_FRAMES } from "./Promo";
import { Demo, DEMO_FRAMES } from "./Demo";
import { ContactSheet, Cut, sheetSize } from "./ContactSheet";

const sheet = (id: string, w: number, h: number, cut: Cut) => {
  const s = sheetSize(w, h, cut);
  return (
    <Composition
      id={id}
      component={ContactSheet}
      defaultProps={{ w, h, cut }}
      durationInFrames={1}
      fps={30}
      width={s.width}
      height={Math.ceil(s.height / 2) * 2}
    />
  );
};

export const Root: React.FC = () => (
  <>
    {/* v2: 56 s demo of the real desktop app */}
    <Composition id="Demo16x9" component={Demo} durationInFrames={DEMO_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="Demo9x16" component={Demo} durationInFrames={DEMO_FRAMES} fps={30} width={1080} height={1920} />
    {sheet("DemoContact16x9", 1920, 1080, "demo")}
    {sheet("DemoContact9x16", 1080, 1920, "demo")}
    {/* v1: 33.5 s teaser from the design prototype */}
    <Composition id="Promo16x9" component={Promo} durationInFrames={PROMO_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="Promo1x1" component={Promo} durationInFrames={PROMO_FRAMES} fps={30} width={1080} height={1080} />
    {sheet("Contact16x9", 1920, 1080, "promo")}
    {sheet("Contact1x1", 1080, 1080, "promo")}
  </>
);
