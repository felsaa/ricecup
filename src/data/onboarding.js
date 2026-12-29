export const ONBOARDING_STEPS = [
  {
    id: 'scope',
    title: '¿Qué tipo de problemas te dan energía resolver?',
    subtitle: 'Paso 1 · Amplio. Descarta lo que odias sin culpa.',
    options: [
      { id: 'infra', label: 'Infraestructura, redes y Linux', tag: 'Sistemas' },
      { id: 'code', label: 'Crear software, APIs y automatizaciones', tag: 'Dev' },
      { id: 'hardware', label: 'Electrónica, tableros y sensores', tag: 'OT / Campo' },
      { id: 'data', label: 'Analizar datos, métricas y patrones', tag: 'Datos' },
    ],
    altPool: [
      { id: 'security', label: 'Ciberseguridad ofensiva / defensiva', tag: 'Sec' },
      { id: 'design', label: 'Diseño de producto y experiencia UX', tag: 'Producto' },
      { id: 'ops', label: 'Gestión de proyectos y operaciones', tag: 'Ops' },
    ],
  },
  {
    id: 'environment',
    title: '¿Dónde te imaginas trabajando mejor?',
    subtitle: 'Paso 2 · Específico. Afinamos tu entorno real.',
    options: [
      { id: 'terminal', label: 'Frente a la terminal / homelab / remoto', tag: 'Remoto' },
      { id: 'hybrid', label: 'Mitad oficina/remoto y mitad terreno', tag: 'Híbrido' },
      { id: 'solo', label: 'Independiente / consultoría técnica', tag: 'Freelance' },
      { id: 'team', label: 'Equipo de ingeniería estructurado', tag: 'Corp' },
    ],
    altPool: [
      { id: 'startup', label: 'Entorno rápido y caótico (startup)', tag: 'Startup' },
      { id: 'industrial', label: 'Planta industrial o data center físico', tag: 'Campo' },
      { id: 'research', label: 'Laboratorio, documentación y prototipos', tag: 'I+D' },
    ],
  },
];

export const COMPLEMENT_SUGGESTIONS = [
  { id: 'english', label: 'Inglés técnico (lectura + entrevistas)', why: '+40% empleabilidad remota' },
  { id: 'networking', label: 'Fundamentos de redes (TCP/IP, DNS)', why: 'Base transversal en TI y OT' },
  { id: 'storytelling', label: 'Explicar incidentes sin jerga (Feynman)', why: 'Clave para ascender a Senior/Lead' },
];
