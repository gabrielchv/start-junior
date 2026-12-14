export interface ChecklistItem {
  id: string
  text: string
}

export interface PlaybookSection {
  id: string
  icon: string
  title: string
  intro: string
  items: ChecklistItem[]
  tip: string
}

export const PLAYBOOK: PlaybookSection[] = [
  {
    id: 'portfolio',
    icon: '01',
    title: 'GitHub e portfólio',
    intro:
      'Para júnior, projeto pessoal é experiência de trabalho. Três projetos bem acabados dizem mais do que trinta exercícios soltos.',
    items: [
      { id: 'portfolio-depth', text: 'Tenha 1 ou 2 projetos que você consiga explicar linha a linha — profundidade vence quantidade.' },
      { id: 'portfolio-readme', text: 'Cada repositório tem README com: o que faz, como rodar, tecnologias e uma captura de tela ou GIF.' },
      { id: 'portfolio-pin', text: 'Fixe (pin) os melhores repositórios no seu perfil do GitHub.' },
      { id: 'portfolio-profile', text: 'Preencha o perfil: nome, bio, link do LinkedIn e e-mail de contato.' },
      { id: 'portfolio-commits', text: 'Faça commits frequentes com mensagens claras — o histórico mostra como você trabalha.' },
      { id: 'portfolio-deploy', text: 'Publique o projeto online (Vercel, GitHub Pages, Cloud Run, Render) e coloque o link no README.' },
      { id: 'portfolio-cleanup', text: 'Deixe privados trabalhos de faculdade que não representam o que você quer fazer.' },
    ],
    tip: 'Um projeto com testes, CI e README bem escrito vale mais do que dez exercícios soltos.',
  },
  {
    id: 'curriculo',
    icon: '02',
    title: 'Currículo que passa no ATS',
    intro:
      'Muitas empresas filtram currículos por software (ATS) antes de qualquer pessoa ler. Texto simples e palavras da vaga resolvem 90% disso.',
    items: [
      { id: 'cv-one-page', text: 'Uma página, fonte simples, sem tabelas, colunas ou gráficos — ATS lê texto em ordem.' },
      { id: 'cv-header', text: 'No topo: nome, cargo-alvo, cidade, e-mail, telefone, GitHub, LinkedIn e portfólio.' },
      { id: 'cv-keywords', text: 'Use as mesmas palavras da vaga (ex.: "React", não "biblioteca de interface").' },
      { id: 'cv-projects', text: 'Em cada projeto: contexto em 1 linha, o que você fez, tecnologias e resultado.' },
      { id: 'cv-verbs', text: 'Comece frases com verbos de ação: construí, implementei, automatizei, reduzi.' },
      { id: 'cv-pdf', text: 'Exporte em PDF com nome profissional (curriculo-seu-nome.pdf).' },
      { id: 'cv-review', text: 'Peça para alguém revisar e leia em voz alta para achar erros.' },
    ],
    tip: 'Passe a descrição da vaga pelo Analisador de Vaga desta página e inclua no currículo as palavras-chave que você realmente domina.',
  },
  {
    id: 'linkedin',
    icon: '03',
    title: 'LinkedIn e candidatura direta',
    intro:
      'Muitas vagas júnior são preenchidas por indicação ou abordagem direta antes de virar uma fila de candidatos.',
    items: [
      { id: 'li-headline', text: 'Título igual ao cargo que você busca (ex.: "Desenvolvedor Full Stack | React • Node").' },
      { id: 'li-about', text: 'Sobre: 4 a 6 linhas com o que você faz, tecnologias e um projeto de destaque.' },
      { id: 'li-open', text: 'Ative "Disponível para oportunidades" no LinkedIn.' },
      { id: 'li-recruiter', text: 'Ao aplicar, encontre a recrutadora da vaga e mande uma mensagem curta: quem você é, um projeto e por que a empresa.' },
      { id: 'li-referral', text: 'Peça indicação a colegas de faculdade e de comunidade — indicação é o caminho mais curto.' },
      { id: 'li-community', text: 'Participe de comunidades (Discord, Slack, meetups) e contribua com perguntas e respostas.' },
    ],
    tip: 'Mensagem que funciona: "Oi, [nome]! Vi a vaga de [cargo]. Sou dev júnior e construí [projeto] com [stack]. Posso te mostrar em 2 linhas como ele se conecta com a vaga?"',
  },
  {
    id: 'onde',
    icon: '04',
    title: 'Onde procurar vagas',
    intro:
      'Não aplique só no LinkedIn. Diversifique as fontes e priorize vagas com menos concorrência.',
    items: [
      { id: 'where-linkedin', text: 'LinkedIn Jobs filtrando por nível Júnior e pelo seu estado.' },
      { id: 'where-gupy', text: 'Gupy, Greenhouse e Lever — muitas empresas de tech usam esses portais.' },
      { id: 'where-boards', text: 'Programathor, Trampos, InfoJobs e Catho.' },
      { id: 'where-careers', text: 'Página "Trabalhe conosco" das empresas da sua região.' },
      { id: 'where-local', text: 'Prefira vagas locais ou híbridas: a concorrência é muito menor do que em remotas nacionais.' },
      { id: 'where-67', text: 'Aplique em vagas em que você cumpre uns 60% dos requisitos — nenhum júnior cumpre 100%.' },
      { id: 'where-scam', text: 'Nunca pague nada para se candidatar. Processo seletivo legítimo não tem taxa.' },
    ],
    tip: 'Candidatura sequencial também funciona: envie, registre no organizador e siga para a próxima. Volume com qualidade.',
  },
  {
    id: 'entrevista',
    icon: '05',
    title: 'Entrevista e teste técnico',
    intro:
      'Na entrevista de júnior ninguém espera que você saiba tudo. Esperam que você aprenda rápido e saiba explicar o que faz.',
    items: [
      { id: 'int-pitch', text: 'Decore uma apresentação de 1 minuto: quem você é, o que construiu e o que busca.' },
      { id: 'int-star', text: 'Use STAR (Situação, Tarefa, Ação, Resultado) para falar de cada projeto.' },
      { id: 'int-failure', text: 'Prepare uma história de um problema que te travou e como você resolveu.' },
      { id: 'int-basics', text: 'Revise o básico da sua stack: HTTP, Git, banco relacional, testes.' },
      { id: 'int-takehome', text: 'No teste prático, entregue funcionando e com README; explique decisões e trade-offs.' },
      { id: 'int-live', text: 'No live coding, fale em voz alta, peça esclarecimento e comece pelo simples.' },
      { id: 'int-questions', text: 'Pergunte: stack, tamanho do time, como é o onboarding, o que é sucesso em 90 dias.' },
      { id: 'int-thanks', text: 'Envie um agradecimento em até 24h por e-mail ou LinkedIn.' },
    ],
    tip: 'Errar uma resposta técnica não elimina; dizer que errou e mostrar como descobriria a resposta impressiona.',
  },
  {
    id: 'rotina',
    icon: '06',
    title: 'Rotina semanal',
    intro:
      'Busca de emprego é um processo com funil: entradas constantes, acompanhamento e ajustes.',
    items: [
      { id: 'routine-apply', text: 'Envie de 10 a 15 candidaturas de qualidade por semana.' },
      { id: 'routine-study', text: 'Separe 1 bloco por semana para estudar algo que apareceu nas vagas.' },
      { id: 'routine-track', text: 'Registre toda candidatura no organizador desta página.' },
      { id: 'routine-followup', text: 'Toda segunda-feira, faça os follow-ups pendentes do organizador.' },
      { id: 'routine-update', text: 'Atualize currículo e LinkedIn a cada 2 semanas com o que você aprendeu.' },
      { id: 'routine-mind', text: 'Não leve o "não" para o pessoal: processo seletivo júnior é cheio deles e não mede sua capacidade.' },
    ],
    tip: 'Meta realista: 1 entrevista a cada 10 a 15 candidaturas bem feitas. Se não houver nenhuma em 30, revise o currículo antes de aumentar o volume.',
  },
  {
    id: 'red-flags',
    icon: '07',
    title: 'Sinais de alerta',
    intro: 'Golpes e ambientes ruins existem. Reconheça cedo para não perder tempo nem dados.',
    items: [
      { id: 'red-pay', text: 'Pediram pagamento para entrevista, treinamento ou inscrição — é golpe.' },
      { id: 'red-salary', text: '"Salário a combinar" com promessa de ganhos irreais e sem CLT.' },
      { id: 'red-company', text: 'Empresa sem CNPJ, sem site ou recrutador apenas por WhatsApp.' },
      { id: 'red-bank', text: 'Pedem dados bancários ou CPF antes de qualquer proposta formal.' },
      { id: 'red-stages', text: 'Mais de 5 etapas para uma vaga júnior — sinal de processo desorganizado.' },
      { id: 'red-info', text: 'A empresa não informa contrato, benefícios ou regime de trabalho.' },
    ],
    tip: 'Pesquise a empresa no Glassdoor, no Reclame Aqui e no LinkedIn antes de mandar seus dados.',
  },
]

export const CHECKLIST_STORAGE_KEY = 'start-junior:checklist:v1'
