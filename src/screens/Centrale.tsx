import { useState } from 'react'
import { BoutonRetour } from '../components/BoutonRetour'
import { PlantDiagram } from '../components/PlantDiagram'
import { textes, type PartieId } from '../data/textes'

type Props = {
  onRetour: () => void
}

export function Centrale({ onRetour }: Props) {
  const [partieActive, setPartieActive] = useState<PartieId | null>(null)
  // Index de l'étape du chemin de l'énergie ; chemin.length = message final.
  const [etape, setEtape] = useState<number | null>(null)

  const { chemin, parties } = textes.centrale
  const guideEnCours = etape !== null && etape < chemin.length
  const guideTermine = etape === chemin.length

  const choisirPartie = (partie: PartieId) => {
    setPartieActive(partie)
    setEtape(null)
  }

  const fermer = () => {
    setPartieActive(null)
    setEtape(null)
  }

  return (
    <main className="ecran ecran-centrale">
      <BoutonRetour onRetour={onRetour} />
      <h1>{textes.centrale.titre}</h1>
      <p className="sous-titre">{textes.centrale.consigne}</p>

      <div className="zone-centrale">
        <PlantDiagram
          partieActive={partieActive}
          surbrillance={guideEnCours ? chemin[etape].partie : null}
          onChoisirPartie={choisirPartie}
        />

        {partieActive !== null && (
          <aside className="panneau">
            <h2>{parties[partieActive].nom}</h2>
            <p>{parties[partieActive].explication}</p>
            <p className="fun-fact">
              <strong>{textes.centrale.funFactTitre}</strong>{' '}
              {parties[partieActive].funFact}
            </p>
            <button type="button" className="bouton-action" onClick={fermer}>
              {textes.centrale.boutonFermer}
            </button>
          </aside>
        )}

        {guideEnCours && (
          <aside className="panneau">
            <p className="etape-chemin">{chemin[etape].texte}</p>
            <button
              type="button"
              className="bouton-action"
              onClick={() => setEtape(etape + 1)}
            >
              {textes.centrale.boutonSuite}
            </button>
          </aside>
        )}

        {guideTermine && (
          <aside className="panneau">
            <p className="etape-chemin">{textes.centrale.cheminTermine}</p>
            <button type="button" className="bouton-action" onClick={fermer}>
              {textes.centrale.boutonFermer}
            </button>
          </aside>
        )}

        {partieActive === null && etape === null && (
          <button
            type="button"
            className="bouton-action bouton-chemin"
            onClick={() => setEtape(0)}
          >
            {textes.centrale.boutonChemin}
          </button>
        )}
      </div>
    </main>
  )
}
