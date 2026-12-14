/**
 * Deterministic keyword matcher for job postings.
 *
 * The goal is to show, without any API or model call, which skills a posting
 * asks for, which of them already appear in the candidate's skill list, and
 * which are missing — so the resume can mirror the posting's vocabulary.
 */

export interface Skill {
  id: string
  label: string
  aliases: string[]
}

export const SKILLS: Skill[] = [
  { id: 'javascript', label: 'JavaScript', aliases: ['javascript', 'js', 'ecmascript'] },
  { id: 'typescript', label: 'TypeScript', aliases: ['typescript', 'ts'] },
  { id: 'react', label: 'React', aliases: ['react', 'react.js', 'reactjs'] },
  { id: 'react-native', label: 'React Native', aliases: ['react native', 'react-native'] },
  { id: 'nextjs', label: 'Next.js', aliases: ['next.js', 'nextjs', 'next js'] },
  { id: 'vue', label: 'Vue', aliases: ['vue', 'vue.js', 'vuejs', 'vue 3'] },
  { id: 'angular', label: 'Angular', aliases: ['angular', 'angularjs'] },
  { id: 'svelte', label: 'Svelte', aliases: ['svelte', 'sveltekit'] },
  { id: 'html', label: 'HTML', aliases: ['html', 'html5'] },
  { id: 'css', label: 'CSS', aliases: ['css', 'css3'] },
  { id: 'tailwind', label: 'Tailwind CSS', aliases: ['tailwind', 'tailwind css', 'tailwindcss'] },
  { id: 'sass', label: 'Sass/SCSS', aliases: ['sass', 'scss'] },
  { id: 'node', label: 'Node.js', aliases: ['node', 'node.js', 'nodejs'] },
  { id: 'express', label: 'Express', aliases: ['express.js', 'expressjs', 'node express'] },
  { id: 'nestjs', label: 'NestJS', aliases: ['nest.js', 'nestjs', 'nest js'] },
  { id: 'python', label: 'Python', aliases: ['python'] },
  { id: 'django', label: 'Django', aliases: ['django'] },
  { id: 'flask', label: 'Flask', aliases: ['flask'] },
  { id: 'fastapi', label: 'FastAPI', aliases: ['fastapi'] },
  { id: 'java', label: 'Java', aliases: ['java'] },
  { id: 'spring', label: 'Spring Boot', aliases: ['spring', 'spring boot', 'springboot'] },
  { id: 'kotlin', label: 'Kotlin', aliases: ['kotlin'] },
  { id: 'csharp', label: 'C# / .NET', aliases: ['c#', 'csharp', '.net', 'dotnet', 'asp.net'] },
  { id: 'cpp', label: 'C++', aliases: ['c++', 'cpp'] },
  { id: 'php', label: 'PHP', aliases: ['php'] },
  { id: 'laravel', label: 'Laravel', aliases: ['laravel'] },
  { id: 'ruby', label: 'Ruby / Rails', aliases: ['ruby', 'ruby on rails', 'rails'] },
  { id: 'go', label: 'Go', aliases: ['golang', 'go lang'] },
  { id: 'rust', label: 'Rust', aliases: ['rust'] },
  { id: 'flutter', label: 'Flutter', aliases: ['flutter', 'dart'] },
  { id: 'swift', label: 'Swift', aliases: ['swift', 'swiftui'] },
  { id: 'sql', label: 'SQL', aliases: ['sql', 'sqlite'] },
  { id: 'mysql', label: 'MySQL', aliases: ['mysql'] },
  { id: 'postgresql', label: 'PostgreSQL', aliases: ['postgresql', 'postgres'] },
  { id: 'mongodb', label: 'MongoDB', aliases: ['mongodb', 'mongo'] },
  { id: 'redis', label: 'Redis', aliases: ['redis'] },
  { id: 'git', label: 'Git', aliases: ['git', 'github', 'gitlab'] },
  { id: 'docker', label: 'Docker', aliases: ['docker', 'containers'] },
  { id: 'kubernetes', label: 'Kubernetes', aliases: ['kubernetes', 'k8s'] },
  { id: 'linux', label: 'Linux / Shell', aliases: ['linux', 'unix', 'bash', 'shell'] },
  { id: 'aws', label: 'AWS', aliases: ['aws', 'amazon web services'] },
  { id: 'gcp', label: 'Google Cloud', aliases: ['gcp', 'google cloud', 'google cloud platform'] },
  { id: 'azure', label: 'Azure', aliases: ['azure', 'microsoft azure'] },
  { id: 'terraform', label: 'Terraform', aliases: ['terraform'] },
  { id: 'ci-cd', label: 'CI/CD', aliases: ['ci/cd', 'cicd', 'github actions', 'gitlab ci', 'jenkins', 'integracao continua'] },
  { id: 'rest', label: 'APIs REST', aliases: ['rest', 'rest api', 'restful', 'api rest', 'apis rest', 'api restful'] },
  { id: 'graphql', label: 'GraphQL', aliases: ['graphql'] },
  { id: 'microservices', label: 'Microsserviços', aliases: ['microsservicos', 'microsservico', 'microservices', 'microservice'] },
  { id: 'testing', label: 'Testes automatizados', aliases: ['testes automatizados', 'teste automatizado', 'testes unitarios', 'teste unitario', 'tdd', 'bdd', 'unit tests', 'testing'] },
  { id: 'jest', label: 'Jest / Vitest', aliases: ['jest', 'vitest'] },
  { id: 'junit', label: 'JUnit', aliases: ['junit'] },
  { id: 'pytest', label: 'Pytest', aliases: ['pytest'] },
  { id: 'cypress', label: 'Cypress', aliases: ['cypress'] },
  { id: 'playwright', label: 'Playwright', aliases: ['playwright'] },
  { id: 'selenium', label: 'Selenium', aliases: ['selenium'] },
  { id: 'scrum', label: 'Scrum', aliases: ['scrum'] },
  { id: 'kanban', label: 'Kanban', aliases: ['kanban'] },
  { id: 'agile', label: 'Metodologias ágeis', aliases: ['agil', 'ageis', 'metodologias ageis', 'metodologia agil', 'agile', 'metodos ageis'] },
  { id: 'english', label: 'Inglês', aliases: ['ingles', 'english'] },
  { id: 'spanish', label: 'Espanhol', aliases: ['espanhol', 'spanish'] },
  { id: 'communication', label: 'Comunicação', aliases: ['comunicacao', 'communication', 'boa comunicacao'] },
  { id: 'teamwork', label: 'Trabalho em equipe', aliases: ['trabalho em equipe', 'teamwork', 'colaboracao', 'colaborative'] },
  { id: 'problem-solving', label: 'Resolução de problemas', aliases: ['resolucao de problemas', 'problem solving', 'raciocinio logico', 'raciocinio analitico'] },
  { id: 'proactivity', label: 'Proatividade', aliases: ['proatividade', 'proativo', 'proativa', 'proactive'] },
  { id: 'attention', label: 'Atenção a detalhes', aliases: ['atencao a detalhes', 'atencao aos detalhes', 'detalhista', 'attention to detail'] },
  { id: 'learning', label: 'Vontade de aprender', aliases: ['vontade de aprender', 'facilidade de aprendizado', 'aprendizagem continua', 'aprender rapido', 'willingness to learn'] },
  { id: 'oop', label: 'Orientação a objetos / SOLID', aliases: ['orientacao a objetos', 'poo', 'oop', 'solid', 'design patterns', 'padroes de projeto'] },
  { id: 'data-structures', label: 'Estruturas de dados e algoritmos', aliases: ['estrutura de dados', 'estruturas de dados', 'algoritmos', 'algorithms', 'data structures'] },
  { id: 'security', label: 'Segurança da informação', aliases: ['seguranca da informacao', 'seguranca de aplicacoes', 'owasp', 'application security'] },
  { id: 'open-source', label: 'Open source', aliases: ['open source', 'codigo aberto'] },
  { id: 'power-bi', label: 'Power BI', aliases: ['power bi', 'powerbi'] },
  { id: 'excel', label: 'Excel / Planilhas', aliases: ['excel', 'microsoft excel', 'planilhas'] },
  { id: 'firebase', label: 'Firebase', aliases: ['firebase'] },
  { id: 'supabase', label: 'Supabase', aliases: ['supabase'] },
  { id: 'rabbitmq', label: 'RabbitMQ', aliases: ['rabbitmq'] },
  { id: 'kafka', label: 'Kafka', aliases: ['kafka'] },
  { id: 'websockets', label: 'WebSockets', aliases: ['websocket', 'websockets', 'stomp'] },
  { id: 'nginx', label: 'Nginx / Servidores web', aliases: ['nginx', 'apache'] },
  { id: 'figma', label: 'Figma / UI', aliases: ['figma'] },
  { id: 'accessibility', label: 'Acessibilidade', aliases: ['acessibilidade', 'accessibility', 'wcag'] },
  { id: 'responsive', label: 'Design responsivo', aliases: ['design responsivo', 'responsivo', 'responsiva', 'responsive'] },
]

