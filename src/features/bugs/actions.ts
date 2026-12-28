"use server";

import { z } from "zod";
import { bugReportSchema, type ReportBugState } from "./bug-report";

function getText(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function reportBug(
  _previousState: ReportBugState,
  formData: FormData,
): Promise<ReportBugState> {
  const values = {
    title: getText(formData, "title"),
    description: getText(formData, "description"),
    steps: getText(formData, "steps-to-reproduce"),
    severity: getText(formData, "severity"),
  };

  const result = bugReportSchema.safeParse(values);

  if (!result.success) {
    return {
      status: "error",
      errors: z.flattenError(result.error).fieldErrors,
      values,
    };
  }

  // TODO: persist the report once the database is in place.
  return { status: "success", report: result.data };
}
