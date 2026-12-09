function Skills({ habilidades }) {
  return (
    <section id="habilidades" className="py-5">
      <div className="container">
        <h2 className="text-center mb-4">Habilidades</h2>
        <div className="row g-4">
          {habilidades.map((habilidad) => (
            <div className="col-12 col-md-6" key={habilidad.nombre}>
              <div className="d-flex justify-content-between mb-1">
                <span className="fw-semibold">{habilidad.nombre}</span>
                <span className="text-body-secondary">{habilidad.nivel}%</span>
              </div>
              <div
                className="progress"
                role="progressbar"
                aria-label={habilidad.nombre}
                aria-valuenow={habilidad.nivel}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <div className={`progress-bar ${habilidad.color}`} style={{ width: `${habilidad.nivel}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
