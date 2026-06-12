import { textes } from '../data/textes'
import type { Ecran } from '../App'

type Props = {
  onChoisir: (ecran: Ecran) => void
}

const activites: { ecran: Ecran; label: string; emoji: string }[] = [
  { ecran: 'centrale', label: textes.accueil.boutons.centrale, emoji: '🏭' },
  { ecran: 'atome', label: textes.accueil.boutons.atome, emoji: '⚛️' },
  { ecran: 'pilotage', label: textes.accueil.boutons.pilotage, emoji: '🎛️' },
  { ecran: 'quiz', label: textes.accueil.boutons.quiz, emoji: '⭐' },
]

// Petite centrale animée, purement décorative.
function MiniCentrale() {
  return (
    <svg className="hero-centrale" viewBox="0 0 360 190" aria-hidden="true">
      <circle cx="320" cy="38" r="22" fill="#ffd93d" />
      <rect x="0" y="160" width="360" height="30" rx="8" fill="#8fd694" />
      {/* Dôme du réacteur */}
      <path
        d="M 40,165 L 40,90 A 50,50 0 0 1 140,90 L 140,165 Z"
        fill="#efece8"
        stroke="#b3aca4"
        strokeWidth="6"
      />
      {/* Tour de refroidissement et son panache */}
      <path
        d="M 180,165 C 192,130 192,100 184,70 L 236,70 C 228,100 228,130 240,165 Z"
        fill="#e8e4df"
        stroke="#c4bdb4"
        strokeWidth="4"
      />
      <circle className="nuage" cx="200" cy="58" r="13" fill="#ffffff" />
      <circle className="nuage nuage-2" cx="218" cy="54" r="16" fill="#ffffff" />
      <circle className="nuage nuage-3" cx="208" cy="48" r="11" fill="#ffffff" />
      {/* Fil électrique vers la maison */}
      <path
        d="M 140,120 Q 230,140 296,140"
        className="fil-electrique"
        stroke="#ffd93d"
        strokeWidth="4"
      />
      <rect x="290" y="128" width="40" height="34" fill="#fff3e0" stroke="#bf8f5f" strokeWidth="3" />
      <polygon points="285,130 310,110 335,130" fill="#e57373" stroke="#c62828" strokeWidth="2" />
      <rect className="fenetre" x="303" y="138" width="14" height="13" fill="#ffd93d" />
    </svg>
  )
}

export function Accueil({ onChoisir }: Props) {
  return (
    <main className="ecran ecran-accueil">
      <MiniCentrale />
      <h1>{textes.app.titre}</h1>
      <p className="sous-titre">{textes.app.sousTitre}</p>
      <div className="grille-activites">
        {activites.map(({ ecran, label, emoji }) => (
          <button
            key={ecran}
            type="button"
            className="carte-activite"
            onClick={() => onChoisir(ecran)}
          >
            <span className="carte-emoji" aria-hidden="true">
              {emoji}
            </span>
            {label}
          </button>
        ))}
      </div>
    </main>
  )
}
