import type { Domain, Skill, Timeframe, MeasurementMethod } from "./types";

export const DOMAINS: { value: Domain; label: string }[] = [
  { value: "reading", label: "Reading" },
  { value: "math", label: "Math" },
  { value: "behavior", label: "Behavior" },
];

export const SKILLS_BY_DOMAIN: Record<Domain, { value: Skill; label: string }[]> = {
  reading: [
    { value: "comprehension", label: "Comprehension" },
    { value: "decoding", label: "Decoding" },
    { value: "fluency", label: "Fluency" },
    { value: "vocabulary", label: "Vocabulary" },
  ],
  math: [
    { value: "calculation", label: "Calculation" },
    { value: "word-problems", label: "Word Problems" },
    { value: "number-sense", label: "Number Sense" },
    { value: "math-facts", label: "Math Facts" },
  ],
  behavior: [
    { value: "task-initiation", label: "Task Initiation" },
    { value: "on-task", label: "On-task" },
    { value: "transitions", label: "Transitions" },
    { value: "self-regulation", label: "Self-regulation" },
  ],
};

export const TIMEFRAMES: { value: Timeframe; label: string }[] = [
  { value: "9-weeks", label: "9 weeks" },
  { value: "semester", label: "Semester" },
  { value: "iep-year", label: "IEP year" },
];

export const MEASUREMENT_METHODS: { value: MeasurementMethod; label: string }[] = [
  { value: "cbm", label: "Curriculum-Based Measurement (CBM)" },
  { value: "work-samples", label: "Work samples" },
  { value: "teacher-made", label: "Teacher-made assessments" },
  { value: "observation", label: "Observation" },
];
