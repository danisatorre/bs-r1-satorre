function Hero({ persona }) {
  return (
    <header id="inicio" className="py-5 bg-body-tertiary">
      <div className="container py-lg-5">
        <div className="row align-items-center g-4">
          <div className="col-12 col-md-4 text-center">
            <img
              src={persona.foto}
              alt={`Foto de ${persona.nombre}`}
              className="img-fluid rounded-circle shadow border border-4 border-primary"
              width="260"
              height="260"
            />
          </div>
          <div className="col-12 col-md-8 text-center text-md-start">
            <p className="text-primary fw-semibold mb-1">Hola, soy</p>
            <h1 className="display-4 fw-bold">{persona.nombre}</h1>
            <p className="fs-4 text-body-secondary">{persona.rol}</p>
            <p className="lead">{persona.frase}</p>
            <a href="#proyectos" className="btn btn-primary btn-lg me-2 mb-2">
              Ver proyectos
            </a>
            <a href="#contacto" className="btn btn-outline-primary btn-lg mb-2">
              Contactar
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Hero
