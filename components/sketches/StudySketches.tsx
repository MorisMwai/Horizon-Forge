import type { ReactNode } from "react";

/**
 * Static concept sketches for the case-study cards and the hero "Run a sample" idea.
 *
 * Rules (README, Design rules): geometric, 2 px strokes at any size, theme tokens only,
 * no gradients, shadows, faces, people or mascot, synthetic labels, no invented numbers.
 * Each one is a server-rendered inline SVG, so it costs no JavaScript and follows the theme.
 */

export type Dir = "right" | "left" | "down" | "up";

/** Open chevron arrowhead at (x, y) pointing in `dir`. */
function Head({ x, y, dir }: { x: number; y: number; dir: Dir }) {
  const s = 5;
  const pts = {
    right: `${x - s},${y - s} ${x},${y} ${x - s},${y + s}`,
    left: `${x + s},${y - s} ${x},${y} ${x + s},${y + s}`,
    down: `${x - s},${y - s} ${x},${y} ${x + s},${y - s}`,
    up: `${x - s},${y + s} ${x},${y} ${x + s},${y + s}`,
  }[dir];
  return <polyline points={pts} className="stroke-flow-line" />;
}

export function Arrow({ d, x, y, dir }: { d: string; x: number; y: number; dir: Dir }) {
  return (
    <g>
      <path d={d} className="stroke-flow-line" />
      <Head x={x} y={y} dir={dir} />
    </g>
  );
}

export function Label({
  x,
  y,
  children,
  anchor = "middle",
  accent = false,
  human = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  accent?: boolean;
  /** Secondary color: a step where a person steps in. */
  human?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={12}
      className={`stroke-none font-mono ${human ? "fill-flow-human" : accent ? "fill-flow-highlight" : "fill-flow-label"}`}
    >
      {children}
    </text>
  );
}

const node = "fill-flow-node stroke-flow-node-border";
const accentBox = "fill-flow-node stroke-flow-highlight";
/** A step where a person steps in: secondary color, dashed by the caller. */
const humanBox = "fill-flow-node stroke-flow-human";

/** Blueprint dot grid: one path of zero-length round-capped segments, so it costs a few hundred bytes. */
function DotGrid({ w, h }: { w: number; h: number }) {
  let d = "";
  for (let y = 8; y < h; y += 16) for (let x = 8; x < w; x += 16) d += `M${x} ${y}h0`;
  return <path d={d} strokeWidth={2.5} className="stroke-border" />;
}

/** Registration marks in the four corners, like a drawing sheet. */
function Corners({ w, h }: { w: number; h: number }) {
  const m = 10;
  return (
    <path
      d={`M1 ${m} V1 H${m} M${w - m} 1 H${w - 1} V${m} M${w - 1} ${h - m} V${h - 1} H${w - m} M${m} ${h - 1} H1 V${h - m}`}
      className="stroke-flow-node-border"
    />
  );
}

/** Connection port: a small filled dot where a line meets a node. */
export function Port({ x, y, accent = false, human = false }: { x: number; y: number; accent?: boolean; human?: boolean }) {
  return <circle cx={x} cy={y} r={2.5} className={`stroke-none ${human ? "fill-flow-human" : accent ? "fill-flow-highlight" : "fill-flow-line"}`} />;
}

/** Flat tint behind the exception path (primary color) or a human step (secondary color, `human`). Low opacity, no gradient. */
export function Tint({ x, y, w, h, human = false }: { x: number; y: number; w: number; h: number; human?: boolean }) {
  return <rect x={x} y={y} width={w} height={h} rx={8} fillOpacity={0.1} className={`stroke-none ${human ? "fill-flow-human" : "fill-flow-highlight"}`} />;
}

export type SketchProps = {
  /** Inside a link or next to text that says the same thing: hide from assistive tech. */
  decorative?: boolean;
};

export function Frame({
  decorative = false,
  label,
  w,
  h,
  tag,
  children,
}: {
  decorative?: boolean;
  label: string;
  w: number;
  h: number;
  tag: string;
  children: ReactNode;
}) {
  const top = 26;
  return (
    <svg
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": label })}
      viewBox={`0 ${-top} ${w} ${h + top}`}
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="block h-auto w-full [&_*]:[vector-effect:non-scaling-stroke]"
    >
      <text x={0} y={-10} fontSize={10} letterSpacing={1} className="stroke-none fill-muted-foreground font-mono">
        {tag}
      </text>
      <DotGrid w={w} h={h} />
      <Corners w={w} h={h} />
      {children}
    </svg>
  );
}

