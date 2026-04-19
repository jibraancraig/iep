"use client";

import type { GeneratedGoal } from "@/lib/types";

type Props = {
  result: GeneratedGoal | null;
  copyFeedback: string | null;
  onCopyAll: () => void;
  onCopyAnnualGoal: () => void;
  onPrint: () => void;
};

export default function GoalOutput({
  result,
  copyFeedback,
  onCopyAll,
  onCopyAnnualGoal,
  onPrint
}: Props) {
  return (
    <section className="rounded-2xl border bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">IEP Goal Draft</h2>
          <p className="text-sm text-slate-600">
            Written using best practices for measurable accuracy-based goals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCopyAll}
            disabled={!result}
            className={`rounded-md border px-3 py-1.5 text-sm font-medium shadow-sm
                ${result
                  ? "text-slate-700 hover:bg-slate-50"
                  : "text-slate-400 opacity-40"}
              `}
              
          >
            Copy All
          </button>
          <button
            type="button"
            onClick={onCopyAnnualGoal}
            disabled={!result}
            className={`rounded-md border px-3 py-1.5 text-sm font-medium shadow-sm
                ${result
                  ? "text-slate-700 hover:bg-slate-50"
                  : "text-slate-400 opacity-40"}
              `}
          >
            Copy Annual Goal
          </button>
          <button
            type="button"
            onClick={onPrint}
            disabled={!result}
            className={`rounded-md border px-3 py-1.5 text-sm font-medium shadow-sm
                ${result
                  ? "text-slate-700 hover:bg-slate-50"
                  : "text-slate-400 opacity-40"}
              `}
          >
            Print
          </button>
        </div>
      </div>

      {copyFeedback && (
        <p className="mb-3 text-sm text-slate-600" role="status">
          {copyFeedback}
        </p>
      )}

      {result ? (
        
        <div className="space-y-5">
            <p className="text-sm text-emerald-600 mt-1">
    ✓ Draft generated successfully
  </p>
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-semibold text-slate-900">Annual Goal</h3>
            <p className="mt-2 text-sm text-slate-800">{result.annualGoal}</p>
          </div>

          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-semibold text-slate-900">Short-Term Objectives</h3>
            <ol className="mt-2 list-decimal pl-5 text-sm space-y-2 text-slate-800">
              {result.objectives.map((obj, i) => (
                <li key={i}>{obj}</li>
              ))}
            </ol>
          </div>

          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-semibold text-slate-900">Progress Monitoring</h3>
            <p className="mt-2 text-sm text-slate-800">{result.progressMonitoring}</p>
          </div>

          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-semibold text-slate-900">Parent-Friendly Summary</h3>
            <p className="mt-2 text-sm text-slate-800">{result.parentFriendly}</p>
          </div>
        </div>
      ) : (
        <p className="text-sm text-slate-600">Your <strong>IEP goal draft</strong> will appear here once generated.</p>
      )}
    </section>
  );
}

