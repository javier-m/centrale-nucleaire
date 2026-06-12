import { useState } from 'react'
import { Accueil } from './screens/Accueil'
import { Atome } from './screens/Atome'
import { Centrale } from './screens/Centrale'
import { Pilotage } from './screens/Pilotage'
import { Quiz } from './screens/Quiz'

export type Ecran = 'accueil' | 'centrale' | 'atome' | 'pilotage' | 'quiz'

function App() {
  const [ecran, setEcran] = useState<Ecran>('accueil')
  const retourAccueil = () => setEcran('accueil')

  switch (ecran) {
    case 'centrale':
      return <Centrale onRetour={retourAccueil} />
    case 'atome':
      return <Atome onRetour={retourAccueil} />
    case 'pilotage':
      return <Pilotage onRetour={retourAccueil} />
    case 'quiz':
      return <Quiz onRetour={retourAccueil} />
    case 'accueil':
      return <Accueil onChoisir={setEcran} />
  }
}

export default App
