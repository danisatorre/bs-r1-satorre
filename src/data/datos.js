export const persona = {
  nombre: 'Dani Satorre',
  rol: 'Estudiante de 2º DAW Semipresencial',
  frase: 'Me gusta construir webs sencillas, rápidas y que se vean bien en cualquier pantalla.',
  foto: '/img/perfil.svg',
  sobreMi:
    'Soy de Ontinyent y estudio 2º del ciclo de Desarrollo de Aplicaciones Web en modalidad semipresencial. Empecé trasteando con HTML en el instituto y ahora trabajo con React, Vue y Angular. En mis ratos libres monto proyectos en una Raspberry Pi y juego a videojuegos con mis amigos.',
  email: 'dansatcuc@alu.edu.gva.es',
  ciudad: 'Ontinyent',
}

export const habilidades = [
  { nombre: 'HTML y CSS', nivel: 90, color: 'bg-primary' },
  { nombre: 'JavaScript', nivel: 80, color: 'bg-success' },
  { nombre: 'React', nivel: 70, color: 'bg-info' },
  { nombre: 'Bootstrap', nivel: 85, color: 'bg-warning' },
  { nombre: 'PHP y MySQL', nivel: 65, color: 'bg-danger' },
  { nombre: 'Git', nivel: 75, color: 'bg-secondary' },
]

export const proyectos = [
  {
    id: 1,
    titulo: 'Gestor de tareas',
    descripcion: 'Aplicación para organizar tareas por prioridad con filtros y guardado en el navegador.',
    imagen: '/img/proyecto1.svg',
    tecnologias: ['React', 'Bootstrap'],
    enlace: 'https://github.com',
  },
  {
    id: 2,
    titulo: 'App del tiempo',
    descripcion: 'Consulta la previsión de cualquier ciudad usando una API pública de meteorología.',
    imagen: '/img/proyecto2.svg',
    tecnologias: ['JavaScript', 'API REST'],
    enlace: 'https://github.com',
  },
  {
    id: 3,
    titulo: 'Tienda online',
    descripcion: 'Catálogo de productos con carrito de compra y panel de administración en PHP.',
    imagen: '/img/proyecto3.svg',
    tecnologias: ['PHP', 'MySQL'],
    enlace: 'https://github.com',
  },
  {
    id: 4,
    titulo: 'Blog personal',
    descripcion: 'Blog con entradas en Markdown, etiquetas y diseño adaptado a móvil.',
    imagen: '/img/proyecto4.svg',
    tecnologias: ['Vue', 'Markdown'],
    enlace: 'https://github.com',
  },
]

export const redes = [
  { nombre: 'GitHub', icono: 'bi-github', url: 'https://github.com' },
  { nombre: 'LinkedIn', icono: 'bi-linkedin', url: 'https://linkedin.com' },
  { nombre: 'Instagram', icono: 'bi-instagram', url: 'https://instagram.com' },
]
