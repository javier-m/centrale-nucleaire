// Captures d'écran de vérification visuelle (laptop + téléphone).
// Usage : npm run dev -- --port 5180, puis `node scripts/captures.mjs [dossier]`
import { chromium } from 'playwright'

const base = 'http://localhost:5180'
const dossier = process.argv[2] ?? '/tmp/centrale-shots'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })

await page.goto(base)
await page.screenshot({ path: `${dossier}/accueil-laptop.png` })

await page.getByRole('button', { name: 'Visite la centrale' }).click()
await page.waitForTimeout(600)
await page.screenshot({ path: `${dossier}/centrale-laptop.png` })

await page.getByRole('button', { name: 'Le réacteur' }).click()
await page.waitForTimeout(900)
await page.screenshot({ path: `${dossier}/centrale-zoom-reacteur.png` })

await page.getByRole('button', { name: "J'ai compris !" }).click()
await page.getByRole('button', { name: "Retour à l'accueil" }).click()
await page.getByRole('button', { name: "C'est quoi un atome ?" }).click()
await page.getByRole('button', { name: 'Lance le neutron !' }).click()
await page.waitForTimeout(2300)
await page.screenshot({ path: `${dossier}/atome-reaction.png` })

await page.getByRole('button', { name: "Retour à l'accueil" }).click()
await page.getByRole('button', { name: 'Pilote le réacteur' }).click()
await page
  .getByRole('slider', { name: 'Barres de contrôle sorties' })
  .fill('75')
await page.waitForTimeout(4000)
await page.screenshot({ path: `${dossier}/pilotage-en-chauffe.png` })

await page.getByRole('button', { name: "Retour à l'accueil" }).click()
await page.getByRole('button', { name: 'Le grand quiz' }).click()
await page.getByRole('button', { name: 'Le noyau devient tout bleu' }).click()
await page.screenshot({ path: `${dossier}/quiz-presque.png` })

const phone = await browser.newPage({ viewport: { width: 375, height: 720 } })
await phone.goto(base)
await phone.screenshot({ path: `${dossier}/accueil-phone.png` })
await phone.getByRole('button', { name: 'Visite la centrale' }).click()
await phone.waitForTimeout(600)
await phone.screenshot({ path: `${dossier}/centrale-phone.png`, fullPage: true })

await phone.getByRole('button', { name: "Retour à l'accueil" }).click()
await phone.getByRole('button', { name: 'Pilote le réacteur' }).click()
await phone.screenshot({ path: `${dossier}/pilotage-phone.png`, fullPage: true })

await phone.getByRole('button', { name: "Retour à l'accueil" }).click()
await phone.getByRole('button', { name: 'Le grand quiz' }).click()
await phone.screenshot({ path: `${dossier}/quiz-phone.png`, fullPage: true })

// Vue tablette
const tablette = await browser.newPage({ viewport: { width: 768, height: 1024 } })
await tablette.goto(base)
await tablette.screenshot({ path: `${dossier}/accueil-tablette.png` })
await tablette.getByRole('button', { name: 'Visite la centrale' }).click()
await tablette.waitForTimeout(600)
await tablette.screenshot({ path: `${dossier}/centrale-tablette.png` })

await browser.close()
