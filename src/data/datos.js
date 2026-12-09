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
    titulo: 'SegundaJugada',
    descripcion: 'Tienda online de venta de segunda mano.',
    imagen: '/img/proyecto3.svg',
    tecnologias: ['PHP', 'MySQL', 'JavaScript'],
    enlace: 'https://github.com/danisatorre/SegundaJugada-POO',
  },
  {
    id: 4,
    titulo: 'Salonbook',
    descripcion: 'Web de reservas para una peluquería.',
    imagen: '/img/proyecto4.svg',
    tecnologias: ['Node.js', 'Express', 'JavaScript', 'MongoDB'],
    enlace: 'https://github.com/danisatorre/salonbook',
  },
]

export const redes = [
  { nombre: 'GitHub', icono: 'bi-github', url: 'https://github.com/danisatorre' },
  { nombre: 'LinkedIn', icono: 'bi-linkedin', url: 'https://linkedin.com' },
  { nombre: 'Instagram', icono: 'bi-instagram', url: 'https://instagram.com' },
]
