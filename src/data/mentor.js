export const MENTOR = {
  title: 'Mentor',
  role: 'Criterio Técnico y Preguntas Socráticas',
  badge: 'Riguroso',
  emoji: '🧭',
  bio: 'No te da la respuesta servida: te obliga a justificar cada decisión, detectar supuestos débiles y cerrar dudas en la misma sesión.',
  quotes: [
    'Si no puedes explicarlo en tres líneas sin jerga innecesaria, todavía no lo dominas.',
    'Un error detectado a tiempo vale más que diez aciertos por memoria.',
    'La máquina hace exactamente lo que le dices, no lo que crees que le dijiste.',
    'Antes de copiar un comando, predice qué va a salir en pantalla.',
  ],
  socraticPrompts: [
    {
      id: 'incident-linux',
      title: 'Simulador de incidente real',
      text: 'Actúa como un SRE senior. Plantea un incidente en un servidor Linux con red intermitente y solo dame pistas según los comandos que yo te pida ejecutar.',
    },
    {
      id: 'feynman-audit',
      title: 'Auditor de método Feynman',
      text: 'Voy a explicarte qué es DNS en 3 líneas. Dime qué parte es imprecisa, qué analogía falla y hazme una pregunta difícil para validar que lo entendí.',
    },
    {
      id: 'tech-english',
      title: 'Entrevista en inglés técnico',
      text: 'Entrevístame en inglés para un puesto Junior SysAdmin. Una pregunta a la vez. Corrige mi gramática técnica solo después de evaluar mi respuesta.',
    },
    {
      id: 'root-cause',
      title: 'Diagnóstico de causa raíz (5 Porqués)',
      text: 'Tengo un problema técnico y te voy a contar los síntomas. No me des la solución: aplica la técnica de los 5 Porqués haciéndome una pregunta a la vez hasta que yo deduzca la causa raíz.',
    },
  ],
};

function clamp(v) {
  return Math.max(0, Math.min(100, Math.round(v)));
}

export function createInitialMentorState() {
  return {
    focus: 40,
    rigor: 50,
    thinking: 25,
    doubts: 0,
    promptsUsed: 0,
  };
}

export function getMentorFeedback(mentorState, completedLessonsCount = 0) {
  const m = mentorState || createInitialMentorState();
  const avg = Math.round((m.focus + m.rigor + m.thinking) / 3);

  if (completedLessonsCount === 0 && m.promptsUsed === 0) {
    return {
      label: 'En observación',
      color: 'text-[#7A6F63]',
      quote: MENTOR.quotes[0],
    };
  }
  if (m.rigor < 60) {
    return {
      label: 'Exige más precisión',
      color: 'text-[#9A6B2F]',
      quote: MENTOR.quotes[1],
    };
  }
  if (avg >= 75) {
    return {
      label: 'Criterio sólido',
      color: 'text-[#4F6E52]',
      quote: MENTOR.quotes[3],
    };
  }
  return {
    label: 'En progreso',
    color: 'text-[#6F8F72]',
    quote: MENTOR.quotes[completedLessonsCount % MENTOR.quotes.length],
  };
}

export function computeUpdatedMentor(prevMentor, event) {
  const m = { ...createInitialMentorState(), ...(prevMentor || {}) };

  if (event.type === 'lesson_complete') {
    const accuracy = typeof event.accuracy === 'number' ? event.accuracy : 100;
    const retried = typeof event.retriedCount === 'number' ? event.retriedCount : 0;

    return {
      ...m,
      focus: clamp(m.focus + 8),
      rigor: clamp(m.rigor * 0.65 + accuracy * 0.35),
      doubts: m.doubts + retried,
    };
  }

  if (event.type === 'stimulus_mastered') {
    return {
      ...m,
      focus: clamp(m.focus + 3),
      thinking: clamp(m.thinking + 7),
    };
  }

  if (event.type === 'prompt_copied') {
    return {
      ...m,
      thinking: clamp(m.thinking + 5),
      promptsUsed: m.promptsUsed + 1,
    };
  }

  return m;
}
