import { BoutonRetour } from '../components/BoutonRetour'
import { textes } from '../data/textes'

type Props = {
  onRetour: () => void
}

export function Atome({ onRetour }: Props) {
  return (
    <main className="ecran ecran-atome">
      <BoutonRetour onRetour={onRetour} />
      <h1>{textes.atome.titre}</h1>
    </main>
  )
}
