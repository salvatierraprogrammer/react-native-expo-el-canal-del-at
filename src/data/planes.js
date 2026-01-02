const PLANES = {
  reclutador_pro_oro: {
    id: 'reclutador_pro_oro',
    nombre: 'PRO ORO',
    tipo: 'reclutador',
    precio: 15000, // ARS sugerido
    moneda: 'ARS',
    duracion: 'mensual',

    destacado: true, // para UI (badge oro)

    descripcion:
      'El plan más completo para reclutadores que necesitan cubrir casos rápido y con profesionales verificados.',

    beneficios: [
      'Acceso total a perfiles de Acompañantes Terapéuticos',
      'Contacto directo ilimitado',
      'Publicaciones de casos ilimitadas',
      'Acompañantes destacados primero',
      'Filtro avanzado por zona, disponibilidad y experiencia',
      'Historial completo de postulaciones',
      'Soporte prioritario',
      'Acceso anticipado a nuevas funciones',
    ],

    limites: {
      publicaciones: Infinity,
      visualizacionPerfiles: Infinity,
      contactos: Infinity,
    },

    permisos: {
      verPerfilCompleto: true,
      contactarAT: true,
      destacarPublicaciones: true,
      accesoEstadisticas: true,
    },

    activo: true,
  },
};

export default PLANES;
