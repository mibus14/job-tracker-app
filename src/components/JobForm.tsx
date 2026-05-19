import { useState } from 'react'
import type { JobApplication, JobStatus } from '../types'
import { X, Save } from 'lucide-react'

interface Props {
  job: JobApplication | null
  onSubmit: (data: Omit<JobApplication, 'id' | 'createdAt'>) => void
  onCancel: () => void
}

const EMPTY: Omit<JobApplication, 'id' | 'createdAt'> = {
  company: '',
  position: '',
  link: '',
  status: 'aplicado',
  date: new Date().toISOString().split('T')[0],
  salary: '',
  notes: '',
}

const STATUS_OPTIONS: { value: JobStatus; label: string }[] = [
  { value: 'aplicado', label: 'Aplicado' },
  { value: 'entrevista', label: 'Entrevista' },
  { value: 'prueba_tecnica', label: 'Prueba técnica' },
  { value: 'oferta', label: 'Oferta' },
  { value: 'rechazado', label: 'Rechazado' },
  { value: 'descartado', label: 'Descartado' },
]

export default function JobForm({ job, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<Omit<JobApplication, 'id' | 'createdAt'>>(
    job ? { company: job.company, position: job.position, link: job.link, status: job.status, date: job.date, salary: job.salary, notes: job.notes }
      : EMPTY
  )

  function handle(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.company.trim() || !form.position.trim()) return
    onSubmit(form)
  }

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white font-bold text-lg">{job ? 'Editar aplicación' : 'Nueva aplicación'}</h2>
        <button onClick={onCancel} className="text-slate-400 hover:text-white transition-colors">
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Empresa *</label>
            <input
              name="company"
              value={form.company}
              onChange={handle}
              required
              placeholder="ej. Acme Corp"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Puesto *</label>
            <input
              name="position"
              value={form.position}
              onChange={handle}
              required
              placeholder="ej. Frontend Developer Jr."
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Link de la vacante</label>
          <input
            name="link"
            type="url"
            value={form.link}
            onChange={handle}
            placeholder="https://..."
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Estado</label>
            <select
              name="status"
              value={form.status}
              onChange={handle}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
            >
              {STATUS_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Fecha de aplicación</label>
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handle}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Salario ofrecido</label>
            <input
              name="salary"
              value={form.salary}
              onChange={handle}
              placeholder="ej. $15,000 MXN"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Notas</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handle}
            rows={3}
            placeholder="Detalles, próximos pasos, contacto..."
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 resize-none"
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors duration-200"
          >
            <Save size={15} />
            {job ? 'Guardar cambios' : 'Agregar aplicación'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors duration-200"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}
