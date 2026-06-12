import { BoutonRetour } from '../components/BoutonRetour'
import { textes } from '../data/textes'

type Props = {
  onRetour: () => void
}

export function Centrale({ onRetour }: Props) {
  return (
    <main className="ecran ecran-centrale">
      <BoutonRetour onRetour={onRetour} />
      <h1>{textes.centrale.titre}</h1>
    </main>
  )
}
