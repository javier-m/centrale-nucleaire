import { textes } from '../data/textes'

type Props = {
  onRetour: () => void
}

export function BoutonRetour({ onRetour }: Props) {
  return (
    <button type="button" className="bouton-retour" onClick={onRetour}>
      <span aria-hidden="true">⬅️</span> {textes.nav.retourAccueil}
    </button>
  )
}
