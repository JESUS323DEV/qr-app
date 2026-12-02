import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import PanelAjustesCarta from './PanelAjustesCarta'
import { getCarta } from '../../../cartas'

/* La casilla "Mostrar alérgenos" del panel Grupos de una carta: sale marcada, y al desmarcarla guarda mostrarAlergenos en false (y al marcarla, quita el cambio). */

afterEach(cleanup)

function montar(cambiosExtra = {}) {
  const cambiarExtra = vi.fn()
  render(<PanelAjustesCarta datosEnBruto={getCarta('tumi')} cambiosExtra={cambiosExtra} cambiarExtra={cambiarExtra} preguntar={() => {}} />)
  return cambiarExtra
}

describe('Mostrar alérgenos', () => {
  it('sale marcada por defecto y, al desmarcarla, guarda false', () => {
    const cambiarExtra = montar()
    const casilla = screen.getByLabelText(/Mostrar alérgenos/)
    expect(casilla.checked).toBe(true)
    fireEvent.click(casilla)
    expect(cambiarExtra).toHaveBeenLastCalledWith('mostrarAlergenos', false)
  })

  it('con el cambio guardado sale desmarcada y, al marcarla, quita el cambio', () => {
    const cambiarExtra = montar({ mostrarAlergenos: false })
    const casilla = screen.getByLabelText(/Mostrar alérgenos/)
    expect(casilla.checked).toBe(false)
    fireEvent.click(casilla)
    expect(cambiarExtra).toHaveBeenLastCalledWith('mostrarAlergenos', undefined)
  })
})
