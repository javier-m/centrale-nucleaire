import { useEffect, useState } from 'react'
import { BoutonRetour } from '../components/BoutonRetour'
import { FissionAnimation } from '../components/FissionAnimation'
import { textes } from '../data/textes'
import {
  avancer,
  etatInitial,
  NB_ATOMES,
  type EtatFission,
} from '../logic/fission'

type Props = {
  onRetour: () => void
}

export function Atome({ onRetour }: Props) {
  const [etat, setEtat] = useState<EtatFission | null>(null)
  const [ralenti, setRalenti] = useState(false)

  const dureeEtape = ralenti ? 2400 : 900
  const lancer = () => setEtat(etatInitial(Date.now() & 0xffff))

  useEffect(() => {
    if (!etat || etat.fini) return
    const id = setInterval(
      () => setEtat((e) => (e ? avancer(e) : e)),
      dureeEtape,
    )
    return () => clearInterval(id)
  }, [etat, dureeEtape])

  const casses = etat ? etat.atomes.filter(Boolean).length : 0

  return (
    <main className="ecran ecran-atome">
      <BoutonRetour onRetour={onRetour} />
      <h1>{textes.atome.titre}</h1>

      <div className="cartes-texte">
        <p className="carte-texte">{textes.atome.intro}</p>
        <p className="carte-texte">{textes.atome.fission}</p>
      </div>

      <div className="zone-fission">
        {etat ? (
          <FissionAnimation etat={etat} dureeEtape={dureeEtape} />
        ) : (
          <FissionAnimation etat={etatInitial(1)} dureeEtape={0} />
        )}

        <p className="compteur" aria-live="polite">
          {textes.atome.compteur} {casses} / {NB_ATOMES}
        </p>
        {etat?.fini && <p className="etape-chemin">{textes.atome.bravoFini}</p>}

        <div className="barre-boutons">
          {etat === null ? (
            <button type="button" className="bouton-action" onClick={lancer}>
              {textes.atome.boutonLancer}
            </button>
          ) : (
            <button type="button" className="bouton-action" onClick={lancer}>
              {textes.atome.boutonRejouer}
            </button>
          )}
          <button
            type="button"
            className="bouton-action bouton-secondaire"
            aria-pressed={ralenti}
            onClick={() => setRalenti(!ralenti)}
          >
            {textes.atome.boutonRalenti}
          </button>
        </div>
      </div>
    </main>
  )
}
