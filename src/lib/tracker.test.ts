import { describe, expect, it } from 'vitest'
import {
  STORAGE_KEY,
  businessDaysBetween,
  createApplication,
  followUpState,
  isValidApplication,
  loadApplications,
  parseApplications,
  saveApplications,
  stats,
  todayKey,
  updateStatus,
  type Application,
} from './tracker'

const MON = new Date(2026, 11, 7, 10, 0, 0) // 2026-12-07, Monday
const FRI = new Date(2026, 11, 11, 10, 0, 0) // 2026-12-11, Friday
const NEXT_MON = new Date(2026, 11, 14, 9, 0, 0) // 2026-12-14, Monday

function make(overrides: Partial<Application> = {}): Application {
  return {
    id: 'a1',
    company: 'Acme',
    role: 'Dev Júnior',
    status: 'applied',
    updatedAt: MON.toISOString(),
    ...overrides,
  }
}

describe('businessDaysBetween', () => {
  it('counts a full week as 5 business days', () => {
    expect(businessDaysBetween(MON, NEXT_MON)).toBe(5)
  })

  it('skips weekends', () => {
    expect(businessDaysBetween(FRI, NEXT_MON)).toBe(1)
    expect(businessDaysBetween(MON, FRI)).toBe(4)
  })

  it('is zero for the same day or earlier dates', () => {
    expect(businessDaysBetween(MON, MON)).toBe(0)
    expect(businessDaysBetween(FRI, MON)).toBe(0)
  })
})

describe('followUpState', () => {
  it('is not due before the threshold and reports remaining days', () => {
    const state = followUpState(make(), FRI)
    expect(state.due).toBe(false)
    expect(state.elapsed).toBe(4)
    expect(state.remaining).toBe(1)
    expect(state.reason).toBeNull()
  })

  it('is due on the 5th business day after applying', () => {
    const state = followUpState(make(), NEXT_MON)
    expect(state.due).toBe(true)
    expect(state.elapsed).toBe(5)
    expect(state.remaining).toBe(0)
    expect(state.reason).toMatch(/follow-up/i)
  })

  it('uses a shorter cadence per status', () => {
    const interview = followUpState(make({ status: 'interview', updatedAt: MON.toISOString() }), new Date(2026, 11, 8, 12))
    expect(interview.due).toBe(false)
    const later = followUpState(make({ status: 'interview' }), new Date(2026, 11, 9, 12))
    expect(later.due).toBe(true)
    expect(later.reason).toMatch(/agradecimento/i)
  })

  it('never reminds for closed statuses', () => {
    const rejected = followUpState(make({ status: 'rejected' }), NEXT_MON)
    expect(rejected.due).toBe(false)
    expect(rejected.reason).toBeNull()
    expect(followUpState(make({ status: 'withdrawn' }), NEXT_MON).due).toBe(false)
  })
})

describe('stats', () => {
  it('aggregates totals, active applications and pending follow-ups', () => {
    const apps = [
      make({ id: '1', updatedAt: MON.toISOString() }),
      make({ id: '2', status: 'interview', updatedAt: NEXT_MON.toISOString() }),
      make({ id: '3', status: 'rejected', updatedAt: MON.toISOString() }),
      make({ id: '4', status: 'saved', updatedAt: MON.toISOString() }),
    ]
    const result = stats(apps, NEXT_MON)
    expect(result.total).toBe(4)
    expect(result.active).toBe(3)
    expect(result.followUpsDue).toBe(2) // applied + saved
    expect(result.byStatus.applied).toBe(1)
    expect(result.byStatus.rejected).toBe(1)
    expect(result.byStatus.offer).toBe(0)
  })
})

describe('createApplication / updateStatus', () => {
  it('trims fields and defaults the applied date for sent applications', () => {
    const app = createApplication({ company: '  Acme  ', role: ' Dev ', url: ' https://x.test ' }, NEXT_MON)
    expect(app.company).toBe('Acme')
    expect(app.role).toBe('Dev')
    expect(app.url).toBe('https://x.test')
    expect(app.appliedAt).toBe('2026-12-14')
    expect(app.updatedAt).toBe(NEXT_MON.toISOString())
    expect(app.id).toBeTruthy()
  })

  it('does not set appliedAt for a saved posting', () => {
    const app = createApplication({ company: 'Acme', role: 'Dev', status: 'saved' }, NEXT_MON)
    expect(app.appliedAt).toBeUndefined()
  })

  it('resets the follow-up clock on status change and fills appliedAt', () => {
    const saved = createApplication({ company: 'Acme', role: 'Dev', status: 'saved' }, MON)
    const applied = updateStatus(saved, 'applied', FRI)
    expect(applied.status).toBe('applied')
    expect(applied.updatedAt).toBe(FRI.toISOString())
    expect(applied.appliedAt).toBe('2026-12-11')
  })

  it('returns the same object when the status does not change', () => {
    const app = make()
    expect(updateStatus(app, 'applied', NEXT_MON)).toBe(app)
  })

  it('formats today as a local YYYY-MM-DD key', () => {
    expect(todayKey(NEXT_MON)).toBe('2026-12-14')
  })
})

describe('validation and storage', () => {
  it('accepts a well-formed application and rejects malformed ones', () => {
    expect(isValidApplication(make())).toBe(true)
    expect(isValidApplication({ ...make(), status: 'unknown' })).toBe(false)
    expect(isValidApplication({ ...make(), company: '   ' })).toBe(false)
    expect(isValidApplication({ ...make(), updatedAt: 'not-a-date' })).toBe(false)
    expect(isValidApplication({ ...make(), appliedAt: '14/12/2026' })).toBe(false)
    expect(isValidApplication(null)).toBe(false)
  })

  it('parses only valid entries and survives corrupt JSON', () => {
    const raw = JSON.stringify([make(), { id: 'bad' }, 42])
    expect(parseApplications(raw)).toHaveLength(1)
    expect(parseApplications('{oops')).toEqual([])
    expect(parseApplications('{"not":"array"}')).toEqual([])
    expect(parseApplications(null)).toEqual([])
  })

  it('round-trips through storage', () => {
    const memory = new Map<string, string>()
    const storage = {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => {
        memory.set(key, value)
      },
    }
    const app = make()
    saveApplications([app], storage)
    expect(memory.has(STORAGE_KEY)).toBe(true)
    expect(loadApplications(storage)).toEqual([app])
  })
})
