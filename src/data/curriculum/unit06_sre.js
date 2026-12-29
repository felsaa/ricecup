export const unit06 = {
  id: 'u6',
  number: 'UNIDAD 6',
  title: 'Cultura SRE & Incidentes',
  subtitle: 'Checkpoint: Arquitectura Resiliente · Nivel Senior',
  color: 'from-slate-600 to-zinc-800',
  accent: 'zinc',
  mentorId: 'mateo',
  lessons: [
    {
      id: 'u6-l1',
      type: 'lesson',
      title: 'Acceso Out-of-Band (OOB)',
      offset: 'center',
      xp: 35,
      learn: {
        heading: 'La puerta trasera de emergencia',
        body: 'Si un cambio de red o firewall te deja sin SSH, necesitas una vía independiente de la red de producción para recuperar el equipo: consola serial, KVM over IP, iLO/iDRAC o un túnel alternativo.',
        example: 'Red de producción caída → Entras por iDRAC/KVM o consola serial → Revierte el firewall.',
      },
      quiz: {
        question: '¿Por qué es vital el acceso Out-of-Band en servidores críticos?',
        options: [
          'Permite recuperar un servidor incluso si su red principal o SSH quedaron inutilizados.',
          'Sirve para descargar juegos más rápido.',
          'Reemplaza la necesidad de tener UPS.',
        ],
        correct: 0,
      },
    },
    {
      id: 'u6-l2',
      type: 'lesson',
      title: 'Post-Mortem sin culpa (Blameless)',
      offset: 'left',
      xp: 35,
      learn: {
        heading: 'Buscar fallas en el sistema, no culpables',
        body: 'Cuando alguien comete un error humano en producción, un Post-Mortem sin culpa pregunta "¿por qué el sistema permitió que un solo comando botara todo?" en lugar de castigar al técnico. Así se construyen barreras automáticas.',
        example: 'En vez de "Juan borró la tabla", el documento dice: "No existía confirmación ni backups diarios probados".',
      },
      quiz: {
        question: '¿Cuál es el objetivo principal de un Post-Mortem sin culpa tras un incidente?',
        options: [
          'Encontrar a quién despedir.',
          'Entender la causa raíz (RCA) y mejorar procesos/automatizaciones para que no se repita.',
          'Ocultar el incidente a los clientes.',
        ],
        correct: 1,
      },
    },
    {
      id: 'u6-l3',
      type: 'lesson',
      title: 'Eliminar el trabajo manual (Toil)',
      offset: 'right',
      xp: 40,
      learn: {
        heading: 'Si lo haces más de dos veces, automatízalo',
        body: 'En SRE se llama "Toil" al trabajo repetitivo, manual, táctico y sin valor duradero (ej. crear usuarios a mano, limpiar discos cada viernes). Automatizarlo con scripts, cron/systemd timers o Ansible libera tiempo para ingeniería real.',
        example: 'Limpiar logs a mano cada lunes → Configurar logrotate o retención automática.',
      },
      quiz: {
        question: '¿Qué es el "Toil" en la ingeniería de confiabilidad (SRE)?',
        options: [
          'Un lenguaje de programación.',
          'Trabajo manual repetitivo que escala con el sistema y debería automatizarse.',
          'Un tipo de memoria RAM.',
        ],
        correct: 1,
      },
    },
    {
      id: 'u6-chest',
      type: 'chest',
      title: 'Caso Histórico: Caída BGP global (2021)',
      offset: 'center',
      xp: 100,
      learn: {
        heading: 'Desafío Final de la Ruta',
        body: 'En 2021, un cambio de configuración BGP dejó inaccesibles los servidores DNS autoritativos de un gigante tecnológico. Sus ingenieros no podían ni entrar por VPN ni usar las tarjetas de acceso físico para entrar al data center.',
        example: 'Resumen maestro: Redundancia real + acceso independiente + pruebas en staging.',
      },
      quiz: {
        question: '¿Qué principio resume mejor la prevención de una catástrofe similar?',
        options: [
          'No desplegar nunca actualizaciones.',
          'Tener sistemas de acceso/recuperación independientes de la red de producción y validar cambios antes de aplicarlos.',
          'Darle permisos de administrador a toda la empresa.',
        ],
        correct: 1,
      },
    },
  ],
};
