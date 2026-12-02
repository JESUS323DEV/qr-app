import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { ALERGENOS } from '../../cartas'
import { AlergenosDePlato, ICONOS_ALERGENO, conAlergenos } from './Alergenos'

/* Los alérgenos de los platos: el desplegable con iconos y la carta sin ellos cuando se desmarca "Mostrar alérgenos". */

afterEach(cleanup)

describe('ICONOS_ALERGENO', () => {
  it('hay un icono para cada uno de los 14 alérgenos, y ninguno de más', () => {
    expect(Object.keys(ICONOS_ALERGENO).sort()).toEqual(Object.keys(ALERGENOS).sort())
    for (const clave of Object.keys(ALERGENOS)) expect(ICONOS_ALERGENO[clave], clave).toBeTruthy()
  })
})

describe('AlergenosDePlato', () => {
  it('sin alérgenos no pinta nada', () => {
    const { container } = render(<AlergenosDePlato lista={[]} />)
    expect(container.innerHTML).toBe('')
    cleanup()
    const otra = render(<AlergenosDePlato />)
    expect(otra.container.innerHTML).toBe('')
  })

  it('cerrado solo enseña la línea Alérgenos; al tocarla salen los nombres con su icono, y al volver a tocarla se esconden', () => {
    const { container } = render(<AlergenosDePlato lista={['gluten', 'lacteos']} />)
    const boton = screen.getByRole('button', { name: 'Alérgenos' })
    expect(boton.getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByText('Gluten')).toBeNull()
    fireEvent.click(boton)
    expect(boton.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByText('Gluten')).toBeTruthy()
    expect(screen.getByText('Lácteos')).toBeTruthy()
    expect(container.querySelectorAll('li svg')).toHaveLength(2)
    fireEvent.click(boton)
    expect(screen.queryByText('Gluten')).toBeNull()
  })

  it('ignora una clave que no es un alérgeno y no sube el toque al plato', () => {
    let toques = 0
    render(
      <div onClick={() => toques++}>
        <AlergenosDePlato lista={['inventado', 'huevo']} />
      </div>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Alérgenos' }))
    expect(screen.getByText('Huevo')).toBeTruthy()
    expect(screen.queryByText('inventado')).toBeNull()
    expect(toques).toBe(0)
  })
})

describe('conAlergenos', () => {
  const carta = {
    diseno: 'revista',
    secciones: [{ nombre: 'Tapas', platos: [{ nombre: 'Croquetas', alergenos: ['gluten', 'lacteos'] }, { nombre: 'Ensalada', alergenos: [] }] }],
  }

  it('con mostrarAlergenos en false deja los platos sin alérgenos, sin tocar la carta original', () => {
    const sin = conAlergenos({ ...carta, mostrarAlergenos: false })
    expect(sin.secciones[0].platos.every(p => p.alergenos.length === 0)).toBe(true)
    expect(sin.secciones[0].platos[0].nombre).toBe('Croquetas')
    expect(carta.secciones[0].platos[0].alergenos).toEqual(['gluten', 'lacteos'])
  })

  it('sin el dato, o en true, devuelve la misma carta', () => {
    expect(conAlergenos(carta)).toBe(carta)
    const conTrue = { ...carta, mostrarAlergenos: true }
    expect(conAlergenos(conTrue)).toBe(conTrue)
  })

  it('una carta sin secciones o sin carta se queda como está', () => {
    expect(conAlergenos(undefined)).toBeUndefined()
    const sinSecciones = { mostrarAlergenos: false }
    expect(conAlergenos(sinSecciones)).toBe(sinSecciones)
  })
})
