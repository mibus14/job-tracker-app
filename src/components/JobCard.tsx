import type { JobApplication, JobStatus } from '../types'
import { ExternalLink, Edit2, Trash2, Calendar, DollarSign, FileText } from 'lucide-react'

const STATUS_LABELS: Record<JobStatus, string> = {
  aplicado: 'Aplicado',
  entrevista: 'Entrevista',
  prueba_tecnica: 'Prueba técnica',
  oferta: 'Oferta',
  rechazado: 'Rechazado',
  descartado: 'Descartado',
}

const STATUS_COLORS: Record<JobStatus, string> = {
  aplicado: 'bg-blue-600/20 text-blue-400 border-blue-600/30',
  entrevista: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
  prueba_tecnica: 'bg-purple-600/20 text-purple-400 border-purple-600/30',
  oferta: 'bg-green-600/20 text-green-400 border-green-600/30',
  rechazado: 'bg-red-600/20 text-red-400 border-red-600/30',
  descartado: 'bg-slate-600/20 text-slate-400 border-slate-600/30',
}

const ALL_STATUSES: JobStatus[] = ['aplicado', 'entrevista', 'prueba_tecnica', 'oferta', 'rechazado', 'descartado']

interface Props {
  job: JobApplication
  onEdit: (job: JobApplication) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: JobStatus) => void
}

export default function JobCard({ job, onEdit, onDelete, onStatusChange }: Props) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors duration-200">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-bold text-base truncate">{job.position}</h3>
          <p className="text-slate-400 text-sm">{job.company}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${STATUS_COLORS[job.status]}`}>
            {STATUS_LABELS[job.status]}
          </span>
          {job.link && (
            <a href={job.link} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors">
              <ExternalLink size={14} />
            </a>
          )}
          <button onClick={() => onEdit(job)} className="text-slate-500 hover:text-white transition-colors">
            <Edit2 size={14} />
          </button>
          <button
            onClick={() => { if (confirm('¿Eliminar esta aplicación?')) onDelete(job.id) }}
            className="text-slate-500 hover:text-red-400 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-3 text-xs text-slate-500">
        {job.date && (
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {job.date}
          </span>
        )}
        {job.salary && (
          <span className="flex items-center gap-1">
            <DollarSign size={12} />
            {job.salary}
          </span>
        )}
        {job.notes && (
          <span className="flex items-center gap-1">
            <FileText size={12} />
            {job.notes.length > 60 ? job.notes.slice(0, 60) + '...' : job.notes}
          </span>
        )}
      </div>

      {/* Status quick-change */}
      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800">
        {ALL_STATUSES.map(s => (
          <button
            key={s}
            onClick={() => onStatusChange(job.id, s)}
            className={`px-2 py-0.5 rounded text-xs font-medium transition-all duration-150 border ${
              job.status === s
                ? STATUS_COLORS[s]
                : 'border-slate-700 text-slate-600 hover:text-slate-400 hover:border-slate-600'
            }`}
          >
            {STATUS_LABELS[s]}
          </button>
        ))}
      </div>
    </div>
  )
}
