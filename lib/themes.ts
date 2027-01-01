import type { CSSProperties } from "react";

/** Colours sampled from each app's own screens. `r` is the screen corner radius as % of its width. */
const THEMES: Record<string, { bg: string; ink: string; soft: string; accent: string; bezel: string; r: number }> = {
  ocherise: { bg: "#20263d", ink: "#fff6dc", soft: "#e7d6bd", accent: "#ffab6b", bezel: "#121524", r: 10 },
  kifukurabe: { bg: "#f5ecd9", ink: "#27263a", soft: "#574d48", accent: "#9d2d3e", bezel: "#292838", r: 10 },
  hansulab: { bg: "#143e38", ink: "#fff7df", soft: "#c7ddd1", accent: "#ffcb81", bezel: "#101f21", r: 10 },
  wurfpfad: { bg: "#102d29", ink: "#f1fcf1", soft: "#c2dcd3", accent: "#ffcb63", bezel: "#081b19", r: 10 },
  otomasu: { bg: "#13192d", ink: "#f6f4ff", soft: "#c5cbe1", accent: "#81e2e2", bezel: "#070c18", r: 10 },
  wattpane: { bg: "#0b1526", ink: "#f3f6fb", soft: "#b3bfd0", accent: "#f2b84b", bezel: "#24334b", r: 6 },
  keypane: { bg: "#1a1c20", ink: "#f6f3ee", soft: "#bdbab4", accent: "#f7a63c", bezel: "#34373d", r: 6 },
  pegcraft: { bg: "#2f1d11", ink: "#f8edda", soft: "#d3bfa2", accent: "#dfb868", bezel: "#54381f", r: 6 },
  split: { bg: "#0b0b0d", ink: "#ffffff", soft: "#b9b9bf", accent: "#ff5a5f", bezel: "#323238", r: 6 },
  amizu: { bg: "#d9e5ed", ink: "#16253e", soft: "#3f506a", accent: "#17507e", bezel: "#1b2b47", r: 6 },
  evenhead: { bg: "#f1e2c4", ink: "#2b1c0c", soft: "#5f4b33", accent: "#7d4300", bezel: "#2b1c0c", r: 9 },
  hoopproof: { bg: "#eceae4", ink: "#14161c", soft: "#4d4f57", accent: "#a3264f", bezel: "#14161c", r: 6 },
  paperhex: { bg: "#1f5a4c", ink: "#ffffff", soft: "#c9ddd6", accent: "#ffcb2f", bezel: "#10251f", r: 6 },
  kimariji: { bg: "#8f1a20", ink: "#ffffff", soft: "#f3d3c9", accent: "#f2c25b", bezel: "#120b0a", r: 11 },
  scopachiara: { bg: "#1d4587", ink: "#fbf4dc", soft: "#ccd7ec", accent: "#e8c766", bezel: "#0d2450", r: 9 },
  beloteclaire: { bg: "#1b1830", ink: "#fbf0df", soft: "#c8c3d4", accent: "#ff8a75", bezel: "#3a3557", r: 9 },
  jasscoach: { bg: "#184a5f", ink: "#f6f3ea", soft: "#c5d6dc", accent: "#f3d48f", bezel: "#0c1c22", r: 12 },
};

export function theme(slug: string): CSSProperties {
  const t = THEMES[slug];
  if (!t) throw new Error(`No theme for ${slug}`);
  return {
    "--bg": t.bg, "--ink": t.ink, "--soft": t.soft, "--accent": t.accent, "--bezel": t.bezel,
    "--screen-r": `${t.r}% / ${(t.r * 0.46).toFixed(2)}%`,
  } as CSSProperties;
}
