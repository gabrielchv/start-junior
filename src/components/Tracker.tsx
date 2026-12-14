import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import {
  FOLLOW_UP_DAYS,
  STATUSES,
  createApplication,
  followUpState,
  loadApplications,
  parseApplications,
  saveApplications,
  statusLabel,
  stats,
  todayKey,
  updateStatus,
  type Application,
  type StatusId,
} from '../lib/tracker'

function formatDateKey(key: string): string {
  const [year, month, day] = key.split('-').map(Number)
  if (!year || !month || !day) return key
  return new Date(year, month - 1, day).toLocaleDateString('pt-BR')
}

function formatIso(iso: string): string {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? iso : date.toLocaleDateString('pt-BR')
}

export function Tracker() {
  const [applications, setApplications] = useState<Application[]>(() => loadApplications())
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [url, setUrl] = useState('')
  const [status, setStatus] = useState<StatusId>('applied')
  const [appliedAt, setAppliedAt] = useState(todayKey())
  const [notes, setNotes] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [importMessage, setImportMessage] = useState<string | null>(null)

  useEffect(() => {
    saveApplications(applications)
  }, [applications])

  const summary = useMemo(() => stats(applications), [applications])

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!company.trim() || !role.trim()) {
      setFormError('Preencha empresa e cargo para adicionar a candidatura.')
      return
    }
    const application = createApplication({
      company,
      role,
      url,
      status,
      appliedAt: status === 'saved' ? undefined : appliedAt,
      notes,
    })
    setApplications((previous) => [application, ...previous])
    setFormError(null)
    setCompany('')
    setRole('')
    setUrl('')
    setStatus('applied')
    setAppliedAt(todayKey())
    setNotes('')
  }

  function handleStatusChange(id: string, next: StatusId) {
    setApplications((previous) =>
      previous.map((application) => (application.id === id ? updateStatus(application, next) : application)),
    )
  }

  function handleRemove(id: string) {
    setApplications((previous) => previous.filter((application) => application.id !== id))
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify(applications, null, 2)], { type: 'application/json' })
    const objectUrl = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = objectUrl
    anchor.download = 'start-junior-candidaturas.json'
    anchor.click()
    URL.revokeObjectURL(objectUrl)
  }

  async function handleImport(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const text = await file.text()
    const imported = parseApplications(text)
    if (imported.length === 0) {
      setImportMessage('Nenhuma candidatura válida encontrada no arquivo.')
      return
    }
    setApplications((previous) => {
      const byId = new Map(previous.map((application) => [application.id, application]))
      for (const application of imported) byId.set(application.id, application)
      return [...byId.values()]
    })
    setImportMessage(`${imported.length} candidatura(s) importada(s).`)
  }

  return (
    <div className="tracker">
      <div className="stats">
        <div className="stat">
          <span className="stat__label">Candidaturas</span>
          <strong className="stat__value">{summary.total}</strong>
        </div>
        <div className="stat">
          <span className="stat__label">Em andamento</span>
          <strong className="stat__value">{summary.active}</strong>
        </div>
        <div className={summary.followUpsDue > 0 ? 'stat stat--alert' : 'stat'}>
          <span className="stat__label">Follow-ups pendentes</span>
          <strong className="stat__value">{summary.followUpsDue}</strong>
        </div>
      </div>

      <section className="card">
        <h2>Adicionar candidatura</h2>
        <p className="muted">
          Tudo fica salvo apenas neste navegador. Nenhuma empresa ou recrutadora tem acesso a esses dados.
        </p>
        <form className="form form--tracker" onSubmit={handleSubmit} noValidate>
          <div className="form__row">
            <div className="field">
              <label htmlFor="company">Empresa</label>
              <input
                id="company"
                type="text"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                placeholder="Ex.: Acme Tech"
              />
            </div>
            <div className="field">
              <label htmlFor="role">Cargo</label>
              <input
                id="role"
                type="text"
                value={role}
                onChange={(event) => setRole(event.target.value)}
                placeholder="Ex.: Desenvolvedora Júnior"
              />
            </div>
          </div>
          <div className="form__row">
            <div className="field">
              <label htmlFor="status">Status</label>
              <select id="status" value={status} onChange={(event) => setStatus(event.target.value as StatusId)}>
                {STATUSES.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="applied-at">Data da candidatura</label>
              <input
                id="applied-at"
                type="date"
                value={appliedAt}
                onChange={(event) => setAppliedAt(event.target.value)}
                disabled={status === 'saved'}
              />
            </div>
            <div className="field">
              <label htmlFor="url">Link da vaga (opcional)</label>
              <input
                id="url"
                type="url"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://…"
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="notes">Notas (opcional)</label>
            <textarea
              id="notes"
              rows={2}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Nome da recrutadora, etapas, salário combinado, o que estudar…"
            />
          </div>
          {formError && (
            <p className="error" role="alert">
              {formError}
            </p>
          )}
          <div className="form__actions">
            <button type="submit" className="button button--primary">
              Adicionar
            </button>
          </div>
        </form>
      </section>

      <section className="tracker__list-section" aria-labelledby="tracker-list-title">
        <div className="tracker__list-head">
          <h2 id="tracker-list-title">Minhas candidaturas</h2>
          <div className="tracker__io">
            <button type="button" className="button button--ghost" onClick={handleExport} disabled={applications.length === 0}>
              Exportar backup
            </button>
            <label className="button button--ghost" htmlFor="import-file">
              Importar backup
            </label>
            <input
              id="import-file"
              type="file"
              accept="application/json,.json"
              className="visually-hidden"
              onChange={handleImport}
            />
          </div>
        </div>
        {importMessage && (
          <p className="muted" role="status">
            {importMessage}
          </p>
        )}

        {applications.length === 0 ? (
          <div className="card empty">
            <p>
              <strong>Nenhuma candidatura registrada ainda.</strong>
            </p>
            <p className="muted">
              Adicione a primeira acima. Depois de 5 dias úteis sem resposta, a candidatura aparece aqui com um aviso
              de follow-up.
            </p>
          </div>
        ) : (
          <ul className="applications">
            {applications.map((application) => {
              const followUp = followUpState(application)
              const threshold = FOLLOW_UP_DAYS[application.status]
              return (
                <li key={application.id} className="card application">
                  <div className="application__head">
                    <div>
                      <h3 className="application__role">{application.role}</h3>
                      <p className="application__company">{application.company}</p>
                    </div>
                    <select
                      className={`status status--${application.status}`}
                      aria-label={`Status de ${application.role} na ${application.company}`}
                      value={application.status}
                      onChange={(event) => handleStatusChange(application.id, event.target.value as StatusId)}
                    >
                      {STATUSES.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <p className="application__meta">
                    {application.appliedAt
                      ? `Candidatura em ${formatDateKey(application.appliedAt)}`
                      : `Atualizada em ${formatIso(application.updatedAt)}`}
                    {' · '}etapa atual: {statusLabel(application.status)}
                  </p>

                  {followUp.due && followUp.reason && (
                    <p className="followup" role="status">
                      <strong>Follow-up pendente:</strong> {followUp.reason} ({followUp.elapsed} dias úteis desde a
                      última atualização)
                    </p>
                  )}
                  {!followUp.due && threshold !== null && (
                    <p className="application__hint">
                      Próximo follow-up em {followUp.remaining} dia(s) útil(eis).
                    </p>
                  )}

                  {application.notes && <p className="application__notes">{application.notes}</p>}

                  <div className="application__actions">
                    {application.url && (
                      <a className="link" href={application.url} target="_blank" rel="noreferrer noopener">
                        Ver vaga
                      </a>
                    )}
                    <button
                      type="button"
                      className="button button--danger-ghost"
                      onClick={() => handleRemove(application.id)}
                      aria-label={`Remover candidatura ${application.role} na ${application.company}`}
                    >
                      Remover
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
