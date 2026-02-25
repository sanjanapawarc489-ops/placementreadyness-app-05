import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, ChevronRight, Trash2 } from 'lucide-react'
import type { HistoryEntry } from '../types'
import { getHistory } from '../storage'
import { STORAGE_KEY } from '../types'

export function HistoryPage() {
  const navigate = useNavigate()
  const [history, setHistory] = useState<HistoryEntry[]>([])

  useEffect(() => {
    setHistory(getHistory())
  }, [])

  const handleDelete = (id: string) => {
    const updated = history.filter((h) => h.id !== id)
    setHistory(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400'
    if (score >= 60) return 'text-amber-400'
    return 'text-rose-400'
  }

  const getWeakSkillsCount = (entry: HistoryEntry) => {
    return Object.values(entry.skillConfidenceMap).filter((c) => c === 'practice').length
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/app/dashboard')}
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          </div>
          <button
            onClick={() => navigate('/results')}
            className="px-4 py-2 text-sm font-medium text-slate-950 bg-primary rounded-lg hover:bg-primary/90 transition-colors"
          >
            New Assessment
          </button>
        </div>

        <h1 className="text-xl font-semibold mb-6">Assessment History</h1>

        {history.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-12 text-center">
            <Calendar className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <h2 className="text-lg font-medium mb-2">No assessments yet</h2>
            <p className="text-sm text-slate-400 mb-6">
              Complete your first assessment to see it here.
            </p>
            <button
              onClick={() => navigate('/results')}
              className="px-4 py-2 text-sm font-medium text-slate-950 bg-primary rounded-lg hover:bg-primary/90 transition-colors"
            >
              Start Assessment
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((entry) => {
              const weakCount = getWeakSkillsCount(entry)
              return (
                <div
                  key={entry.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-center min-w-[60px]">
                        <div className={`text-2xl font-bold ${getScoreColor(entry.adjustedScore)}`}>
                          {entry.adjustedScore}
                        </div>
                        <div className="text-xs text-slate-500">Score</div>
                      </div>
                      <div className="h-10 w-px bg-slate-800" />
                      <div>
                        <div className="text-sm font-medium">
                          {new Date(entry.timestamp).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </div>
                        <div className="text-xs text-slate-400 mt-1">
                          {entry.skills.length} skills • {weakCount} need practice
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDelete(entry.id)}
                        className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-400/10 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => navigate(`/results?id=${entry.id}`)}
                        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-200 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
                      >
                        View
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
