import { BoutonRetour } from '../components/BoutonRetour'
import { textes } from '../data/textes'

type Props = {
  onRetour: () => void
}

export function Quiz({ onRetour }: Props) {
  return (
    <main className="ecran ecran-quiz">
      <BoutonRetour onRetour={onRetour} />
      <h1>{textes.quiz.titre}</h1>
    </main>
  )
}