/** Medical claims: an upload split into pages by type, fields extracted, one field flagged for a person. */
export function MedicalSketch({ decorative = false }: SketchProps = {}) {
  return (
    <Frame decorative={decorative}
      w={320}
      h={200}
      tag="INTAKE / SPLIT / EXTRACT"
      label="An uploaded bundle is split into pages by type, fields are extracted, and one low-confidence field is flagged for review."
    >
      {[0, 1, 2].map((i) => (
        <rect key={i} x={22 - i * 4} y={50 + i * 4} width={44} height={60} rx={3} className={node} />
      ))}
      <Arrow d="M74 84 H94" x={94} y={84} dir="right" />
      {["A", "B", "C"].map((t, i) => (
        <g key={t}>
          <rect x={100} y={12 + i * 54} width={40} height={48} rx={3} className={node} />
          <Label x={120} y={40 + i * 54}>
            {t}
          </Label>
        </g>
      ))}
      <Arrow d="M144 36 H166" x={166} y={36} dir="right" />
      <Port x={144} y={36} />
      <Port x={74} y={84} />
      <rect x={172} y={12} width={136} height={156} rx={6} className={node} />
      <Tint x={178} y={92} w={124} h={32} human />
      {[0, 1, 2, 3].map((i) => {
        const y = 26 + i * 36;
        const flagged = i === 2;
        return (
          <g key={i}>
            <path d={`M184 ${y + 10} H222`} className={flagged ? "stroke-flow-human" : "stroke-flow-line"} />
            <Port x={184} y={y + 10} human={flagged} />
            <rect
              x={226}
              y={y}
              width={70}
              height={20}
              rx={3}
              strokeDasharray={flagged ? "4 3" : undefined}
              className={flagged ? humanBox : node}
            />
            {flagged ? (
              <Label x={261} y={y + 14} human>
                check
              </Label>
            ) : null}
          </g>
        );
      })}
      <Label x={40} y={192}>
        Upload
      </Label>
      <Label x={120} y={192}>
        Split
      </Label>
      <Label x={240} y={192}>
        Fields
      </Label>
    </Frame>
  );
}

/** Payments: two columns joined by reference, one unmatched row carried to the next run. */
export function PaymentsSketch({ decorative = false }: SketchProps = {}) {
  const left = ["R3", "R1", "R4", "R2", "R6"];
  const right = ["R1", "R3", "R2", "R4"];
  const rowY = (i: number) => 32 + i * 28;
  return (
    <Frame decorative={decorative}
      w={320}
      h={200}
      tag="MATCH BY REFERENCE"
      label="Statement rows and ledger rows are joined by reference. One statement row has no match and is carried forward to the next run."
    >
      <Tint x={12} y={142} w={222} h={56} />
      <Label x={60} y={20}>
        Statement
      </Label>
      <Label x={260} y={20}>
        Ledger
      </Label>
      {left.map((r, i) => {
        const unmatched = !right.includes(r);
        return (
          <g key={r}>
            <rect
              x={20}
              y={rowY(i)}
              width={80}
              height={18}
              rx={3}
              strokeDasharray={unmatched ? "4 3" : undefined}
              className={unmatched ? accentBox : node}
            />
            <Label x={30} y={rowY(i) + 13} anchor="start" accent={unmatched}>
              {r}
            </Label>
            {unmatched ? null : (
              <g>
                <path
                  d={`M100 ${rowY(i) + 9} C160 ${rowY(i) + 9} 160 ${rowY(right.indexOf(r)) + 9} 220 ${rowY(right.indexOf(r)) + 9}`}
                  className="stroke-flow-line"
                />
                <Port x={100} y={rowY(i) + 9} />
                <Port x={220} y={rowY(right.indexOf(r)) + 9} />
              </g>
            )}
          </g>
        );
      })}
      {right.map((r, i) => (
        <g key={r}>
          <rect x={220} y={rowY(i)} width={80} height={18} rx={3} className={node} />
          <Label x={290} y={rowY(i) + 13} anchor="end">
            {r}
          </Label>
        </g>
      ))}
      <path d="M60 150 V173 Q60 181 68 181 H124" className="stroke-flow-highlight" />
      <polyline points="119,176 124,181 119,186" className="stroke-flow-highlight" />
      <rect x={130} y={170} width={96} height={22} rx={3} strokeDasharray="4 3" className={accentBox} />
      <Label x={178} y={185} accent>
        next run
      </Label>
    </Frame>
  );
}

