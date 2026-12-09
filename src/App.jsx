import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import ProjectCard from './components/ProjectCard'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { persona, habilidades, proyectos, redes } from './data/datos'

function App() {
  return (
    <>
      <Navbar nombre={persona.nombre} />
      <main>
        <Hero persona={persona} />
        <About persona={persona} />
        <Skills habilidades={habilidades} />
        <section id="proyectos" className="py-5 bg-body-tertiary">
          <div className="container">
            <h2 className="text-center mb-4">Proyectos</h2>
            <div className="row g-4">
              {proyectos.map((proyecto) => (
                <div className="col-12 col-md-6 col-lg-4" key={proyecto.id}>
                  <ProjectCard proyecto={proyecto} />
                </div>
              ))}
            </div>
          </div>
        </section>
        <Contact persona={persona} />
      </main>
      <Footer nombre={persona.nombre} redes={redes} />
    </>
  )
}

export default App