export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function aliasPattern(alias: string): RegExp {
  const escaped = escapeRegExp(normalize(alias))
  // A leading dot exclusion stops "js"/"ts" aliases from matching file
  // extensions and compound names like "Node.js" or "index.ts".
  const before = normalize(alias).startsWith('.') ? '\\p{L}\\p{N}_' : '\\p{L}\\p{N}_.'
  return new RegExp(`(?<![${before}])${escaped}(?![\\p{L}\\p{N}_])`, 'u')
}

interface PreparedSkill {
  skill: Skill
  patterns: RegExp[]
  firstAlias: string
}

const PREPARED: PreparedSkill[] = SKILLS.map((skill) => ({
  skill,
  patterns: skill.aliases.map(aliasPattern),
  firstAlias: normalize(skill.aliases[0] ?? skill.label),
}))

/** Returns every dictionary skill mentioned in the text, ordered by first appearance. */
export function extractSkills(text: string, dictionary: PreparedSkill[] = PREPARED): Skill[] {
  const normalized = normalize(text)
  if (!normalized.trim()) return []

  const hits: Array<{ skill: Skill; index: number }> = []
  for (const entry of dictionary) {
    let first = -1
    let matchIndex = Number.POSITIVE_INFINITY
    for (const pattern of entry.patterns) {
      const found = normalized.search(pattern)
      if (found >= 0 && found < matchIndex) {
        matchIndex = found
        first = found
      }
    }
    if (first >= 0) {
      hits.push({ skill: entry.skill, index: matchIndex })
    }
  }

  return hits.sort((a, b) => a.index - b.index).map((hit) => hit.skill)
}

