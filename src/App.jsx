import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { persona } from './data/datos'

function App() {
  return (
    <>
      <Navbar nombre={persona.nombre} />
      <main>
        <Hero persona={persona} />
      </main>
    </>
  )
}

export default App