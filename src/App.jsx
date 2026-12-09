import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import { persona, habilidades } from './data/datos'

function App() {
  return (
    <>
      <Navbar nombre={persona.nombre} />
      <main>
        <Hero persona={persona} />
        <About persona={persona} />
        <Skills habilidades={habilidades} />
      </main>
    </>
  )
}

export default App