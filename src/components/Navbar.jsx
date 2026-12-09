const enlaces = [
  { href: '#inicio', texto: 'Inicio' },
  { href: '#sobre-mi', texto: 'Sobre mí' },
  { href: '#habilidades', texto: 'Habilidades' },
  { href: '#proyectos', texto: 'Proyectos' },
  { href: '#contacto', texto: 'Contacto' },
]

function Navbar({ nombre, tema, onCambiarTema }) {
  return (
    <nav className="navbar navbar-expand-lg bg-primary sticky-top" data-bs-theme="dark">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#inicio">
          <i className="bi bi-code-slash me-2"></i>
          {nombre}
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
          aria-controls="menuPrincipal"
          aria-expanded="false"
          aria-label="Abrir menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {enlaces.map((enlace) => (
              <li className="nav-item" key={enlace.href}>
                <a className="nav-link" href={enlace.href}>
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
          <button
            className="btn btn-outline-light btn-sm ms-lg-3"
            type="button"
            onClick={onCambiarTema}
            aria-label="Cambiar tema"
          >
            <i className={tema === 'light' ? 'bi bi-moon-fill' : 'bi bi-sun-fill'}></i>
            <span className="ms-2">{tema === 'light' ? 'Modo oscuro' : 'Modo claro'}</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
