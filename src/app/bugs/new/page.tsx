import type { Metadata } from "next";
import { ReportBugForm } from "@/features/bugs/report-bug-form";

export const metadata: Metadata = {
  title: "Report a bug | Bugwise",
};

export default function NewBugPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">
        Report a bug
      </h1>
      <ReportBugForm />
    </main>
  );
}
