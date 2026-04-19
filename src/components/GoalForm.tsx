"use client";

import type { Domain, Skill, Timeframe, MeasurementMethod } from "@/lib/types";

type Option<T extends string> = { value: T; label: string };

type Props = {
  domain: Domain;
  setDomain: (v: Domain) => void;

  skill: Skill;
  setSkill: (v: Skill) => void;

  baseline: string;
  setBaseline: (v: string) => void;

  target: string;
  setTarget: (v: string) => void;

  timeframe: Timeframe;
  setTimeframe: (v: Timeframe) => void;

  measurementMethod: MeasurementMethod;
  setMeasurementMethod: (v: MeasurementMethod) => void;

  domains: Option<Domain>[];
  skillsForDomain: Option<Skill>[];
  timeframes: Option<Timeframe>[];
  measurementMethods: Option<MeasurementMethod>[];

  onSubmit: (e: React.FormEvent) => void;
  canSubmit: boolean;
  error: string | null;
};

export default function GoalForm({
  domain,
  setDomain,
  skill,
  setSkill,
  baseline,
  setBaseline,
  target,
  setTarget,
  timeframe,
  setTimeframe,
  measurementMethod,
  setMeasurementMethod,
  domains,
  skillsForDomain,
  timeframes,
  measurementMethods,
  onSubmit,
  canSubmit,
  error
}: Props) {
  return (
    <section className="rounded-2xl border bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-base font-semibold">Step 1: Enter Student Goal Information</h2>
        <p className="text-sm text-slate-600">
          Choose a domain and skill, then enter baseline and target accuracy.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Domain
            </label>
            <select
              value={domain}
              onChange={(e) => setDomain(e.target.value as Domain)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-[rgb(70,16,135)] focus:ring-offset-2"
            >
              {domains.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Skill
            </label>
            <select
              value={skill}
              onChange={(e) => setSkill(e.target.value as Skill)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-[rgb(70,16,135)] focus:ring-offset-2"
            >
              {skillsForDomain.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Baseline accuracy (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              value={baseline}
              onChange={(e) => setBaseline(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-[rgb(70,16,135)] focus:ring-offset-2"
              placeholder="e.g. 45"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Target accuracy (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-[rgb(70,16,135)] focus:ring-offset-2"
              placeholder="e.g. 80"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Timeframe
            </label>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value as Timeframe)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-[rgb(70,16,135)] focus:ring-offset-2"
            >
              {timeframes.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Measurement method
            </label>
            <select
              value={measurementMethod}
              onChange={(e) => setMeasurementMethod(e.target.value as MeasurementMethod)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-[rgb(70,16,135)] focus:ring-offset-2"
            >
              {measurementMethods.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-900">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full rounded-xl bg-[rgb(70,16,135)] px-4 py-2.5 font-medium text-white shadow-sm hover:bg-[rgb(56,13,108)] focus:outline-none focus:ring-2 focus:ring-[rgb(70,16,135)] focus:ring-offset-2 disabled:opacity-40"
        >
          Generate IEP Goal Draft
        </button>
      </form>
    </section>
  );
}

