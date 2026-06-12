import type { EtatFission } from '../logic/fission'

type Props = {
  etat: EtatFission
  dureeEtape: number
}

// Position du centre de l'atome i sur une grille 4 × 4.
function position(i: number): { x: number; y: number } {
  return { x: 80 + (i % 4) * 133, y: 70 + Math.floor(i / 4) * 115 }
}

function Noyau({ casse, flash }: { casse: boolean; flash: boolean }) {
  if (!casse) {
    // Noyau entier : un petit tas de billes serrées.
    return (
      <g>
        <circle r="26" fill="#a78bfa" />
        <circle cx="-7" cy="-6" r="9" fill="#8b5cf6" />
        <circle cx="8" cy="-5" r="9" fill="#c4b5fd" />
        <circle cx="0" cy="8" r="9" fill="#8b5cf6" />
        <circle cx="-10" cy="7" r="7" fill="#c4b5fd" />
        <circle cx="11" cy="8" r="7" fill="#8b5cf6" />
      </g>
    )
  }
  return (
    <g>
      {flash && <circle className="eclat" r="34" fill="#ffb13d" />}
      {/* Deux fragments écartés */}
      <circle cx="-16" cy="-4" r="13" fill="#8b5cf6" opacity="0.85" />
      <circle cx="15" cy="6" r="13" fill="#c4b5fd" opacity="0.85" />
    </g>
  )
}

export function FissionAnimation({ etat, dureeEtape }: Props) {
  return (
    <svg
      className="diagramme fission"
      viewBox="0 0 560 460"
      role="img"
      aria-label="Réaction en chaîne : des neutrons cassent des noyaux"
    >
      {etat.atomes.map((casse, i) => {
        const { x, y } = position(i)
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <Noyau casse={casse} flash={etat.cassesRecemment.includes(i)} />
          </g>
        )
      })}

      {etat.neutrons.map((neutron, i) => {
        const depart =
          neutron.de === null
            ? { x: -30, y: position(neutron.vers).y }
            : position(neutron.de)
        const arrivee = position(neutron.vers)
        return (
          <circle
            key={`${etat.etape}-${i}`}
            className="neutron-vol"
            r="8"
            fill="#37474f"
            style={{
              ['--x0' as string]: `${depart.x}px`,
              ['--y0' as string]: `${depart.y}px`,
              ['--x1' as string]: `${arrivee.x}px`,
              ['--y1' as string]: `${arrivee.y}px`,
              animationDuration: `${dureeEtape}ms`,
            }}
          />
        )
      })}
    </svg>
  )
}
