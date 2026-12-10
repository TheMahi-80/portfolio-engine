/**
 * Validates a raw config and turns Zod issues into plain-English messages
 * that name the exact field. Shared by the Next build (load-config.ts) and
 * `npm run sync` (scripts/sync.ts).
 */
import type { z } from "zod";
import { siteConfigSchema, type ResolvedConfig } from "@/core/lib/schema";

type Issue = z.core.$ZodIssue;

export class ConfigError extends Error {
  constructor(readonly problems: string[]) {
    super(formatProblems(problems));
    this.name = "ConfigError";
  }
}

export function validateConfig(raw: unknown): ResolvedConfig {
  const result = siteConfigSchema.safeParse(raw, { error: describeIssue });
  if (!result.success) {
    throw new ConfigError(flattenIssues(result.error.issues).map(formatIssue));
  }
  return result.data;
}

/* ------------------------------------------------------------------------ */

/** "chambers.0.serialPhone" → "chambers[0].serialPhone" */
export function formatPath(path: readonly PropertyKey[]): string {
  return path
    .map((part, i) => (typeof part === "number" ? `[${part}]` : i === 0 ? String(part) : `.${String(part)}`))
    .join("");
}

function typeName(value: unknown): string {
  if (value === undefined) return "nothing";
  if (value === null) return "null";
  if (Array.isArray(value)) return "a list [...]";
  if (typeof value === "string") return `the text "${value}"`;
  if (typeof value === "object") return "an object { ... }";
  return `${typeof value} ${String(value)}`;
}

const EXPECTED: Record<string, string> = {
  string: 'text in quotes, e.g. "Hello"',
  number: "a number without quotes, e.g. 12",
  boolean: "true or false (no quotes)",
  array: "a list in square brackets, e.g. [ ... ]",
  object: "an object in curly braces, e.g. { ... }",
};

/**
 * Message for issues the schema doesn't word itself. Schema-level messages
 * take priority over this, so field-specific hints always win.
 */
function describeIssue(issue: z.core.$ZodRawIssue): string | undefined {
  switch (issue.code) {
    case "invalid_type": {
      if (issue.input === undefined) return "This field is required but missing.";
      const expected = EXPECTED[issue.expected] ?? issue.expected;
      return `Expected ${expected}, but found ${typeName(issue.input)}.`;
    }
    case "unrecognized_keys":
      return `Unknown field${issue.keys.length > 1 ? "s" : ""} ${issue.keys
        .map((k) => `"${k}"`)
        .join(", ")}. Check the spelling. Field names are case-sensitive.`;
    case "invalid_value":
      return `Must be one of: ${issue.values.map((v) => JSON.stringify(v)).join(", ")}. Found ${typeName(issue.input)}.`;
    case "too_small":
      if (issue.origin === "array") return `Needs at least ${String(issue.minimum)} item(s).`;
      if (issue.origin === "string") return "This field is empty.";
      return `Must be at least ${String(issue.minimum)}.`;
    case "invalid_key":
      return `Unknown key ${typeName(issue.input)}. Check the spelling against src/core/i18n/strings.ts.`;
    case "too_big":
      return `Must be at most ${String(issue.maximum)}.`;
    default:
      return undefined;
  }
}

/**
 * A union (string | {en, bn}) reports one issue per branch. Keep only the
 * branch that matches what the user actually wrote, so they see
 * "The English text (en) is empty", not two unrelated complaints.
 */
function flattenIssues(issues: readonly Issue[], prefix: readonly PropertyKey[] = []): Issue[] {
  return issues.flatMap((issue): Issue[] => {
    const path = [...prefix, ...issue.path];
    if (issue.code !== "invalid_union" || !("errors" in issue) || issue.errors.length === 0) {
      return [{ ...issue, path }];
    }
    const relevant = issue.errors.filter(
      (branch) => !(branch.length === 1 && branch[0]?.code === "invalid_type" && branch[0].path.length === 0),
    );
    const chosen = relevant.length === 1 ? relevant[0] : undefined;
    return chosen ? flattenIssues(chosen, path) : [{ ...issue, path }];
  });
}

function formatIssue(issue: Issue): string {
  const where = issue.path.length ? formatPath(issue.path) : "(top level)";
  const message =
    issue.code === "invalid_union"
      ? 'Write either text in quotes ("...") or { en: "...", bn: "..." }.'
      : issue.message;
  return `${where}\n     ${message}`;
}

function formatProblems(problems: string[]): string {
  const list = problems.map((p, i) => `  ${i + 1}. ${p}`).join("\n\n");
  return [
    "",
    `client/site.config.ts has ${problems.length} problem${problems.length === 1 ? "" : "s"}:`,
    "",
    list,
    "",
    "Every field is explained in docs/CONFIG_REFERENCE.md.",
    "",
  ].join("\n");
}
