import { caseStudies } from "@/lib/case-studies";

/**
 * "How I work": one decision per stage of the automation lifecycle, in the order UiPath's Studio
 * guide uses (process understanding, design, development, test, release, monitoring).
 *
 * Every `decision` and `pitfall` restates something an approved case study already says, and links
 * to it. Do not add a stage claim that no approved study backs. A stage whose study is not
 * approved is not shown.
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
      "Match the process to what its data can prove: incoming payments post automatically only when the reference matches, and the rest go to a person.",
    pitfall: "Automatic postings that guess",
    study: "daily-payments-reconciliation",
  },
  {
    id: "design",
    name: "Design",
    decision:
      "Every path ends in a definite outcome: polling instead of fire-and-forget, and documents the robot cannot process get their own status codes.",
    pitfall: "Requests that never report back",
    study: "medical-claims-document-processing",
  },
  {
    id: "build",
    name: "Build",
    decision:
      "No automatic retries where a retry could write the same record twice; failures stop visibly instead.",
    pitfall: "Duplicate rows from a silent retry",
    study: "medical-claims-document-processing",
  },
  {
    id: "test",
    name: "Test",
    decision:
      "In a live system, test each dependency on its own first, then make small, targeted fixes.",
    pitfall: "Testing against the live job",
    study: "taking-over-a-live-bank-reconciliation-system",
  },
  {
    id: "release",
    name: "Release",
    decision:
      "Separate development, test and production environments, with the document models versioned per release.",
    pitfall: "Untested changes reaching production",
    study: "medical-claims-document-processing",
  },
  {
    id: "monitor",
    name: "Monitor",
    decision:
      "Any run failure sends an alert to a person, a rule I added after one failure went unnoticed.",
    pitfall: "Failures nobody sees",
    study: "daily-payments-reconciliation",
  },
];

export type ShownStage = Stage & { href: string; studyTitle: string };

export function howIWork(): ShownStage[] {
  return stages.flatMap((s) => {
    const study = caseStudies.find((c) => c.slug === s.study && c.approved);
    return study ? [{ ...s, href: `/work/${study.slug}`, studyTitle: study.title }] : [];
  });
}
