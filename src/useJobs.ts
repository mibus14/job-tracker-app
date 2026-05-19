import { useState, useEffect } from 'react'
import type { JobApplication, JobStatus } from './types'

const STORAGE_KEY = 'job_tracker_apps'

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

const DEMO_JOBS: JobApplication[] = [
  {
    id: generateId(),
    company: 'TechCorp MX',
    position: 'Frontend Developer Jr.',
    link: 'https://linkedin.com',
    status: 'entrevista',
    date: '2026-05-10',
    salary: '$15,000 MXN',
    notes: 'Entrevista técnica el jueves. Preguntar por stack de pruebas.',
    createdAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    company: 'Startup Remoto',
    position: 'React Developer Trainee',
    link: 'https://remoteok.com',
    status: 'aplicado',
    date: '2026-05-12',
    salary: '$1,000 USD',
    notes: 'Posición 100% remota. Requiere inglés B2.',
    createdAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    company: 'Agencia Digital',
    position: 'Desarrollador Web Jr.',
    link: 'https://indeed.com',
    status: 'prueba_tecnica',
    date: '2026-05-08',
    salary: '$12,000 MXN',
    notes: 'Prueba técnica: CRUD en React + API REST. Plazo 48h.',
    createdAt: new Date().toISOString(),
  },
]

export function useJobs() {
  const [jobs, setJobs] = useState<JobApplication[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        return JSON.parse(stored)
      } catch {
        return DEMO_JOBS
      }
    }
    return DEMO_JOBS
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs))
  }, [jobs])

  function addJob(data: Omit<JobApplication, 'id' | 'createdAt'>) {
    setJobs(prev => [
      { ...data, id: generateId(), createdAt: new Date().toISOString() },
      ...prev,
    ])
  }

  function updateJob(id: string, data: Partial<JobApplication>) {
    setJobs(prev => prev.map(j => (j.id === id ? { ...j, ...data } : j)))
  }

  function deleteJob(id: string) {
    setJobs(prev => prev.filter(j => j.id !== id))
  }

  function updateStatus(id: string, status: JobStatus) {
    updateJob(id, { status })
  }

  return { jobs, addJob, updateJob, deleteJob, updateStatus }
}
