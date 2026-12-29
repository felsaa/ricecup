export const unit05 = {
  id: 'u5',
  number: 'UNIDAD 5',
  title: 'Observabilidad & Monitoreo',
  subtitle: 'Checkpoint: Métricas, Alertas · Prometheus & Grafana',
  color: 'from-rose-600 to-pink-700',
  accent: 'rose',
  mentorId: 'sofia',
  lessons: [
    {
      id: 'u5-l1',
      type: 'lesson',
      title: 'Los 3 pilares: Métricas, Logs y Trazas',
      offset: 'center',
      xp: 30,
      learn: {
        heading: 'No es lo mismo saber que cayó que saber por qué',
        body: 'Las Métricas te dicen "qué y cuánto" (ej. CPU al 95%, latencia de 2s) con Prometheus/Grafana. Los Logs te dicen "qué pasó exactamente" en texto (ej. error de conexión a DB). Las Trazas siguen una petición completa a través de varios servicios.',
        example: 'Métrica (alerta: error 500 subió) → Log (excepción exacta en SQL) → Traza (qué microservicio tardó 4s).',
      },
      quiz: {
        question: 'Si quieres graficar el uso de RAM de tus servidores a lo largo de los últimos 30 días, ¿qué pilar estás usando?',
        options: ['Métricas', 'Trazas', 'Backups'],
        correct: 0,
      },
    },
    {
      id: 'u5-l2',
      type: 'lesson',
      title: 'Las 4 Señales Doradas (Golden Signals)',
      offset: 'left',
      xp: 35,
      learn: {
        heading: 'Lo mínimo que debes medir en todo servicio',
        body: 'En SRE se monitorean 4 señales clave: 1) Latencia (cuánto tarda una petición), 2) Tráfico (cuántas peticiones llegan), 3) Errores (tasa de fallos 5xx) y 4) Saturación (cuán lleno está tu recurso más limitado: RAM, I/O, pool de conexiones).',
        example: 'CPU al 20% pero disco al 100% de I/O = Saturación.',
      },
      quiz: {
        question: 'La CPU está al 15%, pero los usuarios reportan que la API tarda 10 segundos en responder. ¿Qué señal dorada debes revisar?',
        options: [
          'El color del dashboard.',
          'Saturación de I/O de disco, red o conexiones de base de datos.',
          'El tamaño del monitor.',
        ],
        correct: 1,
      },
    },
    {
      id: 'u5-l3',
      type: 'lesson',
      title: 'SLI, SLO y SLA',
      offset: 'right',
      xp: 35,
      learn: {
        heading: 'Medir la confiabilidad con números reales',
        body: 'SLI (Indicator) es la métrica real medida (ej. 99.92% de peticiones exitosas). SLO (Objective) es la meta interna que te propones (ej. ≥ 99.9%). SLA (Agreement) es el contrato legal con el cliente que implica penalizaciones si bajas de cierto límite.',
        example: 'SLI: lo que mides  |  SLO: tu meta interna  |  SLA: tu promesa contractual',
      },
      quiz: {
        question: '¿Cuál de los tres términos representa un compromiso legal o contractual con consecuencias económicas si se incumple?',
        options: ['SLI', 'SLO', 'SLA'],
        correct: 2,
      },
    },
    {
      id: 'u5-chest',
      type: 'chest',
      title: 'Caso Real: Fatiga de alertas (Alert Fatigue)',
      offset: 'center',
      xp: 75,
      learn: {
        heading: 'Desafío de Unidad 5',
        body: 'Tu equipo recibe 120 alertas al día en Telegram por picos breves de CPU del 80%. Nadie les hace caso y terminan ignorando la alerta real cuando se llena el disco del servidor de base de datos.',
        example: 'Regla SRE: Toda alerta que despierta a un humano debe ser urgente y accionable.',
      },
      quiz: {
        question: '¿Cómo se corrige la fatiga de alertas?',
        options: [
          'Silenciar el grupo de Telegram para siempre.',
          'Alertar solo por síntomas que impactan al usuario o fallos inminentes (ej. disco > 90%), y dejar el resto en dashboards.',
          'Agregar más alertas para que se vean mejor.',
        ],
        correct: 1,
      },
    },
  ],
};
