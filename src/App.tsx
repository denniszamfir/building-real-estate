import { lazy, Suspense, useEffect, useState } from 'react'
import { metaOf } from './lib/pagini.ts'
import { useRoute } from './lib/router.ts'
import { Shell } from './ui/Shell.tsx'
import Laborator from './pages/Laborator.tsx'
import Materiale from './pages/Materiale.tsx'
import Dictionar from './pages/Dictionar.tsx'

const Casa = lazy(() => import('./pages/Casa.tsx')), Lectii = lazy(() => import('./pages/Lectii.tsx')), Lectie = lazy(() => import('./pages/Lectie.tsx')), Preturi = lazy(() => import('./pages/Preturi.tsx')), Despre = lazy(() => import('./pages/Despre.tsx'))

export function App() {
  const r = useRoute(), [dark, setDark] = useState(false)
  useEffect(() => { scrollTo(0, 0); if (r.page !== 'casa' && r.page !== 'lectii') setDark(false) }, [r.page, 'id' in r ? r.id : ''])
  useEffect(() => {
    const m = metaOf(r)
    document.title = m.title
    document.querySelector('meta[name=description]')?.setAttribute('content', m.description)
  }, [r.page, 'id' in r ? r.id : ''])
  const page = (() => {
    switch (r.page) {
      case 'casa': return <Casa onDark={setDark} />
      case 'lectii': return <Lectii onDark={setDark} />
      case 'lectie': return <Lectie key={r.id} id={r.id} />
      case 'materiale': case 'material': case 'comparatii': case 'comparatie': return <Materiale />
      case 'laborator': case 'lab': return <Laborator />
      case 'dictionar': return <Dictionar />
      case 'preturi': return <Preturi />
      case 'despre': return <Despre />
    }
  })()
  if (r.page === 'lectie') return <Suspense fallback={<div className="page" />}>{page}</Suspense>
  return <Shell dark={dark}><Suspense fallback={<div className="page"><p className="wrap mute">Se încarcă...</p></div>}>{page}</Suspense></Shell>
}
