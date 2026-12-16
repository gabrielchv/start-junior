# Start Júnior

Aplicação web estática em português com três ferramentas para busca e acompanhamento de vagas em tecnologia. Roda inteira no navegador: sem backend, sem cadastro e sem chamadas de rede em runtime.

**Site publicado:** https://gabrielchv.github.io/start-junior/

## Funcionalidades

1. **Guia** — sete seções (GitHub e portfólio, currículo para ATS, LinkedIn, onde procurar vagas, entrevista e teste técnico, rotina semanal e sinais de alerta) com checklists cujo progresso é salvo no `localStorage`.
2. **Analisador de vaga** — compara a descrição de uma vaga com as habilidades informadas e mostra a compatibilidade percentual, as habilidades presentes no perfil, as que faltam e os termos mais repetidos na vaga. Usa um dicionário local de ~80 habilidades (PT/EN, com aliases como `JS`, `Postgres`, `K8s`, `C#`), sem nenhuma chamada a modelo ou API.
3. **Organizador de candidaturas** — registra candidaturas com pipeline de status, cadência de follow-up por etapa (em dias úteis), estatísticas e exportação/importação de backup em JSON.

Nenhum dado sai do navegador: não há analytics, cookies nem persistência no servidor.

## Stack

| Camada | Escolha |
| --- | --- |
| UI | React 19 + TypeScript 6 |
| Build | Vite 8 (export estático em `dist/`) |
| Testes | Vitest 5 + Testing Library + jsdom |
| Lint | ESLint 10 (flat config) + typescript-eslint |
| Deploy | GitHub Actions → GitHub Pages |

## Rodando localmente

```bash
npm install
npm run dev        # servidor de desenvolvimento
npm test           # 34 testes (lógica + componentes)
npm run lint       # eslint
npm run build      # type-check + build de produção em dist/
npm run preview    # serve dist/ localmente
```

## Estrutura

```text
src/
  lib/
    ats.ts             normalização, dicionário de habilidades, extração, score e termos frequentes
    tracker.ts         status, cálculo de dias úteis, follow-up, estatísticas, validação e storage
  data/
    playbook.ts        conteúdo do guia em PT-BR
  hooks/
    useLocalStorageState.ts
  components/
    Playbook.tsx
    JobAnalyzer.tsx
    Tracker.tsx
  test/setup.ts
.github/workflows/
  ci.yml               lint + testes + build em todo push/PR
  deploy.yml           build e deploy do Pages a partir da main
```

## Decisões de projeto

- **Tudo determinístico.** O analisador usa regexes com fronteira de palavra e normalização de acentos/case em vez de IA. Funciona offline, não custa nada e o resultado é auditável. Um teste cobre o caso clássico: `Java` não pode casar dentro de `JavaScript`, e `Node.js` não pode casar com o alias `js`.
- **Dados só no navegador.** `localStorage` com chave versionada, leitura validada (`isValidApplication`) e tolerância a JSON corrompido. O backup em JSON é o caminho para migrar de máquina.
- **Follow-up em dias úteis.** `businessDaysBetween` conta apenas segunda a sexta (feriados ficam de fora de propósito — documentado em `src/lib/tracker.ts`).
- **Acessibilidade como requisito.** Navegação por teclado, skip link, labels explícitos, `aria-live` no resultado da análise, `role="progressbar"` com valor, foco visível e respeito a `prefers-reduced-motion` e `prefers-color-scheme`.
- **`base: './'` no Vite.** O mesmo build funciona em Pages de projeto (`/start-junior/`), domínio próprio ou `preview` local.

## Limites conhecidos

- O dicionário de habilidades é finito (~80 termos). Ele mostra as palavras frequentes da vaga como pista para o que ficou de fora.
- A contagem de dias úteis não considera feriados nacionais.
- Os dados ficam no navegador em que foram cadastrados; não há sincronização entre dispositivos.

## Licença

[MIT](./LICENSE)
