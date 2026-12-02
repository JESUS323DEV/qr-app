import { useState } from 'react'
import { Bean, ChevronDown, Droplet, Egg, Fish, Flower2, Grape, Milk, Nut, Salad, Shell, Shrimp, Sprout, Squirrel, Wheat } from 'lucide-react'
import { ALERGENOS } from '../../cartas'

/* Los alérgenos de los platos de una carta, en todos los estilos: debajo de la descripción (no pegados a ella), una línea "Alérgenos" que al tocarla
   enseña un icono por cada uno con su nombre debajo. El nombre va siempre escrito: algunos iconos (mostaza, sésamo, apio...) no se entienden solos.
   Los colores los hereda del plato (currentColor), así que vale en cualquier estilo. */

// Un icono de lucide por alérgeno (las 14 claves de ALERGENOS en src/cartas)
export const ICONOS_ALERGENO = {
  gluten: Wheat,
  crustaceos: Shrimp,
  huevo: Egg,
  pescado: Fish,
  cacahuetes: Nut,
  soja: Bean,
  lacteos: Milk,
  frutos: Squirrel,
  apio: Salad,
  mostaza: Droplet,
  sesamo: Sprout,
  sulfitos: Grape,
  altramuces: Flower2,
  moluscos: Shell,
}

/* lista: las claves de los alérgenos del plato (['gluten', 'huevo']). className: el sitio y el color de esta línea en cada estilo.
   El toque no sube al plato (en Galería el plato abre la foto en grande). */
export function AlergenosDePlato({ lista, className = '' }) {
  const [abierto, setAbierto] = useState(false)
  const claves = (lista ?? []).filter(a => ALERGENOS[a])
  if (!claves.length) return null
  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={abierto}
        onClick={e => {
          e.stopPropagation()
          setAbierto(v => !v)
        }}
        className="inline-flex items-center gap-[0.2rem] text-[0.78rem] font-semibold underline underline-offset-[0.2em]"
      >
        Alérgenos
        <ChevronDown className={`h-[0.85rem] w-[0.85rem] transition-transform ${abierto ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {abierto && (
        <ul className="mt-[0.35rem] flex flex-wrap gap-x-[0.8rem] gap-y-[0.4rem]">
          {claves.map(a => {
            const Icono = ICONOS_ALERGENO[a]
            return (
              <li key={a} className="flex min-w-[3.4rem] flex-col items-center gap-[0.1rem] text-center text-[0.65rem] leading-tight">
                <Icono className="h-[1.15rem] w-[1.15rem]" strokeWidth={2} aria-hidden="true" />
                {ALERGENOS[a].nombre}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

/* La carta tal como se ve: con la casilla "Mostrar alérgenos" desmarcada (mostrarAlergenos: false, en Grupos del Editor), los platos salen sin alérgenos y,
   con ellos, desaparecen los iconos y el enlace "Ver alérgenos" de cada estilo. Los alérgenos de los datos no se tocan: al volver a marcarla, vuelven. */
export const conAlergenos = carta => {
  if (carta?.mostrarAlergenos !== false || !Array.isArray(carta.secciones)) return carta
  return { ...carta, secciones: carta.secciones.map(s => ({ ...s, platos: (s.platos ?? []).map(p => ({ ...p, alergenos: [] })) })) }
}
