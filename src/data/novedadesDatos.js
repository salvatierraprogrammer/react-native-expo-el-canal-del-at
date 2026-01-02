export const novedadesData = [
  {
    id: '1',
    titulo: 'Nuevo acompañante disponible',
    descripcion: 'Se agregó un AT con experiencia en cuidados pediátricos y salud mental.',
    image: 'https://i.ytimg.com/vi/OYiQCWlJVyQ/hq720.jpg',
    tipo: 'AT',
    fecha: '20/12/2025',
    perfil: {
      experiencia: '3 años en cuidado de niños y adolescentes',
      especialidades: ['Salud mental', 'Cuidado pediátrico', 'Terapias de grupo'],
      disponibilidad: 'Tiempo completo',
      ciudad: 'Buenos Aires',
      contacto: 'correo@ejemplo.com'
    }
  },
  {
    id: '2',
    titulo: 'Curso actualizado: Manejo de ansiedad en adolescentes',
    descripcion: 'Curso online para ATs certificados con nuevas técnicas y materiales prácticos.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj_zvuv47v4mJ8vZZSPyStUvoRkcJ6cXMt6g&s',
    tipo: 'Curso',
    fecha: '18/12/2025',
    curso: {
      duracion: '5 horas',
      modalidad: 'Online',
      certificado: true,
      instructores: ['Dra. Ana Pérez', 'Lic. Juan Gómez'],
      nivel: 'Intermedio',
      requisitos: ['Ser AT certificado']
    }
  },
  {
    id: '3',
    titulo: 'Webinar gratuito: Técnicas de acompañamiento inclusivo',
    descripcion: 'Evento especial para conocer nuevas metodologías en terapia y acompañamiento.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvg2EIdugh2slbdb_xYBl09E3UfxmyAh9SWg&s',
    tipo: 'Evento',
    fecha: '15/12/2025',
    evento: {
      modalidad: 'Online',
      cupo: 50,
      horario: '18:00 - 20:00',
      ponentes: ['Lic. María López', 'Lic. Carlos Fernández'],
      temario: [
        'Técnicas de comunicación efectiva',
        'Inclusión y diversidad',
        'Gestión de emociones'
      ],
      linkInscripcion: 'https://ejemplo.com/inscripcion'
    }
  },
  {
    id: '4',
    titulo: 'Tip práctico: Manejo de conflictos en grupos de jóvenes',
    descripcion: 'Aprende estrategias rápidas y efectivas para resolver conflictos dentro de terapias grupales.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',
    tipo: 'Tip',
    fecha: '12/12/2025',
    tip: {
      dificultad: 'Básico',
      tiempoEstimado: '5 min',
      contenido: 'Usar técnicas de mediación activa y escucha empática en conflictos grupales.',
      autor: 'Lic. Laura Martínez'
    }
  }
];