// Physique volontairement simple et indulgente : tout évolue en douceur,
// rien n'est jamais définitif — l'enfant peut toujours rattraper le réacteur.
//
// barres : profondeur des barres de contrôle (1 = enfoncées, réacteur calme).
// flux   : activité des neutrons, suit (1 - barres).
// temperature : suit le flux ; la surchauffe s'allume à 330 °C.
// puissance : 0 à 1000 MW selon la température ; 1 maison par tranche de 100 MW.

export type EtatReacteur = {
  barres: number
  flux: number
  temperature: number
  puissance: number
  maisons: number
  surchauffe: boolean
  arrete: boolean
}

export const TEMP_AMBIANTE = 20
export const TEMP_SURCHAUFFE = 330
export const PUISSANCE_MAX = 1000
export const NB_MAISONS = 10

export function etatInitial(): EtatReacteur {
  return {
    barres: 1,
    flux: 0,
    temperature: TEMP_AMBIANTE,
    puissance: 0,
    maisons: 0,
    surchauffe: false,
    arrete: false,
  }
}

export function regler(etat: EtatReacteur, barres: number): EtatReacteur {
  return {
    ...etat,
    barres: Math.min(1, Math.max(0, barres)),
    arrete: false,
  }
}

export function scram(etat: EtatReacteur): EtatReacteur {
  return { ...etat, barres: 1, arrete: true }
}

export function avancer(etat: EtatReacteur): EtatReacteur {
  // Le flux suit la place laissée par les barres, la température suit le flux.
  const fluxCible = 1 - etat.barres
  const flux = etat.flux + (fluxCible - etat.flux) * 0.15

  const tempCible = TEMP_AMBIANTE + flux * 380
  const temperature = etat.temperature + (tempCible - etat.temperature) * 0.08

  // 1000 MW atteints vers 300 °C : il reste une marge avant la zone rouge.
  const part = Math.min(1, Math.max(0, (temperature - 60) / 240))
  const puissance = Math.round(part * PUISSANCE_MAX)

  return {
    ...etat,
    flux,
    temperature,
    puissance,
    maisons: Math.floor((puissance / PUISSANCE_MAX) * NB_MAISONS),
    surchauffe: temperature > TEMP_SURCHAUFFE,
  }
}
