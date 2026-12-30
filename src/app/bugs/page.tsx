import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BugList } from "@/features/bugs/bug-list";

export const metadata: Metadata = {
  title: "Bugs | Bugwise",
};

export default function BugsPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Bugs</h1>
        <Link
          href="/bugs/new"
          className="rounded-md bg-foreground px-4 py-2 font-medium text-background"
        >
          Report a bug
        </Link>
      </div>
      <Suspense fallback={<p>Loading bugs...</p>}>
        <BugList />
      </Suspense>
    </main>
  );
}