/** Bank rec: cashbook and statement meet at a zero difference, outstanding items listed below. */
export function BankRecSketch({ decorative = false }: SketchProps = {}) {
  const box = (x: number, title: string) => (
    <g>
      <rect x={x} y={20} width={92} height={80} rx={6} className={node} />
      <Label x={x + 46} y={40}>
        {title}
      </Label>
      {[56, 70, 84].map((y) => (
        <path key={y} d={`M${x + 14} ${y} H${x + 78}`} className="stroke-flow-line" />
      ))}
    </g>
  );
  return (
    <Frame decorative={decorative}
      w={320}
      h={200}
      tag="RECONCILE TO ZERO"
      label="The cashbook and the bank statement meet at a difference of zero, with the outstanding items listed underneath."
    >
      {box(16, "Cashbook")}
      {box(212, "Statement")}
      <Arrow d="M112 64 H132" x={132} y={64} dir="right" />
      <Arrow d="M208 64 H188" x={188} y={64} dir="left" />
      <Tint x={128} y={30} w={64} h={84} />
      <circle cx={160} cy={64} r={28} strokeDasharray="3 4" className="stroke-flow-highlight" />
      <circle cx={160} cy={64} r={20} className={accentBox} />
      <Port x={112} y={64} />
      <Port x={208} y={64} />
      <Label x={160} y={69} accent>
        0
      </Label>
      <Label x={160} y={104}>
        difference
      </Label>
      <rect x={60} y={122} width={200} height={66} rx={6} className={node} />
      <Label x={74} y={142} anchor="start">
        Outstanding
      </Label>
      {[158, 174].map((y) => (
        <g key={y}>
          <circle cx={78} cy={y} r={3} className="fill-flow-line stroke-none" />
          <path d={`M90 ${y} H244`} className="stroke-flow-line" />
        </g>
      ))}
    </Frame>
  );
}

/** Winjo: a grid of games with picks, a lock at the kickoff line, a short ticket. */
export function WinjoSketch({ decorative = false }: SketchProps = {}) {
  const picks = [0, 1, 2, 0, 2, 1];
  return (
    <Frame decorative={decorative}
      w={320}
      h={200}
      tag="PICK / LOCK / TICKET"
      label="A grid of games with one pick each, picks lock at the kickoff line, and the picks become a short ticket."
    >
      {picks.map((p, i) => {
        const y = 12 + i * 24;
        return (
          <g key={i}>
            <path d={`M16 ${y + 8} H40 M52 ${y + 8} H76`} className="stroke-flow-line" />
            {["1", "X", "2"].map((t, j) => (
              <g key={t}>
                <rect
                  x={90 + j * 24}
                  y={y}
                  width={18}
                  height={16}
                  rx={3}
                  className={j === p ? "fill-flow-highlight stroke-flow-highlight" : node}
                />
                {j === p ? null : (
                  <text x={99 + j * 24} y={y + 12} textAnchor="middle" fontSize={10} className="stroke-none fill-flow-label font-mono">
                    {t}
                  </text>
                )}
              </g>
            ))}
          </g>
        );
      })}
      <Tint x={8} y={152} w={200} h={44} />
      <path d="M16 168 H200" strokeDasharray="4 4" className="stroke-flow-highlight" />
      <rect x={168} y={160} width={16} height={13} rx={2} className={accentBox} />
      <path d="M171 160 V156 A5 5 0 0 1 181 156 V160" className="stroke-flow-highlight" />
      <Label x={16} y={188} anchor="start">
        kickoff
      </Label>
      <Arrow d="M166 74 H204" x={204} y={74} dir="right" />
      <Port x={166} y={74} />
      <path
        d="M216 20 H304 V60 A8 8 0 0 0 304 76 V140 H216 V76 A8 8 0 0 0 216 60 Z"
        className={node}
      />
      <Label x={260} y={40}>
        Ticket
      </Label>
      {[56, 92, 108, 124].map((y, i) =>
        i === 0 ? null : <path key={y} d={`M228 ${y} H292`} className="stroke-flow-line" />,
      )}
      <path d="M224 68 H296" strokeDasharray="3 3" className="stroke-flow-node-border" />
    </Frame>
  );
}

