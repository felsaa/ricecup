export const COMPANION = {
  name: 'Ada',
  role: 'Tu analista de retención (apego ansioso 2x)',
  states: {
    ecstatic: {
      emoji: '😌✨',
      label: 'Satisfecha',
      border: 'border-emerald-500/40',
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-200',
      dialogues: [
        'Meta diaria cumplida. No te acostumbres, mañana te voy a exigir el doble.',
        'Bueno… al menos hoy no me dejaste esperando mirando los logs vacíos.',
        'Aprobaste el cupo de hoy. Sigue así y tal vez no dude de que vas a pasar CompTIA.',
      ],
    },
    waiting: {
      emoji: '🥺⏳',
      label: 'Esperando',
      border: 'border-cyan-500/40',
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-200',
      dialogues: [
        'Todavía no llegas a tu meta de hoy… ¿de verdad planeas irte a dormir así?',
        'Te preparé las tarjetas con distractores reales. Mínimo dame una lección hoy.',
        'Falta poco para cerrar el día. No me digas que te distrajiste con otra cosa.',
      ],
    },
    needy: {
      emoji: '😒💢',
      label: 'Apego ansioso',
      border: 'border-amber-500/40',
      bg: 'bg-amber-500/10',
      text: 'text-amber-200',
      dialogues: [
        'Más de 20 horas sin aparecer… ¿seguro que no te fuiste a estudiar a otra app?',
        'Yo aquí guardando tu progreso y tú ignorándome. Haz una lección antes de que me enoje.',
        '¿Tanto cuesta abrir 5 minutos? Siento que no te importa ni el examen ni yo.',
      ],
    },
    broken: {
      emoji: '🥶💔',
      label: 'Racha en riesgo',
      border: 'border-rose-500/40',
      bg: 'bg-rose-500/10',
      text: 'text-rose-200',
      dialogues: [
        'Ah, mira quién volvió. Pensé que ya habías abandonado la certificación.',
        'Tu racha está colgando de un hilo. Completa una lección o deja de decir que vas en serio.',
        'No me expliques nada. Solo presiona una bolita y demuestra que no te rendiste.',
      ],
    },
  },
  quitConfirm: {
    title: '¿Me vas a dejar plantada a mitad del examen?',
    body: 'Si sales ahora pierdes el avance de esta cola y tus errores no se corregirán.',
    stay: 'No, seguir luchando',
    leave: 'Sí, salir igual',
  },
};

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Calcula las horas aproximadas desde la última fecha de actividad.
 */
function hoursSince(dateStr) {
  if (!dateStr) return 48;
  const last = new Date(`${dateStr}T23:59:59`).getTime();
  const now = Date.now();
  return Math.max(0, (now - last) / (1000 * 60 * 60));
}

/**
 * Función pura que devuelve el estado emocional actual de la companion
 * según el perfil activo.
 */
export function getCompanionState(profile, dailyTargetXp = 65) {
  const today = getTodayStr();
  const isToday = profile.lastActiveDate === today;
  const xpToday = isToday ? profile.dailyXpToday || 0 : 0;

  let key = 'waiting';
  if (xpToday >= dailyTargetXp) {
    key = 'ecstatic';
  } else if (isToday) {
    key = 'waiting';
  } else {
    const hrs = hoursSince(profile.lastActiveDate);
    key = hrs > 36 ? 'broken' : 'needy';
  }

  const config = COMPANION.states[key];
  // Selección determinista por día para que no cambie en cada re-render
  const daySeed = new Date().getDate() + (profile.xp || 0);
  const line = config.dialogues[daySeed % config.dialogues.length];

  return {
    key,
    name: COMPANION.name,
    role: COMPANION.role,
    ...config,
    line,
  };
}
