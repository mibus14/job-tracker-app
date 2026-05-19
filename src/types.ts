export type JobStatus = 'aplicado' | 'entrevista' | 'prueba_tecnica' | 'oferta' | 'rechazado' | 'descartado'

export interface JobApplication {
  id: string
  company: string
  position: string
  link: string
  status: JobStatus
  date: string
  salary: string
  notes: string
  createdAt: string
}
