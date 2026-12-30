import { UNITS } from './curriculum';

export const JOB_DIFFICULTY_META = {
  easy: {
    label: 'Fácil',
    badgeClass: 'bg-[#EEF4EE] text-[#4F6E52] border-[#CFE0CF]',
    payBand: '$18–$28',
  },
  medium: {
    label: 'Intermedio',
    badgeClass: 'bg-[#FAF2E6] text-[#9A6B2F] border-[#EAD8BE]',
    payBand: '$38–$55',
  },
  hard: {
    label: 'Complejo',
    badgeClass: 'bg-[#F9EDED] text-[#8F4343] border-[#EACCCC]',
    payBand: '$65–$90',
  },
};

export const JOBS = [
  {
    id: 'job-01-ram-triage',
    title: 'Diagnóstico de equipo lento',
    client: 'Oficina local',
    difficulty: 'easy',
    pay: 22,
    repeatPay: 8,
    requiredUnitIds: ['unit01'],
    requiredTopics: ['Hardware / OS', 'Memoria y disco'],
    brief: 'El equipo tarda minutos en abrir el navegador y el disco está al 100%.',
    exercises: [
      {
        id: 'job-01-ex-1',
        kind: 'single',
        question: '¿Qué verificación inicial te da la señal más rápida de cuello de botella en memoria?',
        options: [
          'Revisar uso de RAM, swap y procesos activos antes de tocar hardware',
          'Reinstalar el sistema operativo de inmediato',
          'Cambiar la pasta térmica',
        ],
        correct: 0,
        explanation: 'Aislar el síntoma con telemetría básica evita cambios destructivos innecesarios.',
      },
      {
        id: 'job-01-ex-2',
        kind: 'single',
        question: 'Si el equipo tiene HDD mecánico saturado en arranque, ¿cuál es el diagnóstico más sólido?',
        options: [
          'Revisar I/O wait, servicios de inicio y estado SMART del disco',
          'Subir el voltaje del CPU en BIOS',
          'Desactivar el firewall',
        ],
        correct: 0,
        explanation: 'El I/O wait y el SMART confirman si el problema es cola de disco o degradación física.',
      },
    ],
  },
  {
    id: 'job-02-os-hardening',
    title: 'Limpieza de perfil y servicios',
    client: 'Estudio contable',
    difficulty: 'easy',
    pay: 26,
    repeatPay: 10,
    requiredUnitIds: ['unit01', 'unit01b'],
    requiredTopics: ['Hardware / OS', 'A+ Core 2'],
    brief: 'Tras un incidente, quedan tareas programadas sospechosas y cuentas sin revisar.',
    exercises: [
      {
        id: 'job-02-ex-1',
        kind: 'single',
        question: '¿Qué criterio priorizas al auditar servicios y arranques tras un fallo?',
        options: [
          'Principio de mínimo privilegio y deshabilitar lo no esencial',
          'Borrar toda la carpeta del usuario sin respaldo',
          'Reiniciar en bucle hasta que limpie la caché',
        ],
        correct: 0,
        explanation: 'Reducir superficie de ataque y persistencia no requerida estabiliza el host.',
      },
    ],
  },
  {
    id: 'job-03-vlan-dhcp',
    title: 'Corte intermitente en sucursal',
    client: 'Ferretería central',
    difficulty: 'medium',
    pay: 42,
    repeatPay: 14,
    requiredUnitIds: ['unit01', 'unit02'],
    requiredTopics: ['Networking', 'Gateway / DNS'],
    brief: 'Algunas estaciones pierden salida a internet pero responden por IP local.',
    exercises: [
      {
        id: 'job-03-ex-1',
        kind: 'single',
        question: 'Si hay ping a IP local pero falla el acceso externo por nombre, ¿dónde apuntas primero?',
        options: [
          'Resolución DNS, ruta por defecto (gateway) y reglas de egress',
          'Cambiar el cable de alimentación del monitor',
          'Reemplazar la tarjeta madre',
        ],
        correct: 0,
        explanation: 'Separar capa de enlace/IP local de DNS y routing acorta el MTTR.',
      },
      {
        id: 'job-03-ex-2',
        kind: 'multi',
        question: 'Selecciona las comprobaciones válidas antes de culpar al ISP:',
        options: [
          'Verificar tabla ARP / gateway del segmento',
          'Probar resolución DNS contra un resolver conocido',
          'Formatear el switch administrable sin respaldo',
        ],
        correct: [0, 1],
        explanation: 'Validar ARP/gateway y DNS descarta fallos internos sin perder el contexto del incidente.',
      },
    ],
  },
  {
    id: 'job-04-linux-perms',
    title: 'Servicio caído tras deploy',
    client: 'Taller de software',
    difficulty: 'medium',
    pay: 52,
    repeatPay: 18,
    requiredUnitIds: ['unit02', 'unit03', 'unit04'],
    requiredTopics: ['Linux', 'SysAdmin', 'Permisos / systemd'],
    brief: 'El demonio no levanta y los logs acusan denegación de lectura en configuración.',
    exercises: [
      {
        id: 'job-04-ex-1',
        kind: 'single',
        question: '¿Qué combinación revisas primero para un servicio Linux que falla al iniciar?',
        options: [
          'Estado del unit, journal/logs recientes y permisos/propietario de archivos',
          'Cambiar permisos a 777 en todo /etc',
          'Eliminar el archivo de lock sin leer el error',
        ],
        correct: 0,
        explanation: 'Leer el journal y validar ownership/mode resuelve la causa raíz sin abrir agujeros de seguridad.',
      },
    ],
  },
  {
    id: 'job-05-sre-incident',
    title: 'Latencia p99 y saturación en prod',
    client: 'SaaS regional',
    difficulty: 'hard',
    pay: 78,
    repeatPay: 25,
    requiredUnitIds: ['unit03', 'unit04', 'unit05', 'unit06'],
    requiredTopics: ['Monitoring', 'SRE', 'SLO / Rollback'],
    brief: 'El tráfico subió 3x, las alertas no paran y el equipo discute si escalar o revertir.',
    exercises: [
      {
        id: 'job-05-ex-1',
        kind: 'single',
        question: 'Bajo un incidente de latencia severa con error budget agotándose, ¿cuál es la acción más disciplinada?',
        options: [
          'Mitigar (rollback o degradación controlada), fijar incident commander y luego postmortem',
          'Silenciar alertas para trabajar tranquilo',
          'Editar código directo en producción sin registro',
        ],
        correct: 0,
        explanation: 'En SRE, restaurar el servicio primero y documentar la causa raíz después evita cascadas.',
      },
      {
        id: 'job-05-ex-2',
        kind: 'single',
        question: '¿Qué señal evita confundir un falso positivo de CPU con saturación real?',
        options: [
          'Correlacionar cola de ejecución (load/runqueue), latencia p99 y saturación de dependencias',
          'Mirar solo el promedio de 15 minutos',
          'Reiniciar todos los nodos a la vez',
        ],
        correct: 0,
        explanation: 'El promedio oculta picos y la correlación con latencia confirma el impacto real al usuario.',
      },
    ],
  },
];

function extractUnitLessons(unit) {
  if (!unit) return [];
  if (Array.isArray(unit.lessons)) return unit.lessons;
  if (Array.isArray(unit.items)) return unit.items;
  if (Array.isArray(unit.steps)) return unit.steps;
  return [];
}

export function evaluateJobEligibility(job, completedLessons = []) {
  const completedSet = new Set(completedLessons);
  const requiredUnitIds = job.requiredUnitIds || [];

  const unitStatuses = requiredUnitIds.map((unitId) => {
    const unit = UNITS.find((u) => u.id === unitId);
    const rawLessons = extractUnitLessons(unit);
    const lessonIds = rawLessons.map((l) => l?.id).filter(Boolean);
    const doneCount = lessonIds.filter((id) => completedSet.has(id)).length;
    const isMet = lessonIds.length > 0 ? doneCount > 0 : completedLessons.length > 0;
    return {
      unitId,
      title: unit?.title || unitId,
      doneCount,
      totalCount: lessonIds.length,
      isMet,
    };
  });

  const missingUnits = unitStatuses.filter((u) => !u.isMet);
  return {
    eligible: missingUnits.length === 0,
    unitStatuses,
    missingUnits,
  };
}
