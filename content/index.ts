import type { AppContent } from "./types";
import * as ocherise from "./ocherise";
import * as kifukurabe from "./kifukurabe";
import * as hansulab from "./hansulab";
import * as wurfpfad from "./wurfpfad";
import * as otomasu from "./otomasu";
import * as amizuLegal from "./amizu";
import { product as amizu } from "./amizu-product";
import * as beloteclaire from "./beloteclaire";
import * as evenheadLegal from "./evenhead";
import { product as evenhead } from "./evenhead-product";
import { harmonyStatus } from "./guide-harmony-status";
import { hexagonCount } from "./guide-hexagons";
import { discardGuide, harmonyHub, supportedInverters, videoCsv } from "./guides";
import * as hoopproof from "./hoopproof";
import * as jasscoach from "./jasscoach";
import * as keypaneLegal from "./keypane-legal";
import { product as keypane } from "./keypane-product";
import * as kimariji from "./kimariji";
import * as paperhex from "./paperhex";
import * as pegcraft from "./pegcraft";
import * as scopachiara from "./scopachiara";
import * as split from "./split";
import * as wattpaneLegal from "./wattpane-legal";
import { product as wattpane } from "./wattpane-product";

const UPDATED = "2026-12-25";
const JAN_APPS = "2027-01-01";
const NEW_APPS = "2026-12-27";
/** The guides first appeared on the old site on this day. */
const GUIDES_PUBLISHED = "2026-12-20";
/** Privacy and support texts. `effective` is the date on the old page; it is left out where that page had none. */
const legal = (m: { privacy: AppContent["privacy"]["copy"]; support: AppContent["support"]["copy"] }, effective?: string, updated = UPDATED) => ({
  privacy: { effective, updated, copy: m.privacy },
  support: { updated, copy: m.support },
});

/** An app without `product` is shown on the home page without a link; its privacy and support pages are published. */
export const content: Record<string, AppContent> = {
  ocherise: {
    product: { updated: JAN_APPS, copy: ocherise.product, wide: "ipad-02", phones: ["iphone-03", "iphone-04"] },
    ...legal(ocherise, JAN_APPS, JAN_APPS),
  },
  kifukurabe: {
    product: { updated: JAN_APPS, copy: kifukurabe.product, wide: "ipad-02", phones: ["iphone-03", "iphone-04"] },
    ...legal(kifukurabe, JAN_APPS, JAN_APPS),
  },
  hansulab: {
    product: { updated: JAN_APPS, copy: hansulab.product, wide: "ipad-02", phones: ["iphone-03", "iphone-04"] },
    ...legal(hansulab, JAN_APPS, JAN_APPS),
  },
  wurfpfad: {
    product: { updated: JAN_APPS, copy: wurfpfad.product, wide: "ipad-02", phones: ["iphone-03", "iphone-04"] },
    ...legal(wurfpfad, JAN_APPS, JAN_APPS),
  },
  otomasu: {
    product: { updated: JAN_APPS, copy: otomasu.product, wide: "ipad-02", phones: ["iphone-03", "iphone-04"] },
    ...legal(otomasu, JAN_APPS, JAN_APPS),
  },
  wattpane: {
    product: { updated: UPDATED, copy: wattpane, wide: "ipad-02", phones: ["iphone-03", "iphone-05"], showEnd: "iphone-05" },
    ...legal(wattpaneLegal, "2026-12-16"),
    guides: { "supported-inverters": { published: GUIDES_PUBLISHED, updated: UPDATED, copy: supportedInverters } },
  },
  keypane: {
    product: { updated: NEW_APPS, copy: keypane, wide: "ipad-04", phones: ["iphone-03", "iphone-02"] },
    ...legal(keypaneLegal, "2026-12-16"),
    guides: { "harmony-hub-local-control": { published: GUIDES_PUBLISHED, updated: UPDATED, copy: harmonyHub },
      "harmony-hub-after-discontinuation": { published: NEW_APPS, updated: NEW_APPS, copy: harmonyStatus } },
  },
  pegcraft: {
    product: { updated: UPDATED, copy: pegcraft.product, wide: "ipad-02", phones: ["iphone-03", "iphone-04"] },
    ...legal(pegcraft, "2026-12-16"),
    guides: { "cribbage-discard-guide": { published: GUIDES_PUBLISHED, updated: UPDATED, copy: discardGuide } },
  },
  split: {
    product: { updated: NEW_APPS, copy: split.product, wide: "ipad-04", phones: ["iphone-02", "iphone-03"] },
    // The old page began with Chinese, and the Chinese store page may link to it without an anchor.
    legalOrder: ["zh-Hans", "en"],
    ...legal(split, "2026-12-17", NEW_APPS),
    guides: { "onboard-video-csv-guide": { published: GUIDES_PUBLISHED, updated: UPDATED, copy: videoCsv } },
  },
  jasscoach: {
    product: { updated: UPDATED, copy: jasscoach.product, wide: "ipad-05", phones: ["iphone-02", "iphone-04"] },
    ...legal(jasscoach),
  },
  amizu: {
    product: { updated: NEW_APPS, copy: amizu, wide: "ipad-04", phones: ["iphone-03", "iphone-05"], showWhole: "iphone-03" },
    legalOrder: ["ja", "en"],
    ...legal(amizuLegal, "2026-12-23"),
  },
  evenhead: {
    product: { updated: NEW_APPS, copy: evenhead, wide: "ipad-02", phones: ["iphone-06", "iphone-04"], showEnd: "iphone-06" },
    ...legal(evenheadLegal),
  },
  hoopproof: {
    product: { updated: NEW_APPS, copy: hoopproof.product, wide: "ipad-01", phones: ["iphone-02", "iphone-03"], showEnd: "iphone-02" },
    ...legal(hoopproof, undefined, NEW_APPS),
  },
  paperhex: {
    product: { updated: NEW_APPS, copy: paperhex.product, wide: "ipad-04", phones: ["iphone-03", "iphone-02"] },
    ...legal(paperhex, undefined, NEW_APPS),
    guides: { "how-many-hexagons-for-a-quilt": { published: NEW_APPS, updated: NEW_APPS, copy: hexagonCount } },
  },
  kimariji: {
    product: { updated: NEW_APPS, copy: kimariji.product, wide: "ipad-06", phones: ["iphone-02", "iphone-04"], showEnd: ["iphone-02", "iphone-04"] },
    ...legal(kimariji, undefined, NEW_APPS),
  },
  scopachiara: {
    product: { updated: NEW_APPS, copy: scopachiara.product, wide: "ipad-04", phones: ["iphone-02", "iphone-03"], showEnd: "iphone-03" },
    ...legal(scopachiara, undefined, NEW_APPS),
  },
  beloteclaire: {
    product: { updated: NEW_APPS, copy: beloteclaire.product, wide: "ipad-03", phones: ["iphone-02", "iphone-04"] },
    ...legal(beloteclaire, undefined, NEW_APPS),
  },
};
