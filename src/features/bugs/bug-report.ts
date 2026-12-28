import { z } from "zod";

export const SEVERITIES = ["low", "medium", "high", "critical"] as const;

export const bugReportSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters")
    .max(120, "Title must be at most 120 characters"),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters"),
    steps : z
    .string()
    .trim()
    .min(10, "Steps must be at least 10 characters"),
  severity: z.enum(SEVERITIES, "Select a severity"),
});

export type BugReport = z.infer<typeof bugReportSchema>;

type BugReportField = keyof BugReport;

export type ReportBugState =
  | { status: "idle" }
  | {
      status: "error";
      errors: Partial<Record<BugReportField, string[]>>;
      values: Record<BugReportField, string>;
    }
  | { status: "success"; report: BugReport };
