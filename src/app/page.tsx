import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col items-start gap-6 px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Bugwise</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        Report, organize and triage bugs faster.
      </p>
      <Link
        href="/bugs/new"
        className="rounded-md bg-foreground px-4 py-2 font-medium text-background"
      >
        Report a bug
      </Link>
    </main>
  );
}
