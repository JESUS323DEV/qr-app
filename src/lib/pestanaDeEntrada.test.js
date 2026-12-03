import { describe, expect, it } from 'vitest'
import { pestanaDeEntrada } from './pestanaDeEntrada'

const restaurante = [{ tipo: 'inicio' }, { tipo: 'menu' }, { tipo: 'horario' }, { tipo: 'reservar' }]
const belleza = [{ tipo: 'inicio' }, { tipo: 'servicios' }, { tipo: 'horario' }, { tipo: 'cita' }]

describe('pestanaDeEntrada', () => {
  it('sin nada en la dirección, la primera', () => {
    expect(pestanaDeEntrada(restaurante, null)).toBe(0)
    expect(pestanaDeEntrada(restaurante, '')).toBe(0)
  })

  it('menu, carta, menú con tilde y en mayúsculas abren el menú', () => {
    for (const p of ['menu', 'carta', 'Menú', 'MENU', ' menu ']) expect(pestanaDeEntrada(restaurante, p), p).toBe(1)
  })

  it('en belleza, menu y ofertas abren Servicios, y reservar abre Pedir cita', () => {
    expect(pestanaDeEntrada(belleza, 'menu')).toBe(1)
    expect(pestanaDeEntrada(belleza, 'ofertas')).toBe(1)
    expect(pestanaDeEntrada(belleza, 'reservar')).toBe(3)
    expect(pestanaDeEntrada(restaurante, 'cita')).toBe(3)
  })

  it('horario abre Horario', () => {
    expect(pestanaDeEntrada(restaurante, 'horario')).toBe(2)
  })

  it('una palabra que no corresponde a ninguna pestaña, o una miniweb sin ella, deja la primera', () => {
    expect(pestanaDeEntrada(restaurante, 'loquesea')).toBe(0)
    expect(pestanaDeEntrada([{ tipo: 'inicio' }], 'menu')).toBe(0)
    expect(pestanaDeEntrada(undefined, 'menu')).toBe(0)
  })
})
