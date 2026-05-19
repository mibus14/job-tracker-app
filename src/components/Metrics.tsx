import type { JobApplication } from '../types'
import { TrendingUp, Clock, Award, XCircle } from 'lucide-react'

interface Props {
  jobs: JobApplication[]
}

export default function Metrics({ jobs }: Props) {
  const total = jobs.length
  const entrevistas = jobs.filter(j => j.status === 'entrevista').length
  const ofertas = jobs.filter(j => j.status === 'oferta').length
  const rechazados = jobs.filter(j => j.status === 'rechazado').length
  const tasa = total > 0 ? Math.round((entrevistas / total) * 100) : 0

  const cards = [
    { icon: TrendingUp, label: 'Total aplicaciones', value: total, color: 'blue' },
    { icon: Clock, label: 'En entrevista', value: entrevistas, color: 'yellow' },
    { icon: Award, label: 'Ofertas recibidas', value: ofertas, color: 'green' },
    { icon: XCircle, label: 'Rechazados', value: rechazados, color: 'red' },
  ]

  const colorMap: Record<string, string> = {
    blue: 'text-blue-400 bg-blue-600/20',
    yellow: 'text-yellow-400 bg-yellow-600/20',
    green: 'text-green-400 bg-green-600/20',
    red: 'text-red-400 bg-red-600/20',
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {cards.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${colorMap[color]}`}>
              <Icon size={16} />
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-xs text-slate-400 mt-1">{label}</p>
          </div>
        ))}
      </div>
      {total > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">Tasa de entrevistas</span>
            <span className="text-sm font-bold text-blue-400">{tasa}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${tasa}%` }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
