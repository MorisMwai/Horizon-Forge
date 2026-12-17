// Checks WCAG 2.2 contrast for every text and UI token pair in app/globals.css,
// in both the light (:root, .theme-light) and dark (.dark, .theme-dark) themes. Exits 1 on any failure.
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

function block(selector) {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`No ${selector} block in globals.css`);
  const body = css.slice(start, css.indexOf("}", start));
  const vars = {};
  for (const [, name, h, s, l] of body.matchAll(/--([\w-]+):\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%;/g)) {
    vars[name] = [Number(h), Number(s) / 100, Number(l) / 100];
  }
  return vars;
}

function hslToRgb([h, s, l]) {
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)];
}

function luminance(hsl) {
  const [r, g, b] = hslToRgb(hsl).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [foreground, background, minimum ratio]. 4.5 = body text, 3 = UI components and focus.
const pairs = [
  ["foreground", "background", 4.5],
  ["foreground", "muted", 4.5],
  ["card-foreground", "card", 4.5],
  ["popover-foreground", "popover", 4.5],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "card", 4.5],
  ["muted-foreground", "muted", 4.5],
  ["primary", "background", 4.5],
  ["primary", "card", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["secondary-foreground", "secondary", 4.5],
  ["accent-foreground", "accent", 4.5],
  ["destructive-foreground", "destructive", 4.5],
  ["flow-label", "flow-node", 4.5],
  ["flow-label", "background", 4.5],
  ["flow-highlight", "background", 3],
  ["flow-line", "background", 3],
  ["flow-node-border", "background", 3],
  ["flow-node-border", "card", 3],
  ["flow-node-border", "flow-node", 3],
  ["flow-line", "card", 3],
  ["flow-highlight", "flow-node", 3],
  ["flow-human", "flow-node", 4.5],
  ["flow-human", "background", 4.5],
  ["flow-human", "card", 4.5],
  ["input", "background", 3],
  ["ring", "background", 3],
];

const light = block(".theme-light");
const themes = { light, dark: { ...light, ...block(".theme-dark") } };

let failed = 0;
for (const [theme, vars] of Object.entries(themes)) {
  console.log(`\n${theme}`);
  for (const [fg, bg, min] of pairs) {
    const r = ratio(vars[fg], vars[bg]);
    const ok = r >= min;
    if (!ok) failed++;
    console.log(`${ok ? "pass" : "FAIL"}  ${r.toFixed(2).padStart(5)}  ${fg} on ${bg} (min ${min})`);
  }
}

if (failed) {
  console.error(`\n${failed} pair(s) below WCAG AA.`);
  process.exit(1);
}
console.log("\nAll pairs meet WCAG AA.");
