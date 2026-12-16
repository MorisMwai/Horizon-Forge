import { caseStudies } from "@/lib/case-studies";

/**
 * "How I work": at most four items, one sentence each. Every item restates a decision from an
 * approved case study and links to it. An item whose study is not approved is not shown.
 */
type Principle = { text: string; study: string };

const principles: Principle[] = [
  {
    text: "Any run failure sends an alert to a person, a rule I added after one failure went unnoticed.",
    study: "daily-payments-reconciliation",
  },
  {
    text: "No automatic retries where a retry could write the same record twice; failures stop visibly instead.",
    study: "medical-claims-document-processing",
  },
  {
    text: "Predictions are locked before kickoff, so the track record cannot be changed after the fact.",
    study: "winjo",
  },
  {
    text: "In a live system I make small, targeted fixes and test each dependency on its own first.",
    study: "taking-over-a-live-bank-reconciliation-system",
  },
];

export function howIWork() {
  return principles.flatMap((p) => {
    const study = caseStudies.find((s) => s.slug === p.study && s.approved);
    return study ? [{ text: p.text, href: `/work/${study.slug}`, studyTitle: study.title }] : [];
  });
}
