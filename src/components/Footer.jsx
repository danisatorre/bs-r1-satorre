function Footer({ nombre, redes }) {
  const anio = new Date().getFullYear()

  return (
    <footer className="bg-dark text-white py-4">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <p className="mb-0">
          © {anio} {nombre}
        </p>
        <ul className="list-unstyled d-flex gap-3 mb-0">
          {redes.map((red) => (
            <li key={red.nombre}>
              <a href={red.url} className="text-white fs-4" target="_blank" rel="noreferrer" aria-label={red.nombre}>
                <i className={`bi ${red.icono}`}></i>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default Footer
