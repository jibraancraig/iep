import type { UserInput, GeneratedGoal } from "./types";
import templates from "./templates.json";

const TIMEFRAME_LABELS: Record<UserInput["timeframe"], string> = {
  "9-weeks": "9 weeks",
  semester: "one semester",
  "iep-year": "the IEP year",
};

const MEASUREMENT_LABELS: Record<UserInput["measurementMethod"], string> = {
  cbm: "Curriculum-Based Measurement (CBM)",
  "work-samples": "work samples",
  "teacher-made": "teacher-made assessments",
  observation: "observation",
};

const PROGRESS_FREQ: Record<UserInput["timeframe"], string> = {
  "9-weeks": "every 2–3 weeks",
  semester: "every 3 weeks",
  "iep-year": "every 2–4 weeks (or at each reporting period)",
};

function roundToWhole(n: number): number {
  return Math.round(Math.max(0, Math.min(100, n)));
}

/**
 * Deterministic, rule-based goal generator. No AI.
 */
export function generateGoal(input: UserInput): GeneratedGoal {
  const domainTemplates = templates[input.domain as keyof typeof templates];
  const skillKey = input.skill as keyof typeof domainTemplates;
  const template = (domainTemplates as Record<string, Record<string, string | string[]>>)[
    skillKey
  ];

  if (!template || typeof template !== "object") {
    throw new Error(`No template for domain=${input.domain} skill=${input.skill}`);
  }

  const baseline = input.baseline;
  const target = input.target;
  const step = (target - baseline) / 3;
  const obj1 = roundToWhole(baseline + step);
  const obj2 = roundToWhole(baseline + step * 2);

  const vars: Record<string, string | number> = {
    baseline: String(baseline),
    target: String(target),
    obj1: String(obj1),
    obj2: String(obj2),
    timeframeLabel: TIMEFRAME_LABELS[input.timeframe],
    measurementLabel: MEASUREMENT_LABELS[input.measurementMethod],
    progressFreq: PROGRESS_FREQ[input.timeframe],
  };

  const replace = (s: string): string => {
    let out = s;
    for (const [key, value] of Object.entries(vars)) {
      out = out.replace(new RegExp(`\\{\\{${key}\\}\\}`, "g"), String(value));
    }
    return out;
  };

  const annualGoal = replace(template.annualGoal as string);
  const objectives = (template.objectives as string[]).map(replace) as [string, string, string];
  const progressMonitoring = replace(template.progressMonitoring as string);
  const parentFriendly = replace(template.parentFriendly as string);

  return {
    annualGoal,
    objectives,
    progressMonitoring,
    parentFriendly,
  };
}
