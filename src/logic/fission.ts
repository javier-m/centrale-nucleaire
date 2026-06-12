// Réaction en chaîne pas à pas, déterministe pour une graine donnée :
// la vue SVG ne fait qu'afficher l'état, toute la mécanique est ici.

export const NB_ATOMES = 16

// Au-delà, l'écran deviendrait illisible (et l'animation moche).
const MAX_NEUTRONS = 12

export type Neutron = {
  de: number | null // atome d'origine (null pour le tout premier neutron)
  vers: number // atome visé
}

export type EtatFission = {
  etape: number
  atomes: boolean[] // true = cassé
  neutrons: Neutron[] // en vol, frapperont à la prochaine étape
  cassesRecemment: number[] // cassés à la dernière étape (pour le flash)
  graine: number
  fini: boolean
}

// Générateur pseudo-aléatoire (mulberry32) : renvoie [valeur 0..1, graine suivante].
function aleatoire(graine: number): [number, number] {
  const g = (graine + 0x6d2b79f5) | 0
  let r = Math.imul(g ^ (g >>> 15), 1 | g)
  r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
  return [((r ^ (r >>> 14)) >>> 0) / 4294967296, g]
}

function choisir(indices: number[], graine: number): [number, number] {
  const [valeur, suivante] = aleatoire(graine)
  return [indices[Math.floor(valeur * indices.length)], suivante]
}

export function etatInitial(graine = 7): EtatFission {
  const [valeur, suivante] = aleatoire(graine)
  return {
    etape: 0,
    atomes: Array(NB_ATOMES).fill(false),
    neutrons: [{ de: null, vers: Math.floor(valeur * NB_ATOMES) }],
    cassesRecemment: [],
    graine: suivante,
    fini: false,
  }
}

export function avancer(etat: EtatFission): EtatFission {
  if (etat.fini) return etat

  const atomes = [...etat.atomes]
  const cassesRecemment: number[] = []
  const nouveaux: Neutron[] = []
  let graine = etat.graine

  const entiers = () =>
    atomes.flatMap((casse, i) => (casse ? [] : [i]))

  for (const neutron of etat.neutrons) {
    let cible = neutron.vers
    // Si la cible a déjà été cassée entre-temps, le neutron ricoche
    // vers un atome encore entier (la chaîne ne s'éteint jamais).
    if (atomes[cible]) {
      const restants = entiers()
      if (restants.length === 0) break
      ;[cible, graine] = choisir(restants, graine)
    }

    atomes[cible] = true
    cassesRecemment.push(cible)

    // Chaque cassure libère 2 ou 3 neutrons.
    const [valeur, suivante] = aleatoire(graine)
    graine = suivante
    const liberes = 2 + (valeur < 0.4 ? 1 : 0)

    for (let k = 0; k < liberes && nouveaux.length < MAX_NEUTRONS; k++) {
      const restants = entiers()
      if (restants.length === 0) break
      let vers: number
      ;[vers, graine] = choisir(restants, graine)
      nouveaux.push({ de: cible, vers })
    }
  }

  const fini = atomes.every(Boolean)
  return {
    etape: etat.etape + 1,
    atomes,
    neutrons: fini ? [] : nouveaux,
    cassesRecemment,
    graine,
    fini,
  }
}
