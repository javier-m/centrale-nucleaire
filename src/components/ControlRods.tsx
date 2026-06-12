import { textes } from '../data/textes'

type Props = {
  sorties: number // 0 (barres enfoncées) à 100 (complètement sorties)
  onChange: (sorties: number) => void
}

// Un vrai <input range> : utilisable au doigt comme à la souris, et au clavier.
export function ControlRods({ sorties, onChange }: Props) {
  return (
    <label className="commande-barres">
      <span className="commande-titre">
        {textes.pilotage.labelBarres} : {sorties}%
      </span>
      <input
        type="range"
        min="0"
        max="100"
        step="1"
        value={sorties}
        aria-label={textes.pilotage.labelBarres}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  )
}
