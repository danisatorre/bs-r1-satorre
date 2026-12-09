function Contact({ persona }) {
  return (
    <section id="contacto" className="py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-6 text-center">
            <h2 className="mb-3">Contacto</h2>
            <p className="mb-4">¿Tienes una idea o una oferta de prácticas? Escríbeme y hablamos.</p>
            <a href={`mailto:${persona.email}`} className="btn btn-success btn-lg">
              <i className="bi bi-envelope me-2"></i>
              {persona.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
