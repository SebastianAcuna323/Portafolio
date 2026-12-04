const PERFIL = {
  nombre: "Sebastian",
  apellidos: "Acuña",
  titulo: "Desarrollador web junior",
  lema: "Construyo interfaces claras, rápidas y accesibles.",
  descripcion:
    "Estudiante de tecnología en sistemas de información. Desarrollo aplicaciones web con " +
    "HTML, CSS y JavaScript, organizo el código en módulos pequeños y entrego a tiempo. " +
    "Busco proyectos donde aprender y aportar desde el primer día.",
  correo: "sebsg203@gmail.com",
  ciudad: "Cali, Colombia",
  foto: "assets/perfil.svg"
};

const BIOGRAFIA = [
  {
    fecha: "2023",
    titulo: "Ingreso a la universidad",
    texto: "Comienzo la carrera de tecnología en sistemas de información."
  },
  {
    fecha: "2024",
    titulo: "Primeros proyectos en equipo",
    texto: "Participo en proyectos académicos con Git y tableros Jira."
  },
  {
    fecha: "2025",
    titulo: "Aplicaciones web completas",
    texto: "Desarrollo aplicaciones con base de datos, autenticación y despliegue en la nube."
  },
  {
    fecha: "2026",
    titulo: "Portafolio y proyecto final",
    texto: "Construyo este portafolio con HTML, CSS y JavaScript como proyecto final."
  }
];

const REDES = [
  { nombre: "Instagram", usuario: "Ver mi perfil", url: "https://www.instagram.com/", icono: "IG" },
  { nombre: "LinkedIn",  usuario: "Ver mi perfil", url: "https://www.linkedin.com/", icono: "in" },
  { nombre: "GitHub",    usuario: "Ver mi perfil", url: "https://github.com/",       icono: "GH" },
  { nombre: "Facebook",  usuario: "Ver mi perfil", url: "https://www.facebook.com/", icono: "f" }
];

const TESTIMONIOS = [
  {
    nombre: "Camila Ortega",
    rol: "Compañera de equipo",
    texto: "Siempre cumple con lo acordado y participa de forma proactiva en cada proyecto. Da gusto trabajar con alguien tan responsable."
  },
  {
    nombre: "Andrés Mejía",
    rol: "Líder de proyecto",
    texto: "Explica las cosas con paciencia y ayuda a que todo el grupo entienda el código. Su orden en Git nos ahorró muchos conflictos."
  },
  {
    nombre: "Laura Gómez",
    rol: "Diseñadora UX",
    texto: "Entiende rápido los diseños y los lleva al navegador casi idénticos. Además propone mejoras de usabilidad."
  },
  {
    nombre: "Sebastián Rojas",
    rol: "Compañero de clase",
    texto: "Cuando me atasqué con JavaScript se sentó a revisarlo conmigo hasta que lo resolví. Muy colaborador."
  },
  {
    nombre: "Valentina Cruz",
    rol: "Docente de apoyo",
    texto: "Entrega sus trabajos completos y con buena documentación. Se nota el cuidado por los detalles."
  },
  {
    nombre: "Julián Herrera",
    rol: "Cliente de proyecto académico",
    texto: "Escuchó lo que necesitábamos y entregó una página funcional en el tiempo pactado. Comunicación constante y clara."
  }
];

const PROPUESTA = {
  eyebrow: "Propuesta de valor",
  titulo: "El fútbol es mi escuela de trabajo en equipo",
  texto:
    "Juego en Los Halcones de Cali, un equipo de amigos que entrena cada semana y compite " +
    "en torneos de la ciudad. Ahí aprendí a comunicarme, a perder sin rendirme y a cumplir con mi parte.",
  tabs: [
    {
      id: "equipo",
      titulo: "El equipo",
      items: [
        { titulo: "Los Halcones de Cali", texto: "Somos 14 jugadores, casi todos amigos del barrio. El equipo nació en 2018 con un partido improvisado y nunca paró." },
        { titulo: "Mi posición", texto: "Juego de mediocampista: conecto la defensa con el ataque y organizo el juego. Me toca escuchar y avisar a todos." },
        { titulo: "Lo que me enseñó", texto: "Que un equipo gana cuando cada uno confía en el otro. Es la misma idea que aplico cuando trabajo en un proyecto." }
      ]
    },
    {
      id: "entrenos",
      titulo: "Entrenamientos",
      items: [
        { titulo: "Martes y jueves", texto: "Entrenamos de 7:00 a 9:00 p. m. en una cancha sintética: técnica, resistencia y jugadas." },
        { titulo: "Sábados", texto: "Partido amistoso con otros equipos de la zona. Es el momento de probar lo que practicamos en la semana." },
        { titulo: "Constancia", texto: "Llevo años sin faltar a la rutina. Cumplir horarios y compromisos es un hábito que se nota en todo lo demás." }
      ]
    },
    {
      id: "torneos",
      titulo: "Torneos",
      items: [
        { titulo: "Subcampeones 2024", texto: "Torneo Interbarrios de Cali. Perdimos la final en penales y salimos con ganas de revancha." },
        { titulo: "Campeones 2025", texto: "Copa relámpago de fin de año. Ganamos invictos con el mejor trabajo colectivo del torneo." },
        { titulo: "Juego limpio", texto: "Premio al equipo con menos tarjetas en 2025. Jugar con respeto también es una forma de ganar." }
      ]
    }
  ],
  cifras: [
    { valor: 8,  etiqueta: "años jugando" },
    { valor: 14, etiqueta: "compañeros de equipo" },
    { valor: 5,  etiqueta: "torneos disputados" }
  ]
};