/** Reporting: tables, then a model, then dashboard tiles with a drillthrough arrow. */
export function ReportingSketch({ decorative = false }: SketchProps = {}) {
  const table = (y: number) => (
    <g key={y}>
      <rect x={12} y={y} width={60} height={48} rx={3} className={node} />
      <path d={`M12 ${y + 14} H72 M12 ${y + 28} H72 M34 ${y} V${y + 48}`} className="stroke-flow-node-border" />
    </g>
  );
  return (
    <Frame decorative={decorative}
      w={320}
      h={200}
      tag="TABLES / MODEL / REPORT"
      label="Source tables feed a model, the model feeds dashboard tiles, and one tile drills through to a detail page."
    >
      <Tint x={220} y={56} w={92} h={120} />
      {table(24)}
      {table(100)}
      <Arrow d="M76 88 H98" x={98} y={88} dir="right" />
      {[
        [150, 36],
        [112, 140],
        [188, 140],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <path d={`M150 88 L${cx} ${cy}`} className="stroke-flow-line" />
          <circle cx={cx} cy={cy} r={10} className={node} />
          <Port x={cx} y={cy} />
        </g>
      ))}
      <rect x={126} y={76} width={48} height={24} rx={3} className={node} />
      <Arrow d="M196 88 H210" x={210} y={88} dir="right" />
      <rect x={216} y={20} width={42} height={36} rx={3} className={node} />
      <path d="M226 48 V40 M236 48 V32 M246 48 V36" className="stroke-flow-line" />
      <rect x={264} y={20} width={44} height={36} rx={3} className={node} />
      <path d="M272 46 L282 38 L292 42 L300 30" className="stroke-flow-line" />
      <rect x={216} y={62} width={42} height={36} rx={3} className={node} />
      <rect x={264} y={62} width={44} height={36} rx={3} className={accentBox} />
      <path d="M274 80 H298" className="stroke-flow-highlight" />
      <path d="M286 102 V122" className="stroke-flow-highlight" />
      <polyline points="281,117 286,122 291,117" className="stroke-flow-highlight" />
      <rect x={226} y={128} width={82} height={42} rx={3} strokeDasharray="4 3" className={accentBox} />
      {[142, 156].map((y) => (
        <path key={y} d={`M236 ${y} H298`} className="stroke-flow-line" />
      ))}
      <Label x={42} y={192}>
        Tables
      </Label>
      <Label x={150} y={192}>
        Model
      </Label>
      <Label x={262} y={192}>
        Dashboard
      </Label>
    </Frame>
  );
}

/*
 * Hero "Run a sample": a document pipeline. Files are digitized, classified, extracted and
 * exported. Classify and extract each have a loop below them: low-confidence results go to a
 * person to validate, and validated results train that model. The secondary color marks the person.
 * The geometry is shared with components/HeroSample.tsx, which moves the file tokens.
 */

export type Box = { x: number; y: number; w: number; h: number };
export type Point = [number, number];
type Loop = { train: Box; validate: Box };
export type PipelineGeometry = {
  w: number;
  h: number;
  files: Box;
  digitize: Box;
  classify: Box;
  extract: Box;
  export: Box;
  loops: { classify: Loop; extract: Loop };
  /** Where file i waits before the run. */
  queue: (i: number) => Point;
  /** Where file i sits inside a stage box: each file keeps its own lane, so tokens never overlap. */
  lane: (b: Box, i: number) => Point;
  /** Fixed lines: arrows as [path, head x, head y, direction], plus plain highlighted links. */
  arrows: [string, number, number, Dir][];
  legend: Point;
};

export const pipelineWide: PipelineGeometry = {
  w: 600,
  h: 206,
  files: { x: 4, y: 6, w: 40, h: 96 },
  digitize: { x: 60, y: 30, w: 96, h: 44 },
  classify: { x: 186, y: 30, w: 96, h: 44 },
  extract: { x: 352, y: 30, w: 96, h: 44 },
  export: { x: 496, y: 30, w: 100, h: 44 },
  loops: {
    classify: { train: { x: 150, y: 128, w: 72, h: 44 }, validate: { x: 236, y: 128, w: 72, h: 44 } },
    extract: { train: { x: 330, y: 128, w: 72, h: 44 }, validate: { x: 416, y: 128, w: 72, h: 44 } },
  },
  queue: (i) => [16, 13 + i * 17],
  lane: (b, i) => [b.x + 10 + i * 17, b.y + 22],
  arrows: [
    ["M46 52 H58", 58, 52, "right"],
    ["M156 52 H184", 184, 52, "right"],
    ["M282 52 H350", 350, 52, "right"],
    ["M448 52 H494", 494, 52, "right"],
    ["M264 76 V126", 264, 126, "down"],
    ["M236 150 H224", 224, 150, "left"],
    ["M204 126 V76", 204, 76, "up"],
    ["M300 126 V104 H360 V76", 360, 76, "up"],
    ["M436 76 V126", 436, 126, "down"],
    ["M416 150 H404", 404, 150, "left"],
    ["M380 126 V76", 380, 76, "up"],
    ["M480 126 V104 H516 V76", 516, 76, "up"],
  ],
  legend: [8, 200],
};

