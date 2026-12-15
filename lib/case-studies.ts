/**
 * Case studies, written from Moris's fact sheets (the sheets themselves are never committed).
 *
 * Publishing gate: a study with `approved: false` is built only on Vercel preview deployments
 * (VERCEL_ENV=preview) or locally with SHOW_UNAPPROVED=1. Production never includes it.
 * Moris sets `approved: true` after sign-off.
 *
 * Every number carries a source tag. "[needed]" marks a missing fact and "[confirm]" marks a
 * status that is waiting on sign-off; both are listed in the pull request.
 */

export type Source = "measured" | "measured by the business" | "estimated" | "qualitative";

export type Outcome = { text: string; source?: Source };

export type Variant = {
  name: string;
  matching: string;
  decisions: string[];
  outcomes: Outcome[];
  status: string;
};

export type FlowStep = { step: string; detail: string };

export type CaseStudy = {
  slug: string;
  approved: boolean;
  title: string;
  /** One line for the card. */
  summary: string;
  /** Who the work was for, generalised. */
  setting: string;
  kind: "Employer project" | "Personal project";
  status: string;
  period: string;
  context: string[];
  role: string[];
  approach: string[];
  decisions: string[];
  exceptions: string[];
  /** Only for studies with more than one variant. */
  variants?: { intro: string; items: Variant[] };
  stack: string[];
  outcomes: Outcome[];
  /**
   * 5 to 7 steps, synthetic labels only. `detail` is shown under the diagram for the active step
   * and is drawn from the study text above; it must not add facts the study does not state.
   */
  flow: FlowStep[];
};

export const showUnapproved =
  process.env.VERCEL_ENV === "preview" || process.env.SHOW_UNAPPROVED === "1";

