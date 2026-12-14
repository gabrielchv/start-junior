import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { JobAnalyzer } from './JobAnalyzer'

describe('JobAnalyzer', () => {
  it('analyzes the example posting against the example skills', async () => {
    const user = userEvent.setup()
    render(<JobAnalyzer />)

    await user.click(screen.getByRole('button', { name: 'Usar exemplo' }))
    await user.click(screen.getByRole('button', { name: 'Analisar vaga' }))

    expect(screen.getByRole('progressbar', { name: 'Compatibilidade com a vaga' })).toHaveAttribute(
      'aria-valuenow',
      '63',
    )
    expect(screen.getByText('Você já tem (10)')).toBeInTheDocument()
    expect(screen.getByText('Faltam no seu perfil (6)')).toBeInTheDocument()
    expect(screen.getByText('SQL')).toBeInTheDocument()
    expect(screen.getByText('Trabalho em equipe')).toBeInTheDocument()
  })

  it('explains when the posting has no recognizable skill', async () => {
    const user = userEvent.setup()
    render(<JobAnalyzer />)

    await user.type(screen.getByLabelText('Descrição da vaga'), 'Vaga para pessoa pontual e organizada')
    await user.type(screen.getByLabelText('Suas habilidades'), 'React')
    await user.click(screen.getByRole('button', { name: 'Analisar vaga' }))

    expect(screen.getByText(/Não encontrei nenhuma habilidade conhecida/)).toBeInTheDocument()
  })
})