export const pipelineNarrow: PipelineGeometry = {
  w: 320,
  h: 432,
  files: { x: 20, y: 4, w: 150, h: 30 },
  digitize: { x: 20, y: 54, w: 150, h: 44 },
  classify: { x: 20, y: 126, w: 150, h: 44 },
  extract: { x: 20, y: 236, w: 150, h: 44 },
  export: { x: 20, y: 360, w: 150, h: 44 },
  loops: {
    classify: { train: { x: 200, y: 100, w: 96, h: 40 }, validate: { x: 200, y: 156, w: 96, h: 40 } },
    extract: { train: { x: 200, y: 232, w: 96, h: 40 }, validate: { x: 200, y: 288, w: 96, h: 40 } },
  },
  queue: (i) => [30 + i * 24, 12],
  lane: (b, i) => [b.x + 10 + i * 24, b.y + 22],
  arrows: [
    ["M95 36 V52", 95, 52, "down"],
    ["M95 100 V124", 95, 124, "down"],
    ["M172 164 H198", 198, 164, "right"],
    ["M248 154 V142", 248, 142, "up"],
    ["M198 132 H172", 172, 132, "left"],
    ["M248 198 V214 H150 V234", 150, 234, "down"],
    ["M95 172 V234", 95, 234, "down"],
    ["M172 274 H184 V308 H198", 198, 308, "right"],
    ["M248 286 V274", 248, 274, "up"],
    ["M198 250 H172", 172, 250, "left"],
    ["M248 330 V342 H150 V358", 150, 358, "down"],
    ["M95 282 V358", 95, 358, "down"],
  ],
  legend: [8, 426],
};

/** Where a validated token sits inside a validate box. */
export const validateSlot = (b: Box): Point => [b.x + b.w / 2 - 7, b.y + 20];

export const heroLabel =
  "Five files are digitized, classified, extracted and exported. A file with a low-confidence class or field goes to a person to validate, and validated results train the classifier and the extractor. Illustration, not live data.";

function StageBox({ b, label }: { b: Box; label: string }) {
  return (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={6} className={node} />
      <Label x={b.x + 10} y={b.y + 15} anchor="start">
        {label}
      </Label>
    </g>
  );
}

function LoopBoxes({ loop }: { loop: Loop }) {
  const { train, validate } = loop;
  return (
    <g>
      <Tint x={validate.x - 4} y={validate.y - 4} w={validate.w + 8} h={validate.h + 8} human />
      <rect x={train.x} y={train.y} width={train.w} height={train.h} rx={6} className={node} />
      <Label x={train.x + 8} y={train.y + 15} anchor="start">
        train
      </Label>
      <rect
        x={validate.x}
        y={validate.y}
        width={validate.w}
        height={validate.h}
        rx={6}
        strokeDasharray="4 3"
        className={humanBox}
      />
      <Label x={validate.x + 8} y={validate.y + 15} anchor="start" human>
        validate
      </Label>
    </g>
  );
}

/** The static final state: all five files exported, the two checked by a person in the secondary color. */
export const FLAGGED = [1, 3] as const;
function FinalTokens({ g }: { g: PipelineGeometry }) {
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => {
        const [x, y] = g.lane(g.export, i);
        const checked = (FLAGGED as readonly number[]).includes(i);
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={14}
            height={14}
            rx={2}
            className={checked ? "fill-flow-human stroke-flow-human" : "fill-flow-line stroke-flow-line"}
          />
        );
      })}
    </g>
  );
}

type HeroSampleProps = SketchProps & {
  /** Moving file tokens drawn by the client runner. When set, the static final tokens are left out. */
  layer?: ReactNode;
};

