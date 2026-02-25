import type { HistoryEntry, SkillConfidenceMap } from './types'
import { STORAGE_KEY } from './types'

export function getHistory(): HistoryEntry[] {
  if (typeof window === 'undefined') return []
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return []
  try {
    return JSON.parse(stored) as HistoryEntry[]
  } catch {
    return []
  }
}

export function saveHistoryEntry(entry: HistoryEntry): void {
  if (typeof window === 'undefined') return
  const history = getHistory()
  const existingIndex = history.findIndex((h) => h.id === entry.id)
  if (existingIndex >= 0) {
    history[existingIndex] = entry
  } else {
    history.unshift(entry)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
}

export function updateHistoryEntry(
  id: string,
  updates: Partial<HistoryEntry>
): HistoryEntry | null {
  if (typeof window === 'undefined') return null
  const history = getHistory()
  const index = history.findIndex((h) => h.id === id)
  if (index < 0) return null
  history[index] = { ...history[index], ...updates }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  return history[index]
}

export function getHistoryEntryById(id: string): HistoryEntry | null {
  if (typeof window === 'undefined') return null
  const history = getHistory()
  return history.find((h) => h.id === id) || null
}

export function calculateAdjustedScore(
  baseScore: number,
  skillConfidenceMap: SkillConfidenceMap
): number {
  let adjustment = 0
  Object.values(skillConfidenceMap).forEach((confidence) => {
    if (confidence === 'know') {
      adjustment += 2
    } else {
      adjustment -= 2
    }
  })
  const adjusted = baseScore + adjustment
  return Math.max(0, Math.min(100, adjusted))
}

export function generateMockResult(): HistoryEntry {
  const id = crypto.randomUUID()
  const timestamp = Date.now()
  const skills = [
    'JavaScript',
    'React',
    'TypeScript',
    'Node.js',
    'Data Structures',
    'Algorithms',
    'System Design',
    'SQL',
    'Git',
    'Problem Solving',
  ]

  const skillConfidenceMap: SkillConfidenceMap = {}
  skills.forEach((skill) => {
    skillConfidenceMap[skill] = 'practice'
  })

  const baseScore = 65
  const adjustedScore = calculateAdjustedScore(baseScore, skillConfidenceMap)

  const dayPlan = [
    {
      day: 1,
      focus: 'JavaScript Fundamentals & ES6+',
      tasks: [
        'Review closures, hoisting, and scope',
        'Practice arrow functions and destructuring',
        'Complete 5 coding challenges on arrays',
      ],
    },
    {
      day: 2,
      focus: 'React Core Concepts',
      tasks: [
        'Study hooks (useState, useEffect, useContext)',
        'Build a small component with state management',
        'Review React lifecycle methods',
      ],
    },
    {
      day: 3,
      focus: 'TypeScript Basics',
      tasks: [
        'Learn type annotations and interfaces',
        'Practice generic types',
        'Convert a JS file to TS',
      ],
    },
    {
      day: 4,
      focus: 'Data Structures',
      tasks: [
        'Review arrays, linked lists, and stacks',
        'Implement a queue from scratch',
        'Solve 3 LeetCode easy problems',
      ],
    },
    {
      day: 5,
      focus: 'Algorithms',
      tasks: [
        'Study sorting algorithms (quick, merge)',
        'Practice binary search variations',
        'Complete 2 medium difficulty problems',
      ],
    },
    {
      day: 6,
      focus: 'System Design Fundamentals',
      tasks: [
        'Learn about load balancing',
        'Study caching strategies',
        'Design a URL shortener',
      ],
    },
    {
      day: 7,
      focus: 'Mock Interview & Review',
      tasks: [
        'Complete a full mock interview',
        'Review weak areas from the week',
        'Practice explaining your thought process',
      ],
    },
  ]

  const roundChecklist = [
    {
      round: 'Online Assessment',
      items: [
        'Complete aptitude questions within time limit',
        'Solve 2-3 coding problems',
        'Test code with edge cases',
        'Optimize for time complexity',
      ],
    },
    {
      round: 'Technical Round 1',
      items: [
        'Introduce yourself confidently',
        'Explain projects in detail',
        'Solve coding problems on shared editor',
        'Ask clarifying questions',
      ],
    },
    {
      round: 'Technical Round 2',
      items: [
        'Discuss system design approach',
        'Explain trade-offs in your solutions',
        'Handle follow-up questions calmly',
        'Show problem decomposition skills',
      ],
    },
    {
      round: 'HR Round',
      items: [
        'Research company background',
        'Prepare STAR format answers',
        'Have questions ready for interviewer',
        'Dress professionally',
      ],
    },
  ]

  const questions = [
    { id: 1, question: 'What is the difference between let, const, and var?', topic: 'JavaScript' },
    { id: 2, question: 'Explain the Virtual DOM and how React uses it.', topic: 'React' },
    { id: 3, question: 'What are TypeScript generics and when would you use them?', topic: 'TypeScript' },
    { id: 4, question: 'Describe the event loop in JavaScript.', topic: 'JavaScript' },
    { id: 5, question: 'How does React handle state management?', topic: 'React' },
    { id: 6, question: 'What is the difference between shallow and deep copy?', topic: 'JavaScript' },
    { id: 7, question: 'Explain RESTful API design principles.', topic: 'Node.js' },
    { id: 8, question: 'What are React hooks rules and why do they exist?', topic: 'React' },
    { id: 9, question: 'How would you optimize a slow React application?', topic: 'React' },
    { id: 10, question: 'Explain promise chaining and async/await.', topic: 'JavaScript' },
  ]

  return {
    id,
    timestamp,
    readinessScore: baseScore,
    adjustedScore,
    skills,
    skillConfidenceMap,
    dayPlan,
    roundChecklist,
    questions,
  }
}
