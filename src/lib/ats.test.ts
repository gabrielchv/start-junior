import { describe, expect, it } from 'vitest'
import { compareSkills, extractSkills, frequentTerms, normalize } from './ats'

function ids(text: string): string[] {
  return extractSkills(text).map((skill) => skill.id)
}

describe('normalize', () => {
  it('lowercases and strips accents', () => {
    expect(normalize('Comunicação Ágil')).toBe('comunicacao agil')
  })
})

describe('extractSkills', () => {
  it('finds skills in order of appearance', () => {
    expect(ids('React, Node.js e TypeScript')).toEqual(['react', 'node', 'typescript'])
  })

  it('does not match "java" inside "javascript"', () => {
    expect(ids('JavaScript')).toEqual(['javascript'])
    expect(ids('Java')).toEqual(['java'])
    expect(ids('JavaScript e Java')).toEqual(['javascript', 'java'])
  })

  it('resolves aliases', () => {
    expect(ids('JS, TS, Postgres, K8s')).toEqual(['javascript', 'typescript', 'postgresql', 'kubernetes'])
    expect(ids('C# e C++')).toEqual(['csharp', 'cpp'])
  })

  it('matches multi-word and accented terms', () => {
    expect(ids('Trabalho em equipe e comunicação')).toEqual(['teamwork', 'communication'])
    expect(ids('Metodologias ágeis com Scrum')).toEqual(['agile', 'scrum'])
  })

  it('returns nothing for empty or unrelated text', () => {
    expect(ids('')).toEqual([])
    expect(ids('Buscamos pessoa organizada e pontual.')).toEqual([])
  })
})

describe('compareSkills', () => {
  it('scores the overlap between posting and candidate', () => {
    const result = compareSkills('Requisitos: React, Node.js, SQL, Docker', 'React, Node.js')
    expect(result.jobSkills.map((skill) => skill.id)).toEqual(['react', 'node', 'sql', 'docker'])
    expect(result.matched.map((skill) => skill.id)).toEqual(['react', 'node'])
    expect(result.missing.map((skill) => skill.id)).toEqual(['sql', 'docker'])
    expect(result.score).toBe(50)
    expect(result.extra).toEqual([])
  })

  it('reports candidate skills not mentioned in the posting', () => {
    const result = compareSkills('Vaga com React', 'React, Python')
    expect(result.matched.map((skill) => skill.id)).toEqual(['react'])
    expect(result.extra.map((skill) => skill.id)).toEqual(['python'])
  })

  it('returns score 0 when the posting names no known skill', () => {
    const result = compareSkills('Vaga para pessoa organizada', 'React, Python')
    expect(result.jobSkills).toEqual([])
    expect(result.score).toBe(0)
    expect(result.extra.map((skill) => skill.id)).toEqual(['react', 'python'])
  })

  it('is case and accent insensitive', () => {
    const result = compareSkills('INGLÊS E COMUNICAÇÃO', 'ingles, comunicacao')
    expect(result.score).toBe(100)
    expect(result.missing).toEqual([])
  })
})

describe('frequentTerms', () => {
  it('returns repeated non-stopword terms, most frequent first', () => {
    const text = 'Time de pagamentos. O time de pagamentos cuida dos pagamentos internacionais. Para o time.'
    expect(frequentTerms(text)[0]).toBe('pagamentos')
    expect(frequentTerms(text)).not.toContain('time')
  })

  it('ignores words that appear only once', () => {
    expect(frequentTerms('React Docker Kubernetes AWS')).toEqual([])
  })
})
