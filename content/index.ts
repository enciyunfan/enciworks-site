import type { AppContent } from "./types";
import * as amizuLegal from "./amizu";
import { product as amizu } from "./amizu-product";
import * as evenheadLegal from "./evenhead";
import { product as evenhead } from "./evenhead-product";
import { discardGuide, harmonyHub, supportedInverters, videoCsv } from "./guides";
import * as jasscoach from "./jasscoach";
import * as keypaneLegal from "./keypane-legal";
import { product as keypane } from "./keypane-product";
import * as pegcraft from "./pegcraft";
import * as split from "./split";
import * as wattpaneLegal from "./wattpane-legal";
import { product as wattpane } from "./wattpane-product";

const UPDATED = "2026-12-25";
/** The guides first appeared on the old site on this day. */
const GUIDES_PUBLISHED = "2026-12-20";
/** Privacy and support texts. `effective` is the date on the old page; it is left out where that page had none. */
const legal = (m: { privacy: AppContent["privacy"]["copy"]; support: AppContent["support"]["copy"] }, effective?: string) => ({
  privacy: { effective, updated: UPDATED, copy: m.privacy },
  support: { updated: UPDATED, copy: m.support },
});

/** An app without `product` is shown on the home page without a link; its privacy and support pages are published. */
export const content: Record<string, AppContent> = {
  wattpane: {
    product: { updated: UPDATED, copy: wattpane, wide: "ipad-02", phones: ["iphone-03", "iphone-05"], showEnd: "iphone-05" },
    ...legal(wattpaneLegal, "2026-12-16"),
    guides: { "supported-inverters": { published: GUIDES_PUBLISHED, updated: UPDATED, copy: supportedInverters } },
  },
  keypane: {
    product: { updated: UPDATED, copy: keypane, wide: "ipad-04", phones: ["iphone-03", "iphone-02"] },
    ...legal(keypaneLegal, "2026-12-16"),
    guides: { "harmony-hub-local-control": { published: GUIDES_PUBLISHED, updated: UPDATED, copy: harmonyHub } },
  },
  pegcraft: {
    product: { updated: UPDATED, copy: pegcraft.product, wide: "ipad-02", phones: ["iphone-03", "iphone-04"] },
    ...legal(pegcraft, "2026-12-16"),
    guides: { "cribbage-discard-guide": { published: GUIDES_PUBLISHED, updated: UPDATED, copy: discardGuide } },
  },
  split: {
    product: { updated: UPDATED, copy: split.product, wide: "ipad-04", phones: ["iphone-02", "iphone-03"] },
    // The old page began with Chinese, and the Chinese store page may link to it without an anchor.
    legalOrder: ["zh-Hans", "en"],
    ...legal(split, "2026-12-17"),
    guides: { "onboard-video-csv-guide": { published: GUIDES_PUBLISHED, updated: UPDATED, copy: videoCsv } },
  },
  jasscoach: {
    product: { updated: UPDATED, copy: jasscoach.product, wide: "ipad-05", phones: ["iphone-02", "iphone-04"] },
    ...legal(jasscoach),
  },
  amizu: {
    product: { updated: UPDATED, copy: amizu, wide: "ipad-04", phones: ["iphone-03", "iphone-05"], showWhole: "iphone-03" },
    legalOrder: ["ja", "en"],
    ...legal(amizuLegal, "2026-12-23"),
  },
  evenhead: {
    product: { updated: UPDATED, copy: evenhead, wide: "ipad-02", phones: ["iphone-06", "iphone-04"], showEnd: "iphone-06" },
    ...legal(evenheadLegal),
  },
};
