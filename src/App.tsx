import { Navigate, Outlet, Route, Routes, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  ChartLine,
  Code2,
  History,
  LayoutDashboard,
  PlayCircle,
  User,
} from 'lucide-react'
import { ResultsPage } from './pages/ResultsPage'
import { HistoryPage } from './pages/HistoryPage'

function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-50">
      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-4xl w-full">
          <div className="mb-12">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-3">
              Placement Readiness Platform
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">
              Ace Your Placement
            </h1>
            <p className="text-base md:text-lg text-slate-300 max-w-xl">
              Practice, assess, and prepare for your dream job with structured practice, mock
              interviews, and clear progress tracking.
            </p>
            <button
              onClick={() => navigate('/app/dashboard')}
              className="mt-8 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium shadow-sm hover:bg-primary/90 transition-colors"
            >
              Get Started
            </button>
          </div>

          {/* Features grid */}
          <section className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Code2 className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold mb-1">Practice Problems</h3>
              <p className="text-xs text-slate-300">
                Curated coding and aptitude questions aligned with placement patterns.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <PlayCircle className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold mb-1">Mock Interviews</h3>
              <p className="text-xs text-slate-300">
                Simulated interview sessions to build confidence before the real conversation.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <ChartLine className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold mb-1">Track Progress</h3>
              <p className="text-xs text-slate-300">
                Visualize your readiness across skills and stay on top of your goals.
              </p>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-4 text-xs text-slate-400 text-center">
        © {new Date().getFullYear()} Placement Readiness Platform. All rights reserved.
      </footer>
    </div>
  )
}

function DashboardLayout() {
  const navItems = [
    { label: 'Dashboard', to: '/app/dashboard', icon: LayoutDashboard },
    { label: 'Practice', to: '/app/practice', icon: Code2 },
    { label: 'Assessments', to: '/app/assessments', icon: ChartLine },
    { label: 'Resources', to: '/app/resources', icon: BookOpen },
    { label: 'Profile', to: '/app/profile', icon: User },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-60 border-r border-slate-800 bg-slate-950/90 px-4 py-6 flex flex-col">
        <div className="mb-8">
          <div className="text-sm font-semibold tracking-[0.18em] uppercase text-slate-400">
            Placement Prep
          </div>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.to}
                href={item.to}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-900 hover:text-slate-50 transition-colors"
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </a>
            )
          })}
        </nav>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div>
            <h1 className="text-sm font-semibold">Placement Prep</h1>
            <p className="text-xs text-slate-400">Stay on track for your next opportunity.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-xs text-slate-300">
              U
            </div>
          </div>
        </header>

        {/* Routed content */}
        <main className="flex-1 px-6 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function DashboardHome() {
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-base font-semibold">Dashboard</h2>
        <p className="text-xs text-slate-300">
          Overview of your current placement readiness. This will surface key insights and actions.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <button
          onClick={() => navigate('/results')}
          className="p-6 rounded-xl border border-slate-800 bg-slate-900/60 text-left hover:border-primary/50 transition-colors group"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
              <ChartLine className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">Start Assessment</h3>
              <p className="text-xs text-slate-400">Evaluate your skills and get a study plan</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => navigate('/app/history')}
          className="p-6 rounded-xl border border-slate-800 bg-slate-900/60 text-left hover:border-primary/50 transition-colors group"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
              <History className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">View History</h3>
              <p className="text-xs text-slate-400">See your past assessments and progress</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  )
}

function PracticePage() {
  return (
    <div className="space-y-2">
      <h2 className="text-base font-semibold">Practice</h2>
      <p className="text-xs text-slate-300">
        Placeholder for problem sets, coding practice, and aptitude drills.
      </p>
    </div>
  )
}

function AssessmentsPage() {
  return (
    <div className="space-y-2">
      <h2 className="text-base font-semibold">Assessments</h2>
      <p className="text-xs text-slate-300">
        Placeholder for timed assessments and evaluation reports.
      </p>
    </div>
  )
}

function ResourcesPage() {
  return (
    <div className="space-y-2">
      <h2 className="text-base font-semibold">Resources</h2>
      <p className="text-xs text-slate-300">
        Placeholder for guides, checklists, and supporting material.
      </p>
    </div>
  )
}

function ProfilePage() {
  return (
    <div className="space-y-2">
      <h2 className="text-base font-semibold">Profile</h2>
      <p className="text-xs text-slate-300">
        Placeholder for candidate details, preferences, and settings.
      </p>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/results" element={<ResultsPage />} />
      <Route path="/app" element={<DashboardLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardHome />} />
        <Route path="practice" element={<PracticePage />} />
        <Route path="assessments" element={<AssessmentsPage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="history" element={<HistoryPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
