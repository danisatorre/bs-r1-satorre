# BS-R1 · Portfolio personal de una página

Página de presentación personal de Dani Satorre con cabecera, sobre mí, habilidades con barras de progreso, proyectos en tarjetas, contacto y pie de página.

Ejercicio de nivel fácil de Diseño de Interfaces Web hecho con **React** y **Bootstrap 5**.

## Instalación y ejecución

Requisitos: Node.js LTS y npm.

```bash
npm install
npm run dev
```

Abre http://localhost:5173 en el navegador.

Para generar la versión de producción: `npm run build`.

## Estructura de componentes

```
src/
├── main.jsx            (importa Bootstrap, Bootstrap Icons y monta App)
├── App.jsx             (estado del tema y composición de la página)
├── data/datos.js       (persona, habilidades, proyectos y redes)
└── components/
    ├── Navbar.jsx      (menú colapsable + botón de modo oscuro)
    ├── Hero.jsx        (foto, nombre y frase)
    ├── About.jsx       (sobre mí)
    ├── Skills.jsx      (barras progress generadas desde un array)
    ├── ProjectCard.jsx (tarjeta de un proyecto, recibe la prop proyecto)
    ├── Contact.jsx     (botón de correo)
    └── Footer.jsx      (redes y año actual con new Date().getFullYear())
```

| Componente | Recibe | Qué hace |
|---|---|---|
| `Navbar` | nombre, tema, onCambiarTema | Barra navbar-expand-lg que se colapsa en móvil con navbar-toggler. Incluye el botón de modo oscuro. |
| `Hero` | persona | Cabecera con foto redonda, nombre, rol y frase. Rejilla col-12 col-md-4 / col-md-8. |
| `About` | persona | Texto de presentación y badges. |
| `Skills` | habilidades | Recorre el array con .map() y crea un progress por habilidad. |
| `ProjectCard` | proyecto | Card de Bootstrap con imagen, descripción, tecnologías y enlace. |
| `Contact` | persona | Enlace mailto. |
| `Footer` | nombre, redes | Iconos de redes y año calculado con JavaScript. |

## Requisitos cubiertos

- Navbar con enlaces a Inicio, Sobre mí, Habilidades, Proyectos y Contacto, colapsable en móvil.
- Cabecera con foto, nombre y frase de presentación.
- Habilidades con barras progress generadas desde un array.
- 4 tarjetas de proyectos generadas con .map() desde un array de objetos (mínimo pedido: 3).
- Pie con enlaces a redes y año actual calculado con JavaScript.
- Rejilla container / row / col-12 col-md-6 col-lg-4 en los proyectos.
- Ampliación: modo oscuro con data-bs-theme y Bootstrap Icons.

## Recursos

- Documentación oficial de Bootstrap (getbootstrap.com/docs) y de React (react.dev).
- Las imágenes son ilustraciones SVG propias guardadas en `public/img`.

## Origen del código

- El código de este proyecto lo he hecho yo con ayuda de IA y de la documentación oficial de bootstrap
- La IA la he usado también para que me genere los svg que uso de imagenes en la web