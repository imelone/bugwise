import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getBug} from "@/features/bugs/queries";

type BugPageProps = { params: Promise<{ id: string }> };

export default function BugPage({ params }: BugPageProps) {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <Suspense fallback={<p>Loading bug...</p>}>
        <BugDetail params={params} />
      </Suspense>
    </main>
  );
}

async function BugDetail({ params }: BugPageProps) {
  const { id } = await params;       
  const bug = await getBug(id);     

  if (!bug) notFound();             

 return (
    <article className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold tracking-tight">{bug.title}</h1>
      <section>
        <h2 className="font-semibold">Description</h2>
        <p className="whitespace-pre-line">{bug.description}</p>
      </section>
      <section>
        <h2 className="font-semibold">Steps to reproduce</h2>
        <p className="whitespace-pre-line">{bug.steps}</p>
      </section>
      <section>
        <h2 className="font-semibold">Severity</h2>
        <p className="whitespace-pre-line">{bug.severity}</p>
      </section>
    </article>
  );
}
