// Fails the build if any banned term appears in the static export (out/).
//
// The terms are never committed. They come from, in order:
//   1. the BANNED_TERMS environment variable (a GitHub Actions secret or a Vercel env var),
//      separated by commas or new lines;
//   2. a gitignored file at the repo root, .banned-terms.local, one term per line.
//
// Output names only the file where a hit occurred, never the term itself.
// With no list: fails on GitHub Actions and on Vercel production builds, warns elsewhere.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const OUT = resolve(process.argv[2] ?? "out");
const LOCAL = resolve(".banned-terms.local");
const TEXT = /\.(html?|txt|xml|json|js|mjs|css|svg|webmanifest|map)$/i;

function loadTerms() {
  const raw = process.env.BANNED_TERMS ?? (existsSync(LOCAL) ? readFileSync(LOCAL, "utf8") : "");
  return raw
    .split(/[,\n]/)
    .map((t) => t.trim())
    .filter((t) => t.length > 0 && !t.startsWith("#"));
}

function escape(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (TEXT.test(name)) yield p;
  }
}

const terms = loadTerms();
if (terms.length === 0) {
  const strict = process.env.GITHUB_ACTIONS === "true" || process.env.VERCEL_ENV === "production";
  const msg = "Banned-terms scan: no term list (set BANNED_TERMS or create .banned-terms.local).";
  if (strict) {
    console.error(msg);
    process.exit(1);
  }
  console.warn(msg + " Skipped.");
  process.exit(0);
}

if (!existsSync(OUT)) {
  console.error(`Banned-terms scan: ${relative(process.cwd(), OUT)} does not exist. Run next build first.`);
  process.exit(1);
}

// Whole-word, case-insensitive. Spaces in a term match any run of whitespace.
const patterns = terms.map((t) => new RegExp(`\\b${escape(t).replace(/\s+/g, "\\s+")}\\b`, "i"));

const hits = [];
let scanned = 0;
for (const file of files(OUT)) {
  scanned++;
  const text = readFileSync(file, "utf8");
  if (patterns.some((re) => re.test(text))) hits.push(relative(process.cwd(), file));
}

if (hits.length > 0) {
  console.error("Banned-terms scan failed. Hits in:\n" + hits.map((f) => `  - ${f}`).join("\n"));
  process.exit(1);
}
console.log(`Banned-terms scan passed (${scanned} files).`);
