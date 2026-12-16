import { caseStudies } from "@/lib/case-studies";

/**
 * "How I work": the delivery journey, one practice per stage of the automation lifecycle, in the order UiPath's Studio
 * guide uses (process understanding, design, development, test, release, monitoring).
 *
 * The site shows each practice as a general habit, with no project named (Moris, Dec 16). `study`
 * is kept as the internal evidence: every practice must be something an approved case study
 * shows. A stage whose study is not approved is not shown.
 */
export type Stage = {
  id: string;
  /** Short name, also drawn in the lifecycle sketch. Keep to one word. */
  name: string;
  decision: string;
  /** What the decision prevents, in a few words. */
  pitfall: string;
  study: string;
};

export const stages: Stage[] = [
  {
    id: "understand",
    name: "Understand",
    decision:
      "Work out what the data can prove before deciding what runs on its own and where a person stays in the loop.",
    pitfall: "Automating a guess",
    study: "daily-payments-reconciliation",
  },
  {
    id: "design",
    name: "Design",
    decision:
      "Design every path, exceptions included, to end in a definite outcome the caller can see.",
    pitfall: "Requests that never report back",
    study: "medical-claims-document-processing",
  },
  {
    id: "build",
    name: "Build",
    decision:
      "Build each step so running it twice cannot duplicate data, and let failures show instead of retrying blindly.",
    pitfall: "Duplicate records after a rerun",
    // Backed by: payments skips a file it already loaded; medical claims has no blind retries.
    study: "daily-payments-reconciliation",
  },
  {
    id: "test",
    name: "Test",
    decision:
      "Test each dependency on its own before touching a live system, then keep each fix small.",
    pitfall: "Testing against the live job",
    study: "taking-over-a-live-bank-reconciliation-system",
  },
  {
    id: "release",
    name: "Release",
    decision:
      "Separate development, test and production environments, with every release versioned.",
    pitfall: "Untested changes reaching production",
    study: "medical-claims-document-processing",
  },
  {
    id: "monitor",
    name: "Monitor",
    decision:
      "Any run failure alerts a person, and unresolved items stay visible until someone closes them.",
    pitfall: "Failures nobody sees",
    study: "daily-payments-reconciliation",
  },
];

export function howIWork(): Stage[] {
  return stages.filter((s) => caseStudies.some((c) => c.slug === s.study && c.approved));
}