export const caseStudies: CaseStudy[] = [
  {
    slug: "medical-claims-document-processing",
    approved: false,
    title: "Medical claims document processing",
    summary:
      "A UiPath Document Understanding pipeline that classifies, splits and reads claim documents uploaded through a claims portal.",
    setting: "A financial services group's claims team",
    kind: "Employer project",
    status: "Deployed to a production environment, in business testing.",
    period: "2026: production environment from October, business testing from November. Start date [needed].",
    context: [
      "Claim documents such as invoices, discharge summaries, pre-authorisations and letters of undertaking were vetted by hand. [needed: the manual steps and the volumes involved]",
    ],
    role: [
      "Sole engineer on the automation and document AI track. A separate engineer built the claims portal and its backend.",
      "I designed and built the UiPath process, the document models (taxonomy, labelling, training and versioning), the exception handling, and the development, test and production environments.",
    ],
    approach: [
      "The portal calls an API trigger, which starts one unattended UiPath job per uploaded file.",
      "The job digitises the file, classifies and splits it into documents, and extracts fields with trained document models.",
      "Results are written to PostgreSQL and the portal is told the outcome through a callback.",
    ],
    decisions: [
      "Asynchronous polling instead of fire-and-forget, so the portal always gets a definite outcome.",
      "No automatic retries yet, because the inserts are not idempotent and a retry would duplicate rows.",
      "One shared model project, versioned per release.",
      "Day-first date parsing, after testing found swapped day and month values.",
    ],
    exceptions: [
      "Status codes for documents that are not in English, too large, mismatched or unidentified.",
      "A failure in one document segment does not stop the rest of the job.",
      "Failed callbacks go to a dead-letter table, and initialisation failures fault the job visibly.",
      "Low-confidence fields are flagged for human review.",
    ],
    stack: [
      "UiPath Studio",
      "UiPath Orchestrator (API triggers)",
      "UiPath Document Understanding",
      "PostgreSQL",
      "REST callbacks",
      "Git",
    ],
    outcomes: [
      { text: "More than 150 production test jobs, all completed successfully.", source: "measured" },
      { text: "Median processing time under a minute per file.", source: "measured" },
      { text: "Median end-to-end time per claim about 3 minutes, mostly spent queueing for a single robot.", source: "measured" },
      { text: "Business testing: 2 to 8 minutes per claim; extraction failed in about 1 in 8 timed test cases.", source: "measured by the business" },
      { text: "On evaluation sets: field extraction 91% to 99% depending on document type, classification about 98%, splitting about 99%.", source: "measured" },
    ],
    flow: [
      { step: "Claim file uploaded", detail: "A claim file comes in through the claims portal, which a separate engineer built." },
      { step: "API trigger starts a robot", detail: "The portal calls an API trigger, which starts one unattended UiPath job per uploaded file." },
      { step: "Language and page checks", detail: "Documents that are not in English, too large, mismatched or unidentified get their own status codes instead of failing silently." },
      { step: "Digitise, classify and split", detail: "The job digitises the file, then classifies it and splits it into separate documents." },
      { step: "Extract fields", detail: "Trained document models read the fields. Low-confidence fields are flagged for human review." },
      { step: "Write results", detail: "Results go to PostgreSQL. A failure in one document segment does not stop the rest of the job." },
      { step: "Portal reads the outcome", detail: "The portal is told the outcome through a callback. Failed callbacks go to a dead-letter table." },
    ],
  },
  {
    slug: "daily-payments-reconciliation",
    approved: false,
    title: "Daily payments reconciliation",
    summary:
      "Two Python reconciliations, one for outbound payments and one for incoming payments, each with a matching strategy that fits what its data can prove.",
    setting: "A financial services group's finance and operations teams",
    kind: "Employer project",
    status: "Both variants run daily [confirm]. Formal sign-off is pending.",
    period: "2026. Outbound variant started [needed: April or May]; incoming variant running since September.",
    context: [
      "Operations staff reconciled payments by hand every day in spreadsheets, matching internal records against bank and mobile money statements.",
      "One process covers outbound payment instructions in two currencies. The other covers incoming payments from two mobile money channels and one bank.",
      "[needed: the manual time each process took before]",
    ],
    role: [
      "Sole engineer on both. I designed and built the matching engines, database schemas, ingestion, reports and alerting.",
      "On the outbound variant the process owner confirmed the business rules, which I encoded. On the incoming variant a business project manager and a QA lead ran user acceptance testing.",
    ],
    approach: [
      "A scheduled Python job collects statement files from a shared mailbox and the day's records from the data warehouse, cleans both and stores them in SQL Server.",
      "Matching runs in the database, and the results go out as Excel reports and email summaries on SharePoint.",
    ],
    decisions: [
      "Every unmatched item stays visible: it carries forward or goes to an exception report, never silently drops.",
      "Database state is the audit trail for every match and decision.",
    ],
    exceptions: [
      "Unmatched items are reported the same day.",
      "Any run failure sends an email alert.",
    ],
    variants: {
      intro:
        "The two variants match differently because their data differs. Outbound instant payments often come back from the bank without a usable reference, so that engine needs a fallback. Incoming payments carry a reference, and anything posted automatically must be right, so that engine matches on the reference alone and leaves the rest to people.",
      items: [
        {
          name: "Outbound payment instructions",
          matching:
            "Two layers. First on transaction reference; where an instant-payment narration has no reference, on customer number and amount within a settlement window.",
          decisions: [
            "Unmatched items carry forward and are flagged as aged after a set number of business days.",
            "Aged items, late settlements and possible duplicate payments each get their own report sheet.",
            "Staff record their decisions in a template that the system reads back and logs.",
            "Email alerts on run failure were added after one failure went unnoticed.",
          ],
          outcomes: [
            { text: "Hundreds of thousands of bank statement rows ingested.", source: "measured" },
            {
              text: "A narration parser update matched about 1,200 more settlements to a customer. It was tested on about 42,000 narrations without changing any existing match.",
              source: "measured",
            },
          ],
          status: "In production [confirm]. Formal sign-off pending.",
        },
        {
          name: "Incoming payments",
          matching: "Reference only, in a single pass, so nothing is silently retried or guessed.",
          decisions: [
            "A per-channel guard holds records back when that channel's statement has not arrived.",
            "Bank payments without a customer number get read-only suggestions for a person to check. They are never posted automatically.",
            "New extraction rules are added only as tested fallbacks.",
          ],
          outcomes: [
            {
              text: "Example days: about 2,000 to 2,300 mobile money payments and about 190 to 410 bank credits a day.",
              source: "measured",
            },
            { text: "Mobile money match rate about 98%.", source: "measured" },
            {
              text: "Bank first-day match rate 30% to 43%. Every automatically posted record matches; the rest are posted manually the next day.",
              source: "measured",
            },
            { text: "Customer numbers read correctly in over 99% of matched rows (496 of 499).", source: "measured" },
          ],
          status: "Running daily since September 2026 [confirm]. User acceptance testing completed in November 2026; go-live sign-off pending.",
        },
      ],
    },
    stack: [
      "Python",
      "SQL Server",
      "PostgreSQL",
      "Microsoft Graph API",
      "SharePoint",
      "Excel (openpyxl)",
      "Windows Task Scheduler",
      "Git",
    ],
    outcomes: [],
    flow: [
      { step: "Statements arrive by email", detail: "A scheduled Python job collects statement files from a shared mailbox." },
      { step: "Ingest and skip duplicates", detail: "Files are cleaned and stored in SQL Server, and a file that was already loaded is skipped." },
      { step: "Load the day's records", detail: "The day's records come from the data warehouse and are cleaned the same way." },
      { step: "Check every channel arrived", detail: "On the incoming variant, a per-channel guard holds records back when that channel's statement has not arrived." },
      { step: "Match, with fallback where allowed", detail: "Matching runs in the database. Outbound payments fall back to customer number and amount; incoming payments match on reference only." },
      { step: "Publish reports and alerts", detail: "Results go out as Excel reports and email summaries on SharePoint. Any run failure sends an email alert." },
      { step: "Team resolves exceptions", detail: "Unmatched items are reported the same day and stay visible until a person resolves them." },
    ],
  },
  {
    slug: "taking-over-a-live-bank-reconciliation-system",
    approved: false,
    title: "Taking over a live bank reconciliation system",
    summary:
      "Inheriting a running reconciliation system, learning it from its code, fixing its outages and balance logic, and starting a consolidated report.",
    setting: "A financial services group's finance team",
    kind: "Employer project",
    status: "Live [confirm]. Balance fixes confirmed in production in November 2026; the consolidated report is partly built.",
    period: "Took over in mid-2026.",
    context: [
      "Reconcilers match cashbook balances against bank statements every day, for each bank account in scope.",
      "A system automating this was already running when I took it over in mid-2026. I learned the system from its code.",
      "[needed: submissions per day and manual hours per day, from the process owner]",
    ],
    role: [
      "Sole engineer after the takeover. I diagnosed and fixed production outages, corrected the balance logic, and designed and built the first phases of a consolidated report.",
    ],
    approach: [
      "Reconcilers upload a bank statement through a low-code app. A workflow files it and queues a job.",
      "A scheduled Python engine picks up the job, pulls cashbook and ledger data from an ERP and a legacy ledger, matches transactions, and writes an Excel report and an email summary.",
      "Status lists track each submission from upload to completion.",
    ],
    decisions: [
      "I corrected each ledger's balance window separately, because the two systems treat year-end differently and one rule counted balances twice.",
      "Fixes were kept small and targeted to limit risk in a live system.",
      "I wrote standalone tests for each dependency instead of running the live job.",
    ],
    exceptions: [
      "Unmatched items carry forward as outstanding.",
      "Manual clears from earlier runs are reapplied.",
      "Known edge cases go to manual review.",
    ],
    stack: [
      "Power Apps",
      "Power Automate",
      "SharePoint",
      "Python",
      "SQL Server",
      "Oracle",
      "Microsoft Graph",
      "Windows Task Scheduler",
    ],
    outcomes: [
      { text: "Balance double counting found and fixed in most legacy-linked accounts (26 of 29).", source: "measured" },
      { text: "After the fix, a test account reconciled to the cent.", source: "measured" },
      { text: "Consolidated report: first phases built; in testing about half of the accounts in scope had data available.", source: "measured" },
    ],
    flow: [
      { step: "Statement uploaded", detail: "Reconcilers upload a bank statement through a low-code app." },
      { step: "Filed and job queued", detail: "A workflow files the statement and queues a job. Status lists track each submission." },
      { step: "Scheduler picks up the job", detail: "A scheduled Python engine picks up the queued job." },
      { step: "Pull cashbook and ledger balances", detail: "It pulls cashbook and ledger data from an ERP and a legacy ledger, each with its own balance window." },
      { step: "Match transactions", detail: "Transactions are matched, and manual clears from earlier runs are reapplied." },
      { step: "Flag outstanding items", detail: "Unmatched items carry forward as outstanding. Known edge cases go to manual review." },
      { step: "Report sent, status updated", detail: "The engine writes an Excel report and an email summary, and the submission's status is updated." },
    ],
  },
  {
    slug: "operational-reporting-and-data-engineering",
    approved: false,
    title: "Operational reporting and data engineering",
    summary:
      "SQL datasets, a Power BI semantic model and Power Platform components that put a homebuilder's models, sales and parts usage in one place.",
    setting: "A residential construction company",
    kind: "Employer project",
    status: "Enhancements implemented during the engagement [confirm: production status of each].",
    period: "[confirm: engagement dates]",
    context: [
      "The company wanted clearer visibility of operational data across its homebuilding process. Reporting drew on large transactional datasets in SQL Server, brought together in Power BI across sales, construction, model offerings, parts usage and operational metrics.",
      "Model records did not agree between the sales and takeoff systems. Discontinued models dropped out of current offerings, so reports showed misleading zero sales, and it was hard to see which model and elevation combinations had never sold.",
      "Decisions about parts had to be cross-checked against purchase orders and takeoff records.",
      "[needed: the manual reporting effort before, the process owners and the data volumes]",
    ],
    role: [
      "I wrote the SQL transformations, improved the Power BI semantic model, wrote DAX measures, enhanced the reports, and built Power Platform components for embedded interaction and workflow. [needed: team structure]",
    ],
    approach: [
      "SQL Server was the main data source. SQL queries and common table expressions prepared the reporting datasets.",
      "Power BI read those datasets through purpose-built tables and measures.",
      "Power Apps and Power Automate cloud flows added embedded interaction and workflow on top of the reports.",
    ],
    decisions: [
      "Combine current and historical model records, so discontinued models no longer vanish from reports.",
      "Keep model and elevation reporting logic separate from general sales reporting.",
      "Build zero-safe datasets from the complete set of offering combinations with left joins, so a combination with no sales still shows up.",
      "Use dedicated detail datasets for Power BI drillthrough.",
      "Filter and aggregate in SQL to keep the datasets small and simple.",
    ],
    exceptions: [
      "Null values, unmatched model records, missing sales and differences between source systems are handled in SQL before the data reaches Power BI.",
    ],
    stack: [
      "Microsoft SQL Server",
      "T-SQL",
      "Power BI",
      "DAX",
      "Power Query",
      "Power Apps",
      "Power Automate",
    ],
    outcomes: [
      { text: "Discontinued and unsold models became visible in reporting.", source: "qualitative" },
      { text: "Model coverage differences between the source systems were corrected.", source: "qualitative" },
      { text: "Zero-sales reporting now works at model and elevation level.", source: "qualitative" },
      { text: "Parts reporting gained drillthrough into active takeoff usage.", source: "qualitative" },
      { text: "Construction starts became easier to see by location and date.", source: "qualitative" },
    ],
    flow: [
      { step: "Extract operational data", detail: "SQL Server is the main source, with large transactional datasets across sales, construction, model offerings and parts usage." },
      { step: "Transform and reconcile in SQL", detail: "SQL queries combine current and historical model records and handle nulls, unmatched records and differences between source systems." },
      { step: "Build datasets at the right grain", detail: "Zero-safe datasets start from every offering combination, so a combination with no sales still shows up." },
      { step: "Load into Power BI", detail: "Power BI reads the prepared datasets through purpose-built tables." },
      { step: "Apply relationships and DAX measures", detail: "The semantic model relates the tables, and DAX measures do the calculations." },
      { step: "Present interactive reports", detail: "Reports show models, sales and parts usage, with Power Apps and Power Automate adding interaction and workflow." },
      { step: "Drill through to the records", detail: "Dedicated detail datasets support drillthrough, for example into active takeoff usage for parts." },
    ],
  },
  {
    slug: "winjo",
    approved: false,
    title: "Winjo: football jackpot decision support",
    summary:
      "A personal web app that reads pasted jackpot coupons, prices each game from market odds, and locks its suggestions before kickoff.",
    setting: "Personal project",
    kind: "Personal project",
    status: "Private beta, not open to the public, payments not built.",
    period: "Started in 2026.",
    context: [
      "A jackpot coupon has 13 to 17 games. Choosing lines means reading the coupon, comparing odds game by game, and later checking results and payouts by hand.",
      "Winjo is decision support, not a tipping service: it shows at most seven combinations and makes no winning claims.",
    ],
    role: ["Solo owner. I set the product rules and every key decision, and reviewed and merged each release."],
    approach: [
      "Users paste a coupon from a bookmaker page. The app parses the games and matches each one to a sports data API.",
      "A scheduled job collects odds, removes the bookmaker margin, and locks predictions and suggested lines when entries close.",
      "Results and payouts entered after the games score the locked lines in a track record.",
    ],
    decisions: [
      "Paste, not scrape: a bookmaker's terms forbid automated collection, so the user pastes the coupon instead.",
      "Lock before kickoff: predictions and lines are frozen at entry close, so the track record cannot be changed after the fact.",
      "At most seven combinations and no winning claims, because the product is positioned as decision support.",
    ],
    exceptions: [
      "A misread paste is shown for review before anything is saved.",
      "Games without API odds use prices typed in from the coupon.",
      "Results can be corrected by hand, and unknown bonus prizes use averages from past rounds, labelled provisional.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GitHub Actions",
      "Vercel",
    ],
    outcomes: [
      { text: "248 backend and 121 frontend automated tests (December 2026).", source: "measured" },
      { text: "M-Pesa is planned as a payment method. Payments are not built yet." },
    ],
    flow: [
      { step: "Paste the coupon", detail: "Users paste a coupon from a bookmaker page. Pasting, not scraping, respects the bookmaker's terms." },
      { step: "Review the parsed games", detail: "A misread paste is shown for review before anything is saved." },
      { step: "Match games to the sports data API", detail: "Each parsed game is matched to a sports data API." },
      { step: "Collect odds, remove the margin", detail: "A scheduled job collects odds and removes the bookmaker margin. Games without API odds use prices typed in from the coupon." },
      { step: "Suggest lines", detail: "The app suggests at most seven combinations and makes no winning claims." },
      { step: "Lock at entry close", detail: "Predictions and lines are frozen when entries close, so the track record cannot be changed afterwards." },
      { step: "Score locked lines against results", detail: "Results and payouts entered after the games score the locked lines in a track record." },
    ],
  },
];

/** One sentence shown after the case studies. Gated like a study. */
export const smallerAutomationsNote = {
  approved: false,
  text: "Among my smaller automations is a daily export of customer-experience reports from a contact-centre platform to a data team's shared folder.",
};

export function visibleCaseStudies(): CaseStudy[] {
  return caseStudies.filter((s) => s.approved || showUnapproved);
}

export function visibleSmallerAutomationsNote(): string | null {
  return smallerAutomationsNote.approved || showUnapproved ? smallerAutomationsNote.text : null;
}

/** Matches "[needed]", "[needed: ...]" and "[confirm]" / "[confirm: ...]". */
export const MARKER = /\s*\[(?:needed|confirm)(?::[^\]]*)?\]/g;

/**
 * Markers are for review only. On preview builds they show as written; anywhere else they are
 * stripped (and scripts/check-case-study-markers.mjs fails the build if an approved study has one).
 */
export function clean(text: string): string {
  return showUnapproved ? text : text.replace(MARKER, "").trim();
}

/** clean() over a list, dropping entries that were only a marker. */
export function cleanList(items: string[]): string[] {
  return items.map(clean).filter((t) => t.length > 0);
}
