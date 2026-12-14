/**
 * Application tracker: statuses, follow-up cadence and safe localStorage I/O.
 * All functions are pure except the load/save helpers at the bottom.
 */

export const STATUSES = [
  { id: 'saved', label: 'Salva para aplicar' },
  { id: 'applied', label: 'Candidatura enviada' },
  { id: 'screening', label: 'Em processo' },
  { id: 'assessment', label: 'Teste técnico' },
  { id: 'interview', label: 'Entrevista' },
  { id: 'offer', label: 'Proposta' },
  { id: 'rejected', label: 'Rejeitada' },
  { id: 'withdrawn', label: 'Desisti' },
] as const

export type StatusId = (typeof STATUSES)[number]['id']

const STATUS_IDS: readonly string[] = STATUSES.map((status) => status.id)

export interface Application {
  id: string
  company: string
  role: string
  url?: string
  status: StatusId
  /** Date the application was sent, YYYY-MM-DD (local). */
  appliedAt?: string
  /** ISO timestamp of the last status change — the follow-up clock starts here. */
  updatedAt: string
  notes?: string
}

/** Business days to wait before a follow-up, per status. `null` means no reminder. */
export const FOLLOW_UP_DAYS: Record<StatusId, number | null> = {
  saved: 2,
  applied: 5,
  screening: 5,
  assessment: 4,
  interview: 2,
  offer: 2,
  rejected: null,
  withdrawn: null,
}

export function statusLabel(id: StatusId): string {
  return STATUSES.find((status) => status.id === id)?.label ?? id
}

export function isStatusId(value: unknown): value is StatusId {
  return typeof value === 'string' && STATUS_IDS.includes(value)
}

function toUtcDayNumber(date: Date): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000)
}

/** Counts Mon–Fri days strictly after `from`, up to and including `to`. */
export function businessDaysBetween(from: Date, to: Date): number {
  const start = toUtcDayNumber(from)
  const end = toUtcDayNumber(to)
  if (end <= start) return 0
  let count = 0
  for (let day = start + 1; day <= end; day += 1) {
    const weekday = new Date(day * 86_400_000).getUTCDay()
    if (weekday !== 0 && weekday !== 6) count += 1
  }
  return count
}

export interface FollowUp {
  due: boolean
  /** Business days elapsed since the last status change. */
  elapsed: number
  /** Business days still to wait (0 when due). */
  remaining: number
  reason: string | null
}

const FOLLOW_UP_REASONS: Record<StatusId, string | null> = {
  saved: 'Vaga salva: envie a candidatura hoje.',
  applied: 'Mande um follow-up curto para a recrutadora.',
  screening: 'Retome o contato e pergunte sobre as próximas etapas.',
  assessment: 'Confirme se receberam o teste e pergunte o prazo.',
  interview: 'Envie uma mensagem de agradecimento e pergunte os próximos passos.',
  offer: 'Responda à proposta com sua decisão ou dúvidas.',
  rejected: null,
  withdrawn: null,
}

export function followUpState(application: Application, now: Date = new Date()): FollowUp {
  const threshold = FOLLOW_UP_DAYS[application.status]
  const updated = new Date(application.updatedAt)
  const elapsed = Number.isNaN(updated.getTime()) ? 0 : businessDaysBetween(updated, now)

  if (threshold === null) {
    return { due: false, elapsed, remaining: 0, reason: null }
  }

  const due = elapsed >= threshold
  return {
    due,
    elapsed,
    remaining: Math.max(0, threshold - elapsed),
    reason: due ? FOLLOW_UP_REASONS[application.status] : null,
  }
}

export interface TrackerStats {
  total: number
  active: number
  followUpsDue: number
  byStatus: Record<StatusId, number>
}

const ACTIVE_STATUSES: StatusId[] = ['saved', 'applied', 'screening', 'assessment', 'interview', 'offer']

export function stats(applications: Application[], now: Date = new Date()): TrackerStats {
  const byStatus = Object.fromEntries(STATUSES.map((status) => [status.id, 0])) as Record<StatusId, number>
  let followUpsDue = 0
  let active = 0

  for (const application of applications) {
    byStatus[application.status] += 1
    if (ACTIVE_STATUSES.includes(application.status)) active += 1
    if (followUpState(application, now).due) followUpsDue += 1
  }

  return { total: applications.length, active, followUpsDue, byStatus }
}

let fallbackCounter = 0

function newId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  fallbackCounter += 1
  return `app-${Date.now()}-${fallbackCounter}`
}

export function todayKey(date: Date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export interface ApplicationInput {
  company: string
  role: string
  url?: string
  status?: StatusId
  appliedAt?: string
  notes?: string
}

export function createApplication(input: ApplicationInput, now: Date = new Date()): Application {
  const status = input.status ?? 'applied'
  return {
    id: newId(),
    company: input.company.trim(),
    role: input.role.trim(),
    url: input.url?.trim() || undefined,
    status,
    appliedAt: input.appliedAt || (status === 'applied' ? todayKey(now) : undefined),
    updatedAt: now.toISOString(),
    notes: input.notes?.trim() || undefined,
  }
}

export function updateStatus(application: Application, status: StatusId, now: Date = new Date()): Application {
  if (application.status === status) return application
  return {
    ...application,
    status,
    appliedAt:
      application.appliedAt ??
      (status === 'applied' || status === 'screening' || status === 'assessment' || status === 'interview' || status === 'offer'
        ? todayKey(now)
        : undefined),
    updatedAt: now.toISOString(),
  }
}

const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/

function isValidOptionalString(value: unknown): value is string | undefined {
  return value === undefined || typeof value === 'string'
}

export function isValidApplication(value: unknown): value is Application {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.id === 'string' &&
    candidate.id.length > 0 &&
    typeof candidate.company === 'string' &&
    candidate.company.trim().length > 0 &&
    typeof candidate.role === 'string' &&
    candidate.role.trim().length > 0 &&
    isStatusId(candidate.status) &&
    typeof candidate.updatedAt === 'string' &&
    !Number.isNaN(new Date(candidate.updatedAt).getTime()) &&
    isValidOptionalString(candidate.url) &&
    isValidOptionalString(candidate.notes) &&
    (candidate.appliedAt === undefined ||
      (typeof candidate.appliedAt === 'string' && DATE_KEY.test(candidate.appliedAt)))
  )
}

export function parseApplications(raw: string | null): Application[] {
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isValidApplication)
  } catch {
    return []
  }
}

export const STORAGE_KEY = 'start-junior:applications:v1'

export function loadApplications(storage: Pick<Storage, 'getItem'> = localStorage): Application[] {
  return parseApplications(storage.getItem(STORAGE_KEY))
}

export function saveApplications(applications: Application[], storage: Pick<Storage, 'setItem'> = localStorage): void {
  storage.setItem(STORAGE_KEY, JSON.stringify(applications))
}
