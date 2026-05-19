import './index.css'
import { useState } from 'react'
import { useJobs } from './useJobs'
import type { JobApplication, JobStatus } from './types'
import JobForm from './components/JobForm'
import JobCard from './components/JobCard'
import Metrics from './components/Metrics'
import { Plus, Briefcase, Search, SlidersHorizontal } from 'lucide-react'

const STATUS_OPTIONS: { value: JobStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'aplicado', label: 'Aplicado' },
  { value: 'entrevista', label: 'Entrevista' },
  { value: 'prueba_tecnica', label: 'Prueba técnica' },
  { value: 'oferta', label: 'Oferta' },
  { value: 'rechazado', label: 'Rechazado' },
  { value: 'descartado', label: 'Descartado' },
]

export default function App() {
  const { jobs, addJob, updateJob, deleteJob, updateStatus } = useJobs()
  const [showForm, setShowForm] = useState(false)
  const [editingJob, setEditingJob] = useState<JobApplication | null>(null)
  const [filterStatus, setFilterStatus] = useState<JobStatus | 'all'>('all')
  const [search, setSearch] = useState('')

  const filtered = jobs.filter(j => {
    const matchStatus = filterStatus === 'all' || j.status === filterStatus
    const q = search.toLowerCase()
    const matchSearch = !q || j.company.toLowerCase().includes(q) || j.position.toLowerCase().includes(q)
    return matchStatus && matchSearch
  })

  function handleSubmit(data: Omit<JobApplication, 'id' | 'createdAt'>) {
    if (editingJob) {
      updateJob(editingJob.id, data)
    } else {
      addJob(data)
    }
    setShowForm(false)
    setEditingJob(null)
  }

  function handleEdit(job: JobApplication) {
    setEditingJob(job)
    setShowForm(true)
  }

  function handleCancel() {
    setShowForm(false)
    setEditingJob(null)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 px-4 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
              <Briefcase size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">Job Tracker</h1>
              <p className="text-slate-400 text-xs mt-0.5">{jobs.length} aplicaciones</p>
            </div>
          </div>
          <button
            onClick={() => { setEditingJob(null); setShowForm(true) }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors duration-200"
          >
            <Plus size={16} />
            Nueva aplicación
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        {/* Metrics */}
        <Metrics jobs={jobs} />

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar empresa o puesto..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div className="relative">
            <SlidersHorizontal size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value as JobStatus | 'all')}
              className="bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-10 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer"
            >
              {STATUS_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Job list */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <Briefcase size={40} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium mb-2">Sin resultados</p>
            <p className="text-sm">Intenta cambiar los filtros o agrega una nueva aplicación.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filtered.map(job => (
              <JobCard
                key={job.id}
                job={job}
                onEdit={handleEdit}
                onDelete={deleteJob}
                onStatusChange={updateStatus}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <JobForm
            job={editingJob}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </div>
      )}
    </div>
  )
}