export interface MatchResult {
  /** Skills the posting asks for, in order of appearance. */
  jobSkills: Skill[]
  /** Posting skills also found in the candidate's skill text. */
  matched: Skill[]
  /** Posting skills not found in the candidate's skill text. */
  missing: Skill[]
  /** Candidate skills not mentioned in the posting. */
  extra: Skill[]
  /** 0–100; 0 when the posting names no known skill. */
  score: number
}

export function compareSkills(jobText: string, candidateText: string): MatchResult {
  const jobSkills = extractSkills(jobText)
  const candidateSkills = extractSkills(candidateText)
  const candidateIds = new Set(candidateSkills.map((skill) => skill.id))
  const jobIds = new Set(jobSkills.map((skill) => skill.id))

  const matched = jobSkills.filter((skill) => candidateIds.has(skill.id))
  const missing = jobSkills.filter((skill) => !candidateIds.has(skill.id))
  const extra = candidateSkills.filter((skill) => !jobIds.has(skill.id))
  const score = jobSkills.length === 0 ? 0 : Math.round((matched.length / jobSkills.length) * 100)

  return { jobSkills, matched, missing, extra, score }
}

const STOPWORDS = new Set(
  [
    'a', 'o', 'e', 'de', 'da', 'do', 'das', 'dos', 'em', 'no', 'na', 'nos', 'nas', 'um', 'uma',
    'uns', 'umas', 'para', 'por', 'com', 'sem', 'sobre', 'entre', 'que', 'se', 'ao', 'aos',
    'as', 'os', 'como', 'mais', 'menos', 'muito', 'muita', 'muitos', 'muitas', 'seu', 'sua',
    'seus', 'suas', 'nosso', 'nossa', 'este', 'esta', 'isso', 'esse', 'essa', 'ser', 'sao',
    'ter', 'tem', 'ha', 'ou', 'nao', 'sim', 'ja', 'tambem', 'quando', 'onde', 'porque',
    'the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'on', 'for', 'with', 'is', 'are', 'be',
    'will', 'you', 'your', 'we', 'our', 'at', 'as', 'by', 'from', 'this', 'that', 'it', 'its',
    'experience', 'experiencia', 'conhecimento', 'conhecimentos', 'habilidade', 'habilidades',
    'vaga', 'vagas', 'trabalho', 'empresa', 'area', 'atuacao', 'profissional', 'nivel',
    'junior', 'pleno', 'senior', 'desenvolvimento', 'desenvolvedor', 'desenvolvedora',
    'time', 'equipe', 'pessoa', 'pessoas', 'atuar', 'atuando', 'buscamos', 'regime', 'nossa',
  ],
)

/**
 * Frequent words in the posting that are not dictionary skills — a fallback
 * that surfaces domain words like "pagamentos" or "saude" for the candidate
 * to mirror when they are relevant.
 */
export function frequentTerms(text: string, limit = 8): string[] {
  const normalized = normalize(text)
  const counts = new Map<string, number>()
  for (const raw of normalized.split(/[^\p{L}\p{N}+#]+/u)) {
    const word = raw.trim()
    if (word.length < 4 || STOPWORDS.has(word)) continue
    counts.set(word, (counts.get(word) ?? 0) + 1)
  }
  return [...counts.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word]) => word)
}
