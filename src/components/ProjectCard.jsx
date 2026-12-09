function ProjectCard({ proyecto }) {
  return (
    <article className="card h-100 shadow-sm">
      <img src={proyecto.imagen} className="card-img-top" alt={proyecto.titulo} />
      <div className="card-body d-flex flex-column">
        <h3 className="card-title h5">{proyecto.titulo}</h3>
        <p className="card-text">{proyecto.descripcion}</p>
        <div className="mb-3">
          {proyecto.tecnologias.map((tecnologia) => (
            <span className="badge text-bg-secondary me-1" key={tecnologia}>
              {tecnologia}
            </span>
          ))}
        </div>
        <a href={proyecto.enlace} className="btn btn-primary mt-auto" target="_blank" rel="noreferrer">
          <i className="bi bi-box-arrow-up-right me-2"></i>
          Ver código
        </a>
      </div>
    </article>
  )
}

export default ProjectCard
