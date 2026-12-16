import {
  BankRecSketch,
  MedicalSketch,
  PaymentsSketch,
  ReportingSketch,
  WinjoSketch,
  type SketchProps,
} from "@/components/sketches/StudySketches";

const sketches: Record<string, (props: SketchProps) => React.ReactNode> = {
  "medical-claims-document-processing": MedicalSketch,
  "daily-payments-reconciliation": PaymentsSketch,
  "taking-over-a-live-bank-reconciliation-system": BankRecSketch,
  "operational-reporting-and-data-engineering": ReportingSketch,
  winjo: WinjoSketch,
};

/** The concept sketch for a case study, or nothing if it has none yet. */
export function StudySketch({ slug, decorative = false }: { slug: string } & SketchProps) {
  const Sketch = sketches[slug];
  return Sketch ? <Sketch decorative={decorative} /> : null;
}

export function hasSketch(slug: string): boolean {
  return slug in sketches;
}
