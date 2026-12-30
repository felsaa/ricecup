import { COMPANION_MESSAGES } from './companionMessages';

export const HOME_ITEMS = [
  {
    id: 'comida',
    name: 'Comida caliente',
    cost: 12,
    desc: 'Reduce el hambre y mejora un poco el ánimo.',
    effect: { hunger: 32, affection: 6, health: 4 },
    reactionMood: 'happy',
    reactionLines: [
      '¡Qué rico huele! Gracias por traer algo caliente, {user}.',
      'Me hacía falta comer algo así… siéntate conmigo un rato.',
    ],
  },
  {
    id: 'alquiler',
    name: 'Pago de alquiler',
    cost: 45,
    desc: 'Cubre el cuarto por 7 días y devuelve la tranquilidad.',
    resetsRent: true,
    effect: { security: 40, affection: 12 },
    reactionMood: 'relieved',
    reactionLines: [
      'Pagaste el alquiler… por fin puedo respirar sin ese nudo en el pecho.',
      'Gracias por sostener este techo, {user}. Hoy duermo en paz.',
    ],
  },
  {
    id: 'medicina',
    name: 'Botiquín y té',
    cost: 16,
    desc: 'Recupera salud y alivia el cansancio.',
    effect: { health: 30, affection: 8 },
    reactionMood: 'care',
    reactionLines: [
      'El té me sentó de maravilla. Cuídate tú también, ¿sí?',
      'Qué atento eres… siempre pendiente de que no me falte nada.',
    ],
  },
  {
    id: 'ropa',
    name: 'Abrigo de lana',
    cost: 28,
    desc: 'Protege del frío y sube la seguridad del hogar.',
    effect: { security: 14, health: 12, affection: 10 },
    reactionMood: 'shy',
    reactionLines: [
      '¿En serio es para mí? Es suave… me da vergüenza aceptar tanto.',
      'Con este abrigo ya no se siente el frío de la noche.',
    ],
  },
  {
    id: 'regalo',
    name: 'Detalle / Flor',
    cost: 20,
    desc: 'Un gesto pequeño que fortalece el vínculo.',
    effect: { affection: 24, security: 4 },
    reactionMood: 'love',
    reactionLines: [
      'No hacía falta gastar en mí, {user}… pero me hiciste el día.',
      'Lo voy a guardar aquí mismo. Gracias por no olvidar que existo.',
    ],
  },
];

export const WIFE_STATES = {
  safe: {
    label: 'Tranquila y segura',
    color: 'text-[#4F6E52]',
    images: ['/wife/happy.webp', '/wife/smile.webp'],
    lines: [
      'Verte estudiar con tanta calma me da paz, {user}.',
      'Mientras estemos juntos, este cuarto se siente como un hogar.',
    ],
  },
  love: {
    label: 'Agradecida',
    color: 'text-[#B36255]',
    images: ['/wife/love.webp', '/wife/happy.webp'],
    lines: [
      'Cada avance tuyo es un respiro para los dos.',
      'Gracias por no rendirte, {user}.',
    ],
  },
  shy: {
    label: 'Conmovida',
    color: 'text-[#9A6B2F]',
    images: ['/wife/shy.webp', '/wife/smile.webp'],
    lines: [
      'A veces me da pena no poder ayudarte más con el código, pero aquí estoy.',
      'Sonríes distinto cuando resuelves algo difícil.',
    ],
  },
  relieved: {
    label: 'Aliviada',
    color: 'text-[#466855]',
    images: ['/wife/relieved.webp', '/wife/happy.webp'],
    lines: [
      'Qué alivio sentir que el piso está firme otra vez.',
      'Podemos descansar un momento antes de la siguiente lección.',
    ],
  },
  care: {
    label: 'Cuidándote',
    color: 'text-[#6F8F72]',
    images: ['/wife/care.webp', '/wife/smile.webp'],
    lines: [
      'Te preparé té mientras revisabas tus apuntes. “Con verte concentrado y saber que estamos bien me basta.”',
      'No te olvides de parpadear y tomar agua, {user}.',
    ],
  },
  hungry: {
    label: 'Con hambre',
    color: 'text-[#9A6B2F]',
    images: ['/wife/hungry.webp', '/wife/worried.webp'],
    lines: [
      'La despensa está flaca… ¿nos alcanza para algo caliente hoy?',
      'Si consigues un poco de comida, compartimos.',
    ],
  },
  worried: {
    label: 'Preocupada',
    color: 'text-[#9A6B2F]',
    images: ['/wife/worried.webp', '/wife/sad.webp'],
    lines: [
      'El alquiler se acerca y me pesa el silencio de la pieza.',
      'Confío en tu cabeza, {user}, solo no te cargues todo tú solo.',
    ],
  },
  sick: {
    label: 'Agotada / Débil',
    color: 'text-[#8F4343]',
    images: ['/wife/sick.webp', '/wife/sad.webp'],
    lines: [
      'Me duele un poco el cuerpo… un poco de abrigo o medicina ayudaría.',
      'Perdón por bajar el ritmo hoy.',
    ],
  },
  sad: {
    label: 'Triste',
    color: 'text-[#8F4343]',
    images: ['/wife/sad.webp', '/wife/worried.webp'],
    lines: [
      'No te castigues si hoy costó más de la cuenta.',
      'Mañana podemos intentarlo de nuevo, {user}.',
    ],
  },
};

