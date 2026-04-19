"use client";

import { useCallback, useMemo, useState } from "react";

import AccessGate from "@/components/AccessGate";
import GoalForm from "@/components/GoalForm";
import GoalOutput from "@/components/GoalOutput";

import {
  DOMAINS,
  SKILLS_BY_DOMAIN,
  TIMEFRAMES,
  MEASUREMENT_METHODS
} from "@/lib/constants";

import { generateGoal } from "@/lib/generator";
import type {
  Domain,
  Skill,
  Timeframe,
  MeasurementMethod,
  GeneratedGoal
} from "@/lib/types";

/* ---------------- helper ---------------- */

function formatFullOutput(result: GeneratedGoal): string {
  return [
    "ANNUAL GOAL",
    result.annualGoal,
    "",
    "SHORT-TERM OBJECTIVES",
    `1. ${result.objectives[0]}`,
    `2. ${result.objectives[1]}`,
    `3. ${result.objectives[2]}`,
    "",
    "PROGRESS MONITORING",
    result.progressMonitoring,
    "",
    "PARENT-FRIENDLY SUMMARY",
    result.parentFriendly
  ].join("\n");
}

/* ---------------- page ---------------- */

export default function Home() {
  /* 🔒 ACCESS STATE — MUST ALWAYS RUN */
  const [unlocked, setUnlocked] = useState(false);

  /* 🧠 FORM STATE — MUST ALWAYS RUN */
  const [domain, setDomain] = useState<Domain>("reading");
  const [skill, setSkill] = useState<Skill>("comprehension");
  const [baseline, setBaseline] = useState("45");
  const [target, setTarget] = useState("80");
  const [timeframe, setTimeframe] = useState<Timeframe>("iep-year");
  const [measurementMethod, setMeasurementMethod] =
    useState<MeasurementMethod>("cbm");

  /* 📄 OUTPUT STATE */
  const [result, setResult] = useState<GeneratedGoal | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  /* 🔁 DERIVED DATA */
  const skillsForDomain = useMemo(
    () => SKILLS_BY_DOMAIN[domain],
    [domain]
  );

  /* ✅ VALIDATION */
  const canSubmit = useMemo(() => {
    const b = Number(baseline);
    const t = Number(target);
    return (
      Number.isFinite(b) &&
      Number.isFinite(t) &&
      b >= 0 &&
      b <= 100 &&
      t > b &&
      t <= 100
    );
  }, [baseline, target]);

  /* 🧾 HANDLERS */
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setResult(null);

      const b = Number(baseline);
      const t = Number(target);

      if (!canSubmit) {
        setError("Please enter valid baseline and target accuracy values.");
        return;
      }

      try {
        const output = generateGoal({
          domain,
          skill,
          baseline: b,
          target: t,
          timeframe,
          measurementMethod
        });

        setResult(output);

        setTimeout(() => {
          document
            .getElementById("generated-output")
            ?.scrollIntoView({ behavior: "smooth" });
        }, 50);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to generate goal."
        );
      }
    },
    [domain, skill, baseline, target, timeframe, measurementMethod, canSubmit]
  );

  const handleCopyAll = useCallback(() => {
    if (!result) return;
    navigator.clipboard.writeText(formatFullOutput(result));
    setCopyFeedback("Copied all");
    setTimeout(() => setCopyFeedback(null), 2000);
  }, [result]);

  const handleCopyAnnualGoal = useCallback(() => {
    if (!result) return;
    navigator.clipboard.writeText(result.annualGoal);
    setCopyFeedback("Copied annual goal");
    setTimeout(() => setCopyFeedback(null), 2000);
  }, [result]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  /* 🔐 ACCESS GATE — SAFE (AFTER ALL HOOKS) */
  if (!unlocked) {
    return <AccessGate onUnlocked={() => setUnlocked(true)} />;
  }

  /* 🧩 TOOL UI */
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-10 space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            IEP Goal Generator (US)
          </h1>
          <p className="text-sm text-slate-600">
            Measurable, IDEA-aligned IEP goals in under 30 seconds.
            <span className="ml-2">
              Accuracy % goals • Reading, Math, Behavior
            </span>
          </p>
        </header>

        <GoalForm
          domain={domain}
          setDomain={setDomain}
          skill={skill}
          setSkill={setSkill}
          baseline={baseline}
          setBaseline={setBaseline}
          target={target}
          setTarget={setTarget}
          timeframe={timeframe}
          setTimeframe={setTimeframe}
          measurementMethod={measurementMethod}
          setMeasurementMethod={setMeasurementMethod}
          domains={DOMAINS}
          skillsForDomain={skillsForDomain}
          timeframes={TIMEFRAMES}
          measurementMethods={MEASUREMENT_METHODS}
          onSubmit={handleSubmit}
          canSubmit={canSubmit}
          error={error}
        />

        <div id="generated-output">
          <GoalOutput
            result={result}
            copyFeedback={copyFeedback}
            onCopyAll={handleCopyAll}
            onCopyAnnualGoal={handleCopyAnnualGoal}
            onPrint={handlePrint}
          />
        </div>

        <footer className="pt-2 text-center text-xs text-slate-500">
          This tool supports IEP drafting and planning but does not replace
          professional judgment or district-specific requirements.
        </footer>
        <footer className="pt-2 text-center text-xs text-slate-500">
          Created by Math Science and ELA Hub. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
