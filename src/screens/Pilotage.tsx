import { BoutonRetour } from '../components/BoutonRetour'
import { textes } from '../data/textes'

type Props = {
  onRetour: () => void
}

export function Pilotage({ onRetour }: Props) {
  return (
    <main className="ecran ecran-pilotage">
      <BoutonRetour onRetour={onRetour} />
      <h1>{textes.pilotage.titre}</h1>
    </main>
  )
}