function Pipeline({ g, decorative = false, layer }: HeroSampleProps & { g: PipelineGeometry }) {
  return (
    <Frame decorative={decorative} w={g.w} h={g.h} tag="SAMPLE RUN / DOCUMENTS" label={heroLabel}>
      <rect x={g.files.x} y={g.files.y} width={g.files.w} height={g.files.h} rx={4} strokeDasharray="4 3" className="stroke-flow-node-border" />
      <StageBox b={g.digitize} label="digitize" />
      <StageBox b={g.classify} label="classify" />
      <StageBox b={g.extract} label="extract" />
      <StageBox b={g.export} label="export" />
      <LoopBoxes loop={g.loops.classify} />
      <LoopBoxes loop={g.loops.extract} />
      {g.arrows.map(([d, x, y, dir]) => (
        <Arrow key={d} d={d} x={x} y={y} dir={dir} />
      ))}
      <path d={`M${g.legend[0]} ${g.legend[1] - 4} H${g.legend[0] + 16}`} strokeWidth={3} className="stroke-flow-human" />
      <Label x={g.legend[0] + 24} y={g.legend[1]} anchor="start" human>
        a person validates, the model learns
      </Label>
      {layer ?? <FinalTokens g={g} />}
    </Frame>
  );
}

/** Wide layout, 768 px and up. */
export function HeroSampleWide(props: HeroSampleProps = {}) {
  return <Pipeline g={pipelineWide} {...props} />;
}

/** Narrow layout, under 768 px: the same flow, top to bottom, loops on the right. */
export function HeroSampleNarrow(props: HeroSampleProps = {}) {
  return <Pipeline g={pipelineNarrow} {...props} />;
}

/**
 * How I work: six lifecycle stages in a row, each with a gate below it where a pitfall stops,
 * and a return line from monitoring back to understanding: the loop runs once per increment.
 * `active` (optional) highlights one stage, marks the ones before it as passed and dims the
 * other gates. The primary color marks the gates, and the active stage when there is one.
 */
export function LifecycleSketch({
  stages,
  active = null,
  decorative = false,
}: SketchProps & { stages: string[]; active?: number | null }) {
  const w = 720;
  const step = w / stages.length;
  const bw = 92;
  const cx = (i: number) => step * i + step / 2;
  const fade = "transition-opacity duration-base motion-reduce:transition-none";
  return (
    <Frame
      decorative={decorative}
      w={w}
      h={168}
      tag="LIFECYCLE / GATES / ITERATE"
      label={`Automation lifecycle: ${stages.join(", ")}, then back to the start for the next increment. Each stage has a gate that stops a pitfall.`}
    >
      <Arrow d={`M${cx(stages.length - 1)} 44 V20 H${cx(0)} V38`} x={cx(0)} y={42} dir="down" />
      <rect x={w / 2 - 118} y={11} width={236} height={18} rx={3} className="fill-background stroke-none" />
      <Label x={w / 2} y={24}>
        next iteration, next increment
      </Label>
      {stages.map((name, i) => {
        const x = cx(i);
        const on = active === i;
        const passed = active !== null && i < active;
        const dim = active !== null && !on;
        return (
          <g key={name}>
            {on ? <Tint x={x - bw / 2 - 6} y={38} w={bw + 12} h={104} /> : null}
            <rect
              x={x - bw / 2}
              y={44}
              width={bw}
              height={40}
              rx={6}
              className={on ? accentBox : passed ? "fill-flow-node stroke-flow-line" : node}
            />
            <Label x={x} y={68} accent={on}>
              {name}
            </Label>
            {i < stages.length - 1 ? (
              <>
                <Arrow d={`M${x + bw / 2} 64 H${cx(i + 1) - bw / 2 - 2}`} x={cx(i + 1) - bw / 2 - 2} y={64} dir="right" />
                <Port x={x + bw / 2} y={64} accent={passed || on} />
              </>
            ) : null}
            <g opacity={dim ? 0.35 : 1} className={fade}>
              <path d={`M${x} 84 V112`} strokeDasharray="4 3" className="stroke-flow-line" />
              <Port x={x} y={84} />
              <path d={`M${x - 14} 116 H${x + 14}`} strokeWidth={3} className="stroke-flow-highlight" />
              <path d={`M${x - 4} 126 l8 8 M${x + 4} 126 l-8 8`} className="stroke-flow-node-border" />
            </g>
          </g>
        );
      })}
      <path d="M20 160 H36" strokeWidth={3} className="stroke-flow-highlight" />
      <Label x={44} y={164} anchor="start" accent>
        gate: the pitfall stops here
      </Label>
    </Frame>
  );
}
