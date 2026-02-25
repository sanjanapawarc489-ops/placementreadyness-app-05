export type SkillConfidence = 'know' | 'practice'

export interface SkillConfidenceMap {
  [skill: string]: SkillConfidence
}

export interface DayPlan {
  day: number
  focus: string
  tasks: string[]
}

export interface RoundChecklist {
  round: string
  items: string[]
}

export interface Question {
  id: number
  question: string
  topic: string
}

export interface AssessmentResult {
  id: string
  timestamp: number
  readinessScore: number
  adjustedScore: number
  skills: string[]
  skillConfidenceMap: SkillConfidenceMap
  dayPlan: DayPlan[]
  roundChecklist: RoundChecklist[]
  questions: Question[]
  notes?: string
}

export interface HistoryEntry extends AssessmentResult {}

export const STORAGE_KEY = 'placement_readiness_history'
