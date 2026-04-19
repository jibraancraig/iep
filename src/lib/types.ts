export type Domain = "reading" | "math" | "behavior";

export type ReadingSkill = "comprehension" | "decoding" | "fluency" | "vocabulary";
export type MathSkill = "calculation" | "word-problems" | "number-sense" | "math-facts";
export type BehaviorSkill = "task-initiation" | "on-task" | "transitions" | "self-regulation";

export type Skill = ReadingSkill | MathSkill | BehaviorSkill;

export type Timeframe = "9-weeks" | "semester" | "iep-year";

export type MeasurementMethod =
  | "cbm"
  | "work-samples"
  | "teacher-made"
  | "observation";

export interface UserInput {
  domain: Domain;
  skill: Skill;
  baseline: number;
  target: number;
  timeframe: Timeframe;
  measurementMethod: MeasurementMethod;
}

export interface GeneratedGoal {
  annualGoal: string;
  objectives: [string, string, string];
  progressMonitoring: string;
  parentFriendly: string;
}
