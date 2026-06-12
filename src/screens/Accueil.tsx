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

export function Accueil({ onChoisir }: Props) {
  return (
    <main className="ecran ecran-accueil">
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
