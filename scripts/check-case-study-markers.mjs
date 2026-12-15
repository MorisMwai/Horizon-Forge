// Fails the build if a case study marked `approved: true` still contains a [needed] or
// [confirm] marker anywhere in its text. Runs before `next build` on every build.
// Usage: node scripts/check-case-study-markers.mjs [path-to-case-studies.ts]
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const file = resolve(process.argv[2] ?? "lib/case-studies.ts");
const { caseStudies, smallerAutomationsNote } = await import(pathToFileURL(file).href);

const MARKER = /\[(?:needed|confirm)(?::[^\]]*)?\]/;

function strings(value, path, out) {
  if (typeof value === "string") out.push([path, value]);
  else if (Array.isArray(value)) value.forEach((v, i) => strings(v, `${path}[${i}]`, out));
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value)) strings(v, `${path}.${k}`, out);
  return out;
}

const problems = [];
for (const study of caseStudies.filter((s) => s.approved)) {
  for (const [path, text] of strings(study, study.slug, [])) {
    if (MARKER.test(text)) problems.push(`${path}: ${text}`);
  }
}
if (smallerAutomationsNote?.approved && MARKER.test(smallerAutomationsNote.text)) {
  problems.push(`smallerAutomationsNote: ${smallerAutomationsNote.text}`);
}

if (problems.length > 0) {
  console.error("Approved case studies still contain review markers:\n" + problems.map((p) => `  - ${p}`).join("\n"));
  process.exit(1);
}
console.log(`Case-study markers OK (${caseStudies.filter((s) => s.approved).length} approved).`);
