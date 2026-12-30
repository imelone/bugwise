import { getBugs } from "./queries";
import Link from "next/link";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export async function BugList() {
  const bugs = await getBugs();

  if (bugs.length === 0) {
    return <p>No bugs reported yet.</p>;
  }

  return (
    <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
      {bugs.map((bug) => (
          <li key={bug.id} className="flex items-center justify-between gap-4 py-4">
        <Link   href={`/bugs/${bug.id}`} className="font-medium hover:underline">
      
          <div>
            <p className="font-medium">{bug.title}</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {dateFormatter.format(bug.createdAt)}
            </p>
          </div>
          <span className="rounded-full border border-zinc-300 px-3 py-1 text-sm capitalize dark:border-zinc-700">
            {bug.severity}
          </span>
          </Link>
        </li>
        
      ))}
    </ul>
  );
}
