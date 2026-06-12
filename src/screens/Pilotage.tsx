import { useEffect, useState } from 'react'
import { BoutonRetour } from '../components/BoutonRetour'
import { ControlRods } from '../components/ControlRods'
import { textes } from '../data/textes'
import {
  avancer,
  etatInitial,
  NB_MAISONS,
  PUISSANCE_MAX,
  regler,
  scram,
  TEMP_SURCHAUFFE,
  type EtatReacteur,
} from '../logic/reacteur'

type Props = {
  onRetour: () => void
}

const TIC_MS = 100
const TEMP_MAX_JAUGE = 420

export function Pilotage({ onRetour }: Props) {
  const [etat, setEtat] = useState<EtatReacteur>(etatInitial)

  useEffect(() => {
    const id = setInterval(() => setEtat((e) => avancer(e)), TIC_MS)
    return () => clearInterval(id)
  }, [])

  const sorties = Math.round((1 - etat.barres) * 100)
  const chaleur = Math.min(1, Math.max(0, (etat.temperature - 20) / 380))
  const bravo = etat.maisons === NB_MAISONS && !etat.surchauffe

  return (
    <main className="ecran ecran-pilotage">
      <BoutonRetour onRetour={onRetour} />
      <h1>{textes.pilotage.titre}</h1>
      <p className="sous-titre">{textes.pilotage.consigne}</p>

      <div className="salle-commande">
        <svg
          className="diagramme coeur-reacteur"
          viewBox="0 0 360 420"
          role="img"
          aria-label="Cœur du réacteur avec ses barres de contrôle"
        >
          {/* Cuve */}
          <rect
            x="60"
            y="60"
            width="240"
            height="320"
            rx="34"
            fill="#7f8fa6"
            stroke="#5a6a82"
            strokeWidth="6"
          />
          {/* Eau : du bleu (froide) à l'orange (brûlante) */}
          <rect x="78" y="78" width="204" height="284" rx="22" fill="#6db5f5" />
          <rect
            x="78"
            y="78"
            width="204"
            height="284"
            rx="22"
            fill="#ff8c5a"
            opacity={chaleur}
            style={{ transition: 'opacity 0.4s' }}
          />
          {/* Cœur : lueur proportionnelle au flux de neutrons */}
          <rect
            x="105"
            y="210"
            width="150"
            height="130"
            rx="14"
            fill="#ffa726"
            opacity={0.2 + 0.8 * etat.flux}
          />
          {/* Barres de contrôle : elles glissent hors du cœur quand on les sort */}
          {[130, 172, 214].map((x) => (
            <rect
              key={x}
              x={x}
              y={66}
              width="16"
              height="190"
              rx="6"
              fill="#37474f"
              style={{
                transform: `translateY(${-130 * (sorties / 100)}px)`,
                transition: 'transform 0.3s',
              }}
            />
          ))}
          {/* Couvercle */}
          <rect x="48" y="40" width="264" height="26" rx="12" fill="#5a6a82" />
        </svg>

        <div className="pupitre">
          <ControlRods
            sorties={sorties}
            onChange={(v) => setEtat(regler(etat, 1 - v / 100))}
          />

          <div className="jauge">
            <span className="jauge-titre">
              {textes.pilotage.labelPuissance} : {etat.puissance} MW
            </span>
            <div className="jauge-fond">
              <div
                className="jauge-barre jauge-puissance"
                style={{ width: `${(etat.puissance / PUISSANCE_MAX) * 100}%` }}
              />
            </div>
          </div>

          <div className="jauge">
            <span className="jauge-titre">
              {textes.pilotage.labelTemperature} :{' '}
              {Math.round(etat.temperature)} °C
            </span>
            <div className="jauge-fond jauge-temperature">
              {/* Zone rouge à partir du seuil de surchauffe */}
              <div
                className="zone-rouge"
                style={{
                  left: `${(TEMP_SURCHAUFFE / TEMP_MAX_JAUGE) * 100}%`,
                }}
              />
              <div
                className="jauge-barre jauge-temp"
                style={{
                  width: `${Math.min(100, (etat.temperature / TEMP_MAX_JAUGE) * 100)}%`,
                }}
              />
            </div>
          </div>

          <p className="compteur">
            {textes.pilotage.labelMaisons} : {etat.maisons} / {NB_MAISONS}
          </p>
          <div className="village" aria-hidden="true">
            {Array.from({ length: NB_MAISONS }, (_, i) => (
              <span
                key={i}
                className={`maison${i < etat.maisons ? ' allumee' : ''}`}
              >
                🏡
              </span>
            ))}
          </div>

          <button
            type="button"
            className="bouton-action bouton-scram"
            onClick={() => setEtat(scram(etat))}
          >
            {textes.pilotage.boutonScram}
          </button>

          <div className="messages" aria-live="polite">
            {etat.arrete && (
              <p className="message message-scram">
                {textes.pilotage.messageScram}
              </p>
            )}
            {etat.surchauffe && (
              <p className="message message-alerte">
                {textes.pilotage.messageSurchauffe}
              </p>
            )}
            {bravo && (
              <p className="message message-bravo">
                {textes.pilotage.messageBravo}
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
