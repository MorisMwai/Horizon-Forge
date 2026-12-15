// Removes the placeholder case-study route that static export needs when no case study is
// visible (see app/work/[slug]/page.tsx). Runs after `next build`.
import { rmSync, existsSync, readdirSync } from "node:fs";

const dir = "out/work/_none";
if (existsSync(dir)) {
  rmSync(dir, { recursive: true, force: true });
  rmSync("out/work/_none.html", { force: true });
  rmSync("out/work/_none.txt", { force: true });
  console.log("Removed placeholder route out/work/_none");
}

if (existsSync("out/work") && readdirSync("out/work").length === 0) rmSync("out/work", { recursive: true });
