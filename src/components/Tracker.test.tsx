import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { STORAGE_KEY, type Application } from '../lib/tracker'
import { Tracker } from './Tracker'

describe('Tracker', () => {
  it('shows an empty state when nothing is stored', () => {
    render(<Tracker />)
    expect(screen.getByText('Nenhuma candidatura registrada ainda.')).toBeInTheDocument()
  })

  it('adds an application, persists it and updates the status', async () => {
    const user = userEvent.setup()
    render(<Tracker />)

    await user.type(screen.getByLabelText('Empresa'), 'Acme Tech')
    await user.type(screen.getByLabelText('Cargo'), 'Dev Júnior')
    await user.click(screen.getByRole('button', { name: 'Adicionar' }))

    const card = screen.getByText('Dev Júnior').closest('li')!
    expect(within(card).getByText('Acme Tech')).toBeInTheDocument()
    expect(screen.getByText('Próximo follow-up em 5 dia(s) útil(eis).')).toBeInTheDocument()

    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as Application[]
    expect(stored).toHaveLength(1)
    expect(stored[0].company).toBe('Acme Tech')

    await user.selectOptions(screen.getByLabelText('Status de Dev Júnior na Acme Tech'), 'interview')
    expect(screen.getByText('Próximo follow-up em 2 dia(s) útil(eis).')).toBeInTheDocument()
  })

  it('validates required fields', async () => {
    const user = userEvent.setup()
    render(<Tracker />)
    await user.click(screen.getByRole('button', { name: 'Adicionar' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Preencha empresa e cargo')
  })

  it('flags a follow-up that is due and removes an application', async () => {
    const old = new Date(Date.now() - 20 * 86_400_000).toISOString()
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        { id: '1', company: 'Beta', role: 'Estágio Dev', status: 'applied', updatedAt: old },
      ]),
    )
    const user = userEvent.setup()
    render(<Tracker />)

    expect(screen.getByText(/Follow-up pendente:/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Remover candidatura Estágio Dev na Beta/ }))
    expect(screen.getByText('Nenhuma candidatura registrada ainda.')).toBeInTheDocument()
  })
})
