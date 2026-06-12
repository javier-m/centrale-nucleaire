import type { KeyboardEvent } from 'react'
import { textes, type PartieId } from '../data/textes'

type Props = {
  partieActive: PartieId | null
  surbrillance: PartieId | null
  onChoisirPartie: (partie: PartieId) => void
}

// Centre (cx, cy) et niveau de zoom de chaque partie, en coordonnées du viewBox.
const zooms: Record<PartieId, { cx: number; cy: number; s: number }> = {
  reacteur: { cx: 165, cy: 430, s: 2.1 },
  generateurVapeur: { cx: 292, cy: 405, s: 2.1 },
  turbine: { cx: 505, cy: 462, s: 2.1 },
  alternateur: { cx: 648, cy: 462, s: 2.1 },
  tourRefroidissement: { cx: 820, cy: 410, s: 1.5 },
}

export function PlantDiagram({
  partieActive,
  surbrillance,
  onChoisirPartie,
}: Props) {
  const zoom = partieActive ? zooms[partieActive] : null
  // Amène le point (cx, cy) au centre du viewBox (500, 310), agrandi s fois.
  const transform = zoom
    ? `translate(${500 - zoom.s * zoom.cx}px, ${310 - zoom.s * zoom.cy}px) scale(${zoom.s})`
    : 'none'

  const groupe = (partie: PartieId) => ({
    role: 'button',
    tabIndex: 0,
    'aria-label': textes.centrale.parties[partie].nom,
    className: `partie${surbrillance === partie ? ' surbrillance' : ''}`,
    onClick: () => onChoisirPartie(partie),
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        onChoisirPartie(partie)
      }
    },
  })

  return (
    <svg
      className={`diagramme${partieActive ? ' zoome' : ''}`}
      viewBox="0 0 1000 620"
      role="img"
      aria-label="Schéma animé de la centrale nucléaire"
    >
      <g className="scene" style={{ transform }}>
        {/* Sol */}
        <rect x="0" y="540" width="1000" height="80" fill="#8fd694" />
        <rect x="0" y="540" width="1000" height="10" fill="#79c787" />

        {/* Tour de refroidissement (dessinée d'abord : à l'arrière-plan) */}
        <g {...groupe('tourRefroidissement')}>
          <path
            d="M 750,540 C 778,460 778,380 760,300 L 880,300 C 862,380 862,460 890,540 Z"
            fill="#e8e4df"
            stroke="#c4bdb4"
            strokeWidth="5"
          />
          <ellipse cx="820" cy="300" rx="60" ry="12" fill="#d4cec7" />
          {/* Panache de vapeur d'eau */}
          <circle className="nuage" cx="800" cy="275" r="26" fill="#ffffff" />
          <circle
            className="nuage nuage-2"
            cx="835"
            cy="270"
            r="32"
            fill="#ffffff"
          />
          <circle
            className="nuage nuage-3"
            cx="815"
            cy="260"
            r="22"
            fill="#ffffff"
          />
          <text x="820" y="585" textAnchor="middle" className="etiquette">
            la tour
          </text>
        </g>

        {/* Tuyaux de refroidissement entre la salle des machines et la tour */}
        <path
          d="M 560,524 L 800,524"
          className="flux flux-tiede"
          stroke="#ffb46b"
          strokeWidth="8"
        />
        <path
          d="M 800,534 L 560,534"
          className="flux flux-frais"
          stroke="#7cc6ff"
          strokeWidth="8"
        />

        {/* Bâtiment réacteur : dôme en béton (vue en coupe) */}
        <path
          d="M 70,540 L 70,310 A 145,145 0 0 1 360,310 L 360,540 Z"
          fill="#efece8"
          stroke="#b3aca4"
          strokeWidth="10"
        />

        {/* Réacteur : cuve, cœur et barres de contrôle */}
        <g {...groupe('reacteur')}>
          <rect
            x="105"
            y="350"
            width="110"
            height="170"
            rx="22"
            fill="#7f8fa6"
            stroke="#5a6a82"
            strokeWidth="4"
          />
          <rect
            className="coeur-lueur"
            x="125"
            y="405"
            width="70"
            height="90"
            rx="8"
            fill="#ffa726"
          />
          {[138, 158, 178].map((x) => (
            <rect
              key={x}
              x={x}
              y="356"
              width="8"
              height="70"
              rx="3"
              fill="#37474f"
            />
          ))}
          <text x="160" y="585" textAnchor="middle" className="etiquette">
            le réacteur
          </text>
        </g>

        {/* Circuit primaire : eau brûlante (aller) et refroidie (retour) */}
        <path
          d="M 215,385 C 240,375 245,370 262,365"
          className="flux flux-chaud"
          stroke="#ff6b4a"
          strokeWidth="10"
        />
        <path
          d="M 262,490 C 245,492 240,488 215,480"
          className="flux flux-froid"
          stroke="#4aa3ff"
          strokeWidth="10"
        />

        {/* Générateur de vapeur */}
        <g {...groupe('generateurVapeur')}>
          <rect
            x="255"
            y="305"
            width="75"
            height="210"
            rx="26"
            fill="#c9d6e8"
            stroke="#5a6a82"
            strokeWidth="4"
          />
          <path
            d="M 270,470 q 22,-12 0,-26 q -22,-14 0,-26 q 22,-12 0,-26 q -22,-14 0,-26"
            fill="none"
            stroke="#ff8c5a"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <text x="292" y="585" textAnchor="middle" className="etiquette">
            la vapeur
          </text>
        </g>

        {/* Tuyau de vapeur vers la turbine */}
        <path
          d="M 292,305 L 292,240 L 505,240 L 505,415"
          className="flux flux-vapeur"
          stroke="#eceff1"
          strokeWidth="12"
        />

        {/* Salle des machines */}
        <rect
          x="430"
          y="400"
          width="290"
          height="140"
          rx="10"
          fill="#f7efdb"
          stroke="#d9c08c"
          strokeWidth="4"
        />

        {/* Turbine */}
        <g {...groupe('turbine')}>
          <circle
            cx="505"
            cy="462"
            r="48"
            fill="#e8eef7"
            stroke="#5a6a82"
            strokeWidth="5"
          />
          <g className="turbine-pales">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <rect
                key={angle}
                x="500"
                y="424"
                width="10"
                height="38"
                rx="5"
                fill="#5a6a82"
                transform={`rotate(${angle} 505 462)`}
              />
            ))}
            <circle cx="505" cy="462" r="10" fill="#37474f" />
          </g>
          <text x="505" y="585" textAnchor="middle" className="etiquette">
            la turbine
          </text>
        </g>

        {/* Arbre de transmission */}
        <rect x="551" y="455" width="52" height="14" rx="7" fill="#5a6a82" />

        {/* Alternateur */}
        <g {...groupe('alternateur')}>
          <rect
            x="601"
            y="427"
            width="95"
            height="70"
            rx="14"
            fill="#ffd93d"
            stroke="#c9a227"
            strokeWidth="4"
          />
          <text
            x="648"
            y="475"
            textAnchor="middle"
            fontSize="38"
            aria-hidden="true"
          >
            ⚡
          </text>
          <text x="648" y="585" textAnchor="middle" className="etiquette">
            l'alternateur
          </text>
        </g>

        {/* Ligne électrique : pylône, fil et maison allumée */}
        <line
          x1="730"
          y1="455"
          x2="730"
          y2="540"
          stroke="#8d6e63"
          strokeWidth="8"
        />
        <line
          x1="712"
          y1="468"
          x2="748"
          y2="468"
          stroke="#8d6e63"
          strokeWidth="6"
        />
        <path
          d="M 696,460 Q 713,452 730,460 Q 830,500 924,505"
          className="fil-electrique"
          stroke="#ffd93d"
          strokeWidth="5"
        />
        <g>
          <rect x="920" y="490" width="64" height="50" fill="#fff3e0" stroke="#bf8f5f" strokeWidth="4" />
          <polygon points="912,492 952,462 992,492" fill="#e57373" stroke="#c62828" strokeWidth="3" />
          <rect className="fenetre" x="940" y="505" width="22" height="20" fill="#ffd93d" />
        </g>
      </g>
    </svg>
  )
}
