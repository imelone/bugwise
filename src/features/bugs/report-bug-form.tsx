"use client";

import { useActionState } from "react";
import { reportBug } from "./actions";
import { SEVERITIES, type ReportBugState } from "./bug-report";

const initialState: ReportBugState = { status: "idle" };

const fieldStyles =
  "w-full rounded-md border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-700";

export function ReportBugForm() {
  const [state, formAction, isPending] = useActionState(
    reportBug,
    initialState,
  );

  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : undefined;

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <label htmlFor="title" className="font-medium">
          Title
        </label>
        <input
          id="title"
          name="title"
          defaultValue={values?.title}
          aria-invalid={Boolean(errors.title)}
          aria-describedby="title-error"
          className={fieldStyles}
        />
        <FieldError id="title-error" messages={errors.title} />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="description" className="font-medium">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          defaultValue={values?.description}
          aria-invalid={Boolean(errors.description)}
          aria-describedby="description-error"
          className={fieldStyles}
        />
        <FieldError id="description-error" messages={errors.description} />
      </div>

       <div className="flex flex-col gap-1">
        <label htmlFor="steps-to-reproduce" className="font-medium">
          Steps to reproduce
        </label>
        <textarea
          id="steps-to-reproduce"
          name="steps-to-reproduce"
          rows={5}
          defaultValue={values?.steps}
          aria-invalid={Boolean(errors.steps)}
          aria-describedby="steps-error"
          className={fieldStyles}
        />
        <FieldError id="steps-error" messages={errors.steps} />
      </div>

      <fieldset
        aria-describedby="severity-error"
        className="flex flex-col gap-1"
      >
        <legend className="mb-1 font-medium">Severity</legend>
        <div className="flex flex-wrap gap-4">
          {SEVERITIES.map((severity) => (
            <label key={severity} className="flex items-center gap-2 capitalize">
              <input
                type="radio"
                name="severity"
                value={severity}
                defaultChecked={values?.severity === severity}
              />
              {severity}
            </label>
          ))}
        </div>
        <FieldError id="severity-error" messages={errors.severity} />
      </fieldset>

      <button
        type="submit"
        disabled={isPending}
        className="self-start rounded-md bg-foreground px-4 py-2 font-medium text-background disabled:opacity-50"
      >
        {isPending ? "Checking..." : "Report bug"}
      </button>

      <p role="status">
        {state.status === "success" &&
          `"${state.report.title}" is valid. Saving reports is not available yet.`}
      </p>
    </form>
  );
}

type FieldErrorProps = {
  id: string;
  messages?: string[];
};

function FieldError({ id, messages }: FieldErrorProps) {
  return (
    <p id={id} className="text-sm text-red-600 dark:text-red-400">
      {messages?.[0]}
    </p>
  );
}
