import { useMemo, useRef, useState, type FormEvent } from 'react'
import type { Skill } from '../lib/ats'
import { compareSkills, frequentTerms, type MatchResult } from '../lib/ats'

const EXAMPLE_JOB = `Desenvolvedor(a) Full Stack Júnior

Buscamos profissional para atuar no time de produtos, em regime híbrido.

Requisitos:
- Conhecimento em JavaScript e TypeScript
- Experiência com React e Node.js
- Familiaridade com Git e GitHub
- Noções de SQL e PostgreSQL
- Testes automatizados (Jest ou Vitest)
- Comunicação e trabalho em equipe
- Inglês intermediário para ler documentação

Diferenciais:
- Docker
- AWS
- Metodologias ágeis (Scrum)`

const EXAMPLE_SKILLS = `React, JavaScript, TypeScript, Node.js, Git, PostgreSQL, Jest, Docker, comunicação, inglês intermediário`

function SkillChips({ skills, tone }: { skills: Skill[]; tone: 'match' | 'missing' | 'extra' }) {
  return (
    <ul className="chips">
      {skills.map((skill) => (
        <li key={skill.id} className={`chip chip--${tone}`}>
          {skill.label}
        </li>
      ))}
    </ul>
  )
}

export function JobAnalyzer() {
  const [jobText, setJobText] = useState('')
  const [skillsText, setSkillsText] = useState('')
  const [result, setResult] = useState<MatchResult | null>(null)
  const [analyzed, setAnalyzed] = useState(false)
  const resultRef = useRef<HTMLDivElement>(null)

  const terms = useMemo(() => (result ? frequentTerms(jobText) : []), [jobText, result])

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setResult(compareSkills(jobText, skillsText))
    setAnalyzed(true)
    requestAnimationFrame(() => resultRef.current?.focus())
  }

  function handleExample() {
    setJobText(EXAMPLE_JOB)
    setSkillsText(EXAMPLE_SKILLS)
    setResult(null)
    setAnalyzed(false)
  }

  function handleClear() {
    setJobText('')
    setSkillsText('')
    setResult(null)
    setAnalyzed(false)
  }

  return (
    <div className="analyzer">
      <section className="card">
        <h2 id="analyzer-form-title">Compare a vaga com o seu perfil</h2>
        <p className="muted">
          Cole a descrição da vaga e as habilidades que você já tem (do currículo ou do LinkedIn). A comparação é
          feita no seu navegador, sem enviar nada para lugar nenhum.
        </p>
        <form onSubmit={handleSubmit} className="form">
          <div className="field">
            <label htmlFor="job-text">Descrição da vaga</label>
            <textarea
              id="job-text"
              rows={9}
              placeholder="Cole aqui os requisitos e diferenciais da vaga…"
              value={jobText}
              onChange={(event) => setJobText(event.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="skills-text">Suas habilidades</label>
            <textarea
              id="skills-text"
              rows={4}
              placeholder="Ex.: React, JavaScript, TypeScript, Node.js, Git, SQL, comunicação…"
              value={skillsText}
              onChange={(event) => setSkillsText(event.target.value)}
              required
            />
            <p className="hint">Separe por vírgulas ou linhas. Use os nomes das tecnologias, como no currículo.</p>
          </div>
          <div className="form__actions">
            <button type="submit" className="button button--primary">
              Analisar vaga
            </button>
            <button type="button" className="button button--ghost" onClick={handleExample}>
              Usar exemplo
            </button>
            <button type="button" className="button button--ghost" onClick={handleClear}>
              Limpar
            </button>
          </div>
        </form>
      </section>

      <div ref={resultRef} tabIndex={-1} aria-live="polite" className="analyzer__result">
        {analyzed && result && (
          <section className="card result">
            {result.jobSkills.length === 0 ? (
              <p className="empty-note">
                Não encontrei nenhuma habilidade conhecida nessa vaga. O dicionário cobre cerca de 80 termos comuns de
                tecnologia em português e inglês — confira se a descrição foi colada por completo.
              </p>
            ) : (
              <>
                <div className="result__top">
                  <div>
                    <p className="eyebrow">Compatibilidade com a vaga</p>
                    <p className="result__score">
                      {result.score}
                      <span>%</span>
                    </p>
                    <p className="muted">
                      {result.matched.length} de {result.jobSkills.length} habilidades da vaga estão no seu perfil.
                    </p>
                  </div>
                  <div
                    className="ring"
                    role="progressbar"
                    aria-label="Compatibilidade com a vaga"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={result.score}
                    style={{ background: `conic-gradient(var(--accent) ${result.score * 3.6}deg, var(--ring-track) 0deg)` }}
                  >
                    <span>{result.score}%</span>
                  </div>
                </div>

                <div className="bar" aria-hidden="true">
                  <span className="bar__fill" style={{ width: `${result.score}%` }} />
                </div>

                <div className="result__grid">
                  <div>
                    <h3>Você já tem ({result.matched.length})</h3>
                    {result.matched.length > 0 ? (
                      <SkillChips skills={result.matched} tone="match" />
                    ) : (
                      <p className="muted">Nenhuma das habilidades da vaga apareceu no seu perfil.</p>
                    )}
                  </div>
                  <div>
                    <h3>Faltam no seu perfil ({result.missing.length})</h3>
                    {result.missing.length > 0 ? (
                      <>
                        <SkillChips skills={result.missing} tone="missing" />
                        <p className="hint">
                          Se você domina alguma delas, escreva no currículo com o mesmo termo usado na vaga.
                        </p>
                      </>
                    ) : (
                      <p className="muted">Você cobriu todas as habilidades reconhecidas da vaga. Boa!</p>
                    )}
                  </div>
                </div>

                {result.extra.length > 0 && (
                  <div className="result__extra">
                    <h3>Do seu perfil, não citadas na vaga ({result.extra.length})</h3>
                    <SkillChips skills={result.extra} tone="extra" />
                  </div>
                )}

                {terms.length > 0 && (
                  <div className="result__terms">
                    <h3>Palavras que mais se repetem na vaga</h3>
                    <p className="hint">
                      Fora do dicionário de habilidades, mas úteis para adaptar o resumo do currículo:
                    </p>
                    <p className="terms">{terms.join(' · ')}</p>
                  </div>
                )}
              </>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
