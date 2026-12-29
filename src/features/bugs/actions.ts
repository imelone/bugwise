"use server";
import { prisma } from "@/lib/prisma";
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

 await prisma.bug.create({ data: { title: result.data.title ,description:result.data.description, steps: result.data.steps, severity:result.data.severity} });
  return { status: "success", report: result.data };
}