const MOOD_EXTRA_LINES = {
  safe: [
    ...COMPANION_MESSAGES.growth,
    ...COMPANION_MESSAGES.care.slice(0, 2),
  ],
  love: [
    ...COMPANION_MESSAGES.containment.slice(0, 4),
    ...COMPANION_MESSAGES.care.slice(0, 3),
  ],
  shy: [
    ...COMPANION_MESSAGES.care.slice(0, 5),
    ...COMPANION_MESSAGES.containment.slice(0, 4),
  ],
  relieved: [
    ...COMPANION_MESSAGES.containment.slice(0, 5),
    ...COMPANION_MESSAGES.growth.slice(0, 3),
  ],
  care: [
    ...COMPANION_MESSAGES.care,
    ...COMPANION_MESSAGES.containment.slice(0, 3),
  ],
  hungry: [
    COMPANION_MESSAGES.care[0],
    COMPANION_MESSAGES.care[5],
    ...COMPANION_MESSAGES.containment.slice(0, 3),
  ],
  worried: [
    ...COMPANION_MESSAGES.containment,
    ...COMPANION_MESSAGES.care.slice(0, 3),
  ],
  sick: [
    ...COMPANION_MESSAGES.care,
    ...COMPANION_MESSAGES.containment.slice(0, 4),
  ],
  sad: [
    ...COMPANION_MESSAGES.containment,
    ...COMPANION_MESSAGES.care.slice(0, 4),
  ],
};

function formatLine(line, userName) {
  const safeName = (userName || '').trim() || 'cariño';
  return line.replace(/\{user\}/g, safeName);
}

export function getLinesForMood(moodKey, baseLines = []) {
  return [...baseLines, ...(MOOD_EXTRA_LINES[moodKey] || [])];
}

export function pickVariant(stateCfg, userName, seed = 0, extraLines = []) {
  const images = stateCfg.images || ['/wife/happy.webp'];
  const lines = [...(stateCfg.lines || []), ...extraLines];
  const safeSeed = Math.abs(Number(seed) || 0);
  const image = images[safeSeed % images.length];
  const rawLine = lines.length > 0 ? lines[safeSeed % lines.length] : 'Estoy contigo, {user}.';
  return {
    image,
    line: formatLine(rawLine, userName),
  };
}

export function applyDailyDecay(home, todayStr) {
  const fallback = {
    funds: 30,
    rentDueDays: 7,
    lastDecayDate: todayStr,
    stats: { security: 60, affection: 75, hunger: 70, health: 90 },
    inventory: { comida: 1, alquiler: 0, medicina: 0, ropa: 0, regalo: 0 },
    lastEvent: 'Hoy empezamos juntos. Todo lo que aprendas con las máquinas nos ayudará a salir adelante.',
  };

  if (!home || !home.stats) return fallback;

  const lastDate = home.lastDecayDate || todayStr;
  if (lastDate === todayStr) {
    return { ...fallback, ...home, stats: { ...fallback.stats, ...home.stats } };
  }

  const msPerDay = 86400000;
  const parsedLast = Date.parse(`${lastDate}T00:00:00Z`);
  const parsedToday = Date.parse(`${todayStr}T00:00:00Z`);
  const elapsedDays =
    Number.isFinite(parsedLast) && Number.isFinite(parsedToday)
      ? Math.max(0, Math.min(14, Math.floor((parsedToday - parsedLast) / msPerDay)))
      : 0;

  if (elapsedDays === 0) {
    return { ...fallback, ...home, lastDecayDate: todayStr };
  }

  const clamp = (v) => Math.max(0, Math.min(100, Math.round(v)));
  const prevRent = typeof home.rentDueDays === 'number' ? home.rentDueDays : 7;
  const nextRent = Math.max(0, prevRent - elapsedDays);
  const overduePenalty = nextRent === 0 ? 8 * elapsedDays : 0;

  const nextStats = {
    hunger: clamp(home.stats.hunger - 9 * elapsedDays),
    security: clamp(home.stats.security - 5 * elapsedDays - overduePenalty),
    affection: clamp(home.stats.affection - 3 * elapsedDays),
    health: clamp(
      home.stats.health - (home.stats.hunger < 30 ? 6 * elapsedDays : 2 * elapsedDays)
    ),
  };

  return {
    ...fallback,
    ...home,
    rentDueDays: nextRent,
    lastDecayDate: todayStr,
    stats: nextStats,
    lastEvent:
      nextRent === 0
        ? 'Pasaron los días y el alquiler venció. Intenta cubrirlo pronto.'
        : `Pasaron ${elapsedDays} ${elapsedDays === 1 ? 'día' : 'días'} en casa.`,
  };
}

export function getWifeMood(home, userName, completedCount = 0, seed = 0) {
  const stats = home?.stats || { security: 60, affection: 75, hunger: 70, health: 90 };
  const rentDueDays = typeof home?.rentDueDays === 'number' ? home.rentDueDays : 7;

  let key = 'safe';
  if (stats.health < 45) key = 'sick';
  else if (stats.hunger < 35) key = 'hungry';
  else if (rentDueDays <= 2 || stats.security < 35) key = 'worried';
  else if (stats.affection >= 88 && stats.security >= 70) key = 'love';
  else if (completedCount > 0 && completedCount % 4 === 0) key = 'relieved';
  else if (stats.affection < 55) key = 'sad';

  const cfg = WIFE_STATES[key] || WIFE_STATES.safe;
  const extraLines = MOOD_EXTRA_LINES[key] || [];
  const variant = pickVariant(cfg, userName, seed + completedCount, extraLines);

  return {
    key,
    ...cfg,
    image: variant.image,
    line: variant.line,
  };
}
