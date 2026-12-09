function About({ persona }) {
  return (
    <section id="sobre-mi" className="py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <h2 className="text-center mb-4">Sobre mí</h2>
            <p className="fs-5">{persona.sobreMi}</p>
            <ul className="list-unstyled d-flex flex-wrap gap-3 mt-3">
              <li className="badge text-bg-primary p-2">
                <i className="bi bi-geo-alt me-1"></i>
                {persona.ciudad}
              </li>
              <li className="badge text-bg-success p-2">
                <i className="bi bi-mortarboard me-1"></i>
                {persona.rol}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
