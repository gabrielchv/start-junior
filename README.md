# Start Júnior

Guia prático e ferramentas para quem está buscando a primeira vaga em tecnologia — feito para rodar inteiro no navegador, sem cadastro e sem servidor.

**Site publicado:** https://gabrielchv.github.io/start-junior/

## O que tem aqui

O app reúne três coisas que costumam ficar espalhadas em planilhas, abas abertas e anotações:

1. **Guia do júnior** — sete blocos objetivos (GitHub/portfólio, currículo para ATS, LinkedIn, onde procurar, entrevista, rotina semanal e sinais de alerta) com checklists que salvam o progresso no `localStorage`.
2. **Analisador de vaga** — cole a descrição da vaga e suas habilidades; o app mostra a compatibilidade percentual, quais habilidades você já tem, quais faltam e as palavras mais repetidas na vaga. Tudo com um dicionário local de ~80 habilidades (PT/EN, com aliases como `JS`, `Postgres`, `K8s`, `C#`) e sem nenhuma chamada a modelo ou API.
3. **Minhas candidaturas** — um organizador local de candidaturas com pipeline de status, cadência de follow-up por etapa (em dias úteis), estatísticas, exportação e importação de backup em JSON.

Nenhum dado sai do navegador: não há backend, analytics nem rede em runtime.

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
- **Follow-up em dias úteis.** Enviar candidatura na sexta e cobrar na quarta não faz sentido; `businessDaysBetween` conta apenas segunda a sexta (feriados ficam de fora de propósito — documentado em `src/lib/tracker.ts`).
- **Acessibilidade como requisito.** Navegação por teclado, skip link, labels explícitos, `aria-live` no resultado da análise, `role="progressbar"` com valor, foco visível e respeito a `prefers-reduced-motion` e `prefers-color-scheme`.
- **`base: './'` no Vite.** O mesmo build funciona em Pages de projeto (`/start-junior/`), domínio próprio ou `preview` local.

## Limites conhecidos

- O dicionário de habilidades é finito (~80 termos). Ele mostra as palavras frequentes da vaga como pista para o que ficou de fora.
- A contagem de dias úteis não considera feriados nacionais.
- Os dados ficam no navegador em que foram cadastrados; não há sincronização entre dispositivos.

## Licença

[MIT](./LICENSE)
