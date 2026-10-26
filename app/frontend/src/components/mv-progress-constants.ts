export const MV_VALIDATE_MESSAGES = [
  "Loading example queries for this metric view group…",
  "Checking whether the optimizer rewrites queries to use the metric view…",
  "Comparing row counts between original queries and the metric view…",
] as const;

export const MV_FINALIZE_MESSAGES = [
  "Recording finalization and updating workflow state…",
] as const;

export const MV_PROGRESS_DEFAULT_FOOTER =
  "Phases above are illustrative when the server does not stream status.";
