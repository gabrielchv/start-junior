import { CHECKLIST_STORAGE_KEY, PLAYBOOK } from '../data/playbook'
import { useLocalStorageState } from '../hooks/useLocalStorageState'

export function Playbook() {
  const [checked, setChecked] = useLocalStorageState<string[]>(CHECKLIST_STORAGE_KEY, [])
  const checkedSet = new Set(checked)
  const totalItems = PLAYBOOK.reduce((sum, section) => sum + section.items.length, 0)
  const doneItems = PLAYBOOK.reduce(
    (sum, section) => sum + section.items.filter((item) => checkedSet.has(item.id)).length,
    0,
  )
  const overall = totalItems === 0 ? 0 : Math.round((doneItems / totalItems) * 100)

  function toggle(id: string) {
    setChecked((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    )
  }

  return (
    <div className="playbook">
      <div className="progress-card">
        <div className="progress-card__head">
          <div>
            <p className="eyebrow">Seu progresso</p>
            <p className="progress-card__count">
              <strong>{doneItems}</strong> de {totalItems} itens concluídos
            </p>
          </div>
          <button
            type="button"
            className="button button--ghost"
            onClick={() => setChecked([])}
            disabled={doneItems === 0}
          >
            Limpar marcações
          </button>
        </div>
        <div
          className="bar"
          role="progressbar"
          aria-label="Progresso do guia"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={overall}
        >
          <span className="bar__fill" style={{ width: `${overall}%` }} />
        </div>
      </div>

      <div className="playbook__grid">
        {PLAYBOOK.map((section) => {
          const sectionDone = section.items.filter((item) => checkedSet.has(item.id)).length
          return (
            <section className="card playbook__section" key={section.id} aria-labelledby={`section-${section.id}`}>
              <header className="playbook__header">
                <span className="playbook__icon" aria-hidden="true">
                  {section.icon}
                </span>
                <div>
                  <h2 id={`section-${section.id}`}>{section.title}</h2>
                  <p className="playbook__progress">
                    {sectionDone}/{section.items.length} concluídos
                  </p>
                </div>
              </header>
              <p className="playbook__intro">{section.intro}</p>
              <ul className="checklist">
                {section.items.map((item) => {
                  const id = `check-${item.id}`
                  return (
                    <li key={item.id}>
                      <label htmlFor={id} className={checkedSet.has(item.id) ? 'check check--done' : 'check'}>
                        <input
                          id={id}
                          type="checkbox"
                          checked={checkedSet.has(item.id)}
                          onChange={() => toggle(item.id)}
                        />
                        <span>{item.text}</span>
                      </label>
                    </li>
                  )
                })}
              </ul>
              <p className="tip">
                <strong>Dica:</strong> {section.tip}
              </p>
            </section>
          )
        })}
      </div>
    </div>
  )
}
