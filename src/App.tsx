import { useEffect, useState } from 'react'
import { JobAnalyzer } from './components/JobAnalyzer'
import { Playbook } from './components/Playbook'
import { Tracker } from './components/Tracker'

type TabId = 'guia' | 'analisador' | 'candidaturas'

const TAB_IDS: readonly TabId[] = ['guia', 'analisador', 'candidaturas']

function tabFromHash(hash: string): TabId {
  const candidate = hash.replace(/^#/, '') as TabId
  return TAB_IDS.includes(candidate) ? candidate : 'guia'
}

const TABS: Array<{ id: TabId; label: string; short: string }> = [
  { id: 'guia', label: 'Guia do júnior', short: 'Guia' },
  { id: 'analisador', label: 'Analisador de vaga', short: 'Analisador' },
  { id: 'candidaturas', label: 'Minhas candidaturas', short: 'Candidaturas' },
]

const TAB_COPY: Record<TabId, { title: string; description: string }> = {
  guia: {
    title: 'Guia do júnior',
    description:
      'Sete blocos objetivos: portfólio, currículo, LinkedIn, onde procurar, entrevista, rotina semanal e sinais de alerta. Marque o que já fez — o progresso fica salvo no seu navegador.',
  },
  analisador: {
    title: 'Analisador de vaga',
    description:
      'Descubra quais palavras-chave da vaga já estão no seu perfil e quais faltam, para adaptar o currículo sem inventar nada.',
  },
  candidaturas: {
    title: 'Minhas candidaturas',
    description:
      'Um quadro pessoal para registrar cada candidatura, acompanhar a etapa e lembrar de fazer follow-up no prazo certo.',
  },
}

export default function App() {
  const [tab, setTab] = useState<TabId>(() => tabFromHash(window.location.hash))
  const copy = TAB_COPY[tab]

  useEffect(() => {
    const onHashChange = () => setTab(tabFromHash(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  function selectTab(id: TabId) {
    setTab(id)
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`)
    }
  }

  return (
    <div className="page">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <div className="shell site-header__inner">
          <a className="brand" href="#topo" onClick={() => selectTab('guia')}>
            <span className="brand__mark" aria-hidden="true">
              SJ
            </span>
            <span>
              Start <strong>Júnior</strong>
            </span>
          </a>
          <nav className="tabs" aria-label="Ferramentas">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={tab === item.id ? 'tab tab--active' : 'tab'}
                aria-current={tab === item.id ? 'page' : undefined}
                onClick={() => selectTab(item.id)}
              >
                <span className="tab__full">{item.label}</span>
                <span className="tab__short">{item.short}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main id="conteudo" className="shell">
        {tab === 'guia' && (
          <section className="hero" id="topo">
            <p className="eyebrow">Primeira vaga em tecnologia, com método</p>
            <h1>
              Seu primeiro emprego em tech,
              <br />
              sem depender da sorte.
            </h1>
            <p className="hero__lead">
              Um guia direto e três ferramentas que rodam inteiras no seu navegador: o que fazer antes de aplicar,
              quais palavras-chave da vaga faltam no seu currículo e onde você está em cada processo.
            </p>
            <ul className="hero__points">
              <li>100% local — nada é enviado para servidores</li>
              <li>Sem cadastro, sem anúncios</li>
              <li>Código aberto</li>
            </ul>
          </section>
        )}

        <section className="view" aria-labelledby="view-title">
          <div className="view__head">
            <h2 id="view-title">{copy.title}</h2>
            <p className="muted">{copy.description}</p>
          </div>
          {tab === 'guia' && <Playbook />}
          {tab === 'analisador' && <JobAnalyzer />}
          {tab === 'candidaturas' && <Tracker />}
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell site-footer__inner">
          <p>
            Start Júnior — feito por{' '}
            <a className="link" href="https://github.com/gabrielchv" target="_blank" rel="noreferrer noopener">
              Gabriel Chaves
            </a>
            . Código aberto sob licença MIT.
          </p>
          <p className="muted">Seus dados ficam no localStorage deste navegador.</p>
        </div>
      </footer>
    </div>
  )
}