const PROYECTOS = [
  { id: 1,  nombre: "Citas Médicas Online", categoria: "Aplicación web",  cliente: "Consultorio Vida",         fecha: "2026-10-20", tecnologia: "React, Node.js",        presupuesto: 6500000,  integrantes: 4, descripcion: "Plataforma para agendar citas médicas con calendario de disponibilidad y recordatorios por correo." },
  { id: 2,  nombre: "Tienda Brisa",         categoria: "E-commerce",      cliente: "Brisa Moda",               fecha: "2026-08-14", tecnologia: "HTML, CSS, JavaScript", presupuesto: 4200000,  integrantes: 3, descripcion: "Catálogo de ropa con carrito de compras persistente en localStorage y filtros por talla." },
  { id: 3,  nombre: "Agenda Vet",           categoria: "Aplicación web",  cliente: "Clínica Patitas",          fecha: "2026-06-30", tecnologia: "Vue, Firebase",         presupuesto: 5300000,  integrantes: 3, descripcion: "Sistema de citas para una veterinaria con recordatorios y historial por mascota." },
  { id: 4,  nombre: "Dashboard Ventas",     categoria: "Dashboard",       cliente: "Comercial Andina",         fecha: "2026-05-18", tecnologia: "React, Chart.js",       presupuesto: 7800000,  integrantes: 5, descripcion: "Panel con indicadores de ventas por región, producto y vendedor, con exportación a CSV." },
  { id: 5,  nombre: "Landing Café Origen",  categoria: "Sitio informativo", cliente: "Café Origen",            fecha: "2026-03-09", tecnologia: "HTML, CSS",             presupuesto: 1500000,  integrantes: 1, descripcion: "Página de presentación de una tostadora artesanal con galería y mapa de ubicación." },
  { id: 6,  nombre: "App de Recetas",       categoria: "Aplicación móvil", cliente: "Proyecto personal",       fecha: "2026-02-21", tecnologia: "React Native",          presupuesto: 2800000,  integrantes: 2, descripcion: "Aplicación para guardar recetas, planificar menús semanales y generar lista de compras." },
  { id: 7,  nombre: "Gestor de Tareas",     categoria: "Aplicación web",  cliente: "Equipo de estudio",        fecha: "2025-12-04", tecnologia: "JavaScript, localStorage", presupuesto: 900000, integrantes: 1, descripcion: "Tablero kanban con arrastrar y soltar, etiquetas de color y guardado automático." },
  { id: 8,  nombre: "Portal Gimnasio Pulse", categoria: "Sitio informativo", cliente: "Gimnasio Pulse",        fecha: "2025-11-11", tecnologia: "HTML, CSS, JavaScript", presupuesto: 2100000,  integrantes: 2, descripcion: "Sitio con horarios de clases, planes y formulario de inscripción con validaciones." },
  { id: 9,  nombre: "Inventario Ferretero", categoria: "Aplicación web",  cliente: "Ferretería El Tornillo",   fecha: "2025-10-02", tecnologia: "Angular, Node.js",      presupuesto: 6100000,  integrantes: 4, descripcion: "Control de inventario con alertas de stock mínimo y reportes de rotación." },
  { id: 10, nombre: "Reservas Hotel Sol",   categoria: "E-commerce",      cliente: "Hotel Sol",                fecha: "2025-09-15", tecnologia: "React, Express",        presupuesto: 8900000,  integrantes: 5, descripcion: "Motor de reservas con calendario de disponibilidad, tarifas por temporada y confirmación por correo." },
  { id: 11, nombre: "Blog Tech",            categoria: "Sitio informativo", cliente: "Comunidad Dev Cali",     fecha: "2025-08-01", tecnologia: "Astro, Markdown",       presupuesto: 1200000,  integrantes: 2, descripcion: "Blog estático para publicar tutoriales de programación con búsqueda y etiquetas." },
  { id: 12, nombre: "Control de Gastos",    categoria: "Dashboard",       cliente: "Proyecto personal",        fecha: "2025-07-12", tecnologia: "Vue, Chart.js",         presupuesto: 1800000,  integrantes: 1, descripcion: "Registro de ingresos y gastos con gráficos mensuales y metas de ahorro." },
  { id: 13, nombre: "Pedidos Pizzería",     categoria: "E-commerce",      cliente: "Pizzería Napoli",          fecha: "2025-06-06", tecnologia: "JavaScript, PHP",       presupuesto: 3400000,  integrantes: 3, descripcion: "Sistema de pedidos en línea con personalización de ingredientes y seguimiento del estado." },
  { id: 14, nombre: "Quiz Interactivo",     categoria: "Juego educativo", cliente: "Colegio San Martín",       fecha: "2025-05-20", tecnologia: "HTML, CSS, JavaScript", presupuesto: 1100000,  integrantes: 2, descripcion: "Juego de preguntas de matemáticas con niveles, temporizador y tabla de puntuaciones." },
  { id: 15, nombre: "Biblioteca Digital",   categoria: "Aplicación web",  cliente: "Biblioteca Municipal",     fecha: "2025-04-08", tecnologia: "Django, PostgreSQL",    presupuesto: 7200000,  integrantes: 4, descripcion: "Catálogo de libros con préstamos, devoluciones y multas calculadas automáticamente." },
  { id: 16, nombre: "App de Rutas Ciclistas", categoria: "Aplicación móvil", cliente: "Club Pedal Cali",       fecha: "2025-03-17", tecnologia: "Flutter, Firebase",     presupuesto: 5600000,  integrantes: 3, descripcion: "Aplicación que registra rutas, distancia y desnivel y permite compartirlas con el club." },
  { id: 17, nombre: "Panel de Soporte",     categoria: "Dashboard",       cliente: "Redes Pacífico",           fecha: "2025-02-10", tecnologia: "React, Node.js",        presupuesto: 6900000,  integrantes: 4, descripcion: "Tablero para gestionar tickets de soporte con prioridades, tiempos de respuesta y asignación." },
  { id: 18, nombre: "Memoria de Colores",   categoria: "Juego educativo", cliente: "Proyecto personal",        fecha: "2024-12-01", tecnologia: "JavaScript",            presupuesto: 400000,   integrantes: 1, descripcion: "Juego de memoria con dificultad ajustable, pensado para practicar manipulación del DOM." },
  { id: 19, nombre: "Florería Pétalos",     categoria: "E-commerce",      cliente: "Florería Pétalos",         fecha: "2024-11-05", tecnologia: "HTML, CSS, JavaScript", presupuesto: 2600000,  integrantes: 2, descripcion: "Tienda de arreglos florales con selección de fecha de entrega y tarjeta de dedicatoria." },
  { id: 20, nombre: "Clima Local",          categoria: "Aplicación web",  cliente: "Proyecto personal",        fecha: "2024-10-13", tecnologia: "JavaScript, API REST",  presupuesto: 700000,   integrantes: 1, descripcion: "Consulta del clima por ciudad con peticiones asíncronas y pronóstico de cinco días." },
  { id: 21, nombre: "Portafolio Fotógrafo", categoria: "Sitio informativo", cliente: "Estudio Lente",          fecha: "2024-09-09", tecnologia: "HTML, CSS",             presupuesto: 1700000,  integrantes: 1, descripcion: "Galería responsiva con lightbox y categorías para un fotógrafo de eventos." },
  { id: 22, nombre: "Turnos Droguería",     categoria: "Aplicación web",  cliente: "Droguería La Salud",       fecha: "2024-08-19", tecnologia: "Vue, Node.js",          presupuesto: 4800000,  integrantes: 3, descripcion: "Sistema de turnos con pantalla de llamado y estadísticas de tiempo de espera." },
  { id: 23, nombre: "Trivia de Geografía",  categoria: "Juego educativo", cliente: "Colegio San Martín",       fecha: "2024-07-02", tecnologia: "JavaScript, localStorage", presupuesto: 950000, integrantes: 2, descripcion: "Preguntas sobre países y capitales con puntuación guardada y ranking local." },
  { id: 24, nombre: "App de Hábitos",       categoria: "Aplicación móvil", cliente: "Proyecto personal",       fecha: "2024-05-27", tecnologia: "React Native",          presupuesto: 3100000,  integrantes: 2, descripcion: "Seguimiento diario de hábitos con rachas, recordatorios y estadísticas semanales." }
];
