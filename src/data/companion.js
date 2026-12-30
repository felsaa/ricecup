export const HOME_ITEMS = [
  {
    id: 'comida',
    name: 'Comida caliente',
    cost: 15,
    desc: 'Cena casera y té para recuperar fuerzas.',
    effect: { hunger: 25, affection: 6, health: 4, security: 0 },
    reactionMood: 'hungry',
    reactionLines: [
      'Huele tan bien… gracias por no olvidar la cena, {user}.',
      'Me sentía sin energía; esto nos devuelve el ánimo.',
    ],
  },
  {
    id: 'alquiler',
    name: 'Pago de alquiler',
    cost: 45,
    desc: 'Cubre el techo por 7 días y elimina la presión del desalojo.',
    resetsRent: true,
    effect: { security: 35, affection: 10, hunger: 0, health: 0 },
    reactionMood: 'safe',
    reactionLines: [
      'Por fin podemos dormir sin contar los días del calendario.',
      'Gracias por sostener este lugar, {user}.',
    ],
  },
  {
    id: 'medicina',
    name: 'Botiquín y reposo',
    cost: 20,
    desc: 'Alivia el cansancio acumulado y estabiliza la salud.',
    effect: { health: 25, affection: 8, hunger: 0, security: 0 },
    reactionMood: 'sick',
    reactionLines: [
      'Ya no me duele tanto la cabeza… quédate un rato cerca.',
      'Con tu cuidado me recupero rápido, {user}.',
    ],
  },
  {
    id: 'ropa',
    name: 'Abrigo de algodón',
    cost: 25,
    desc: 'Tela firme y cálida para las noches frías.',
    effect: { health: 10, affection: 12, hunger: 0, security: 5 },
    reactionMood: 'shy',
    reactionLines: [
      'Es suave y no pica nada… ¿en serio lo elegiste tú?',
      'Se siente como un abrazo cuando baja la temperatura.',
    ],
  },
  {
    id: 'regalo',
    name: 'Detalle de escritorio',
    cost: 18,
    desc: 'Un pequeño gesto para acompañar tus sesiones de estudio.',
    effect: { affection: 20, security: 3, hunger: 0, health: 2 },
    reactionMood: 'surprised',
    reactionLines: [
      '¿Para mí? No hacía falta, {user}, pero me alegra muchísimo.',
      'Lo voy a dejar junto a tus cuadernos.',
    ],
  },
];

export const WIFE_STATES = {
  safe: {
    label: 'Tranquila y segura',
    color: 'text-[#4F6E52]',
    bg: 'bg-[#EEF4EE]',
    border: 'border-[#CFE0CF]',
    images: ['/wife/happy.webp', '/wife/safe.webp'],
    lines: [
      'Te preparó té mientras revisabas tus apuntes. “Con verte concentrado y saber que estamos bien me basta.”',
      '“No hace falta apresurarse; cada bloque de estudio nos acerca a un mes más tranquilo.”',
    ],
  },
  shy: {
    label: 'Cercana',
    color: 'text-[#9A6B2F]',
    bg: 'bg-[#FAF4E8]',
    border: 'border-[#E9DCC3]',
    images: ['/wife/shy.webp', '/wife/happy.webp'],
    lines: [
      '“¿Puedo sentarme un momento a tu lado, {user}? Me gusta escuchar el teclado.”',
      '“A veces me da vergüenza decirlo, pero me da orgullo cómo peleas cada día.”',
    ],
  },
  surprised: {
    label: 'Conmovida',
    color: 'text-[#6F8F72]',
    bg: 'bg-[#EEF4EE]',
    border: 'border-[#CFE0CF]',
    images: ['/wife/surprised.webp', '/wife/happy.webp'],
    lines: [
      '“¿Ya cerraste otro tema? No pensé que avanzarías tan rápido.”',
      '“Qué alivio ver que el esfuerzo de hoy ya tiene forma.”',
    ],
  },
  sleepy: {
    label: 'Con sueño',
    color: 'text-[#6B6054]',
    bg: 'bg-[#F3EFE6]',
    border: 'border-[#DDD3C3]',
    images: ['/wife/sleepy.webp', '/wife/safe.webp'],
    lines: [
      'Bosteza suavemente. “No te desveles de más, {user}; la máquina seguirá ahí mañana.”',
      '“Apaga una luz cuando termines tu repaso.”',
    ],
  },
  hungry: {
    label: 'Con hambre',
    color: 'text-[#9A6B2F]',
    bg: 'bg-[#FAF2E6]',
    border: 'border-[#EAD8BE]',
    images: ['/wife/hungry.webp', '/wife/worried.webp'],
    lines: [
      '“La despensa está bastante vacía… ¿podemos resolver la comida en la próxima lección?”',
      '“Con un plato caliente nos alcanza para seguir.”',
    ],
  },
  insecure: {
    label: 'Inquieta',
    color: 'text-[#A84E4E]',
    bg: 'bg-[#F9EDED]',
    border: 'border-[#EACCCC]',
    images: ['/wife/worried.webp', '/wife/insecure.webp'],
    lines: [
      '“El alquiler se acerca y la reserva está justa… sé que vas a resolverlo, {user}.”',
      '“Si necesitas parar cinco minutos para pensar con claridad, hazlo.”',
    ],
  },
  sick: {
    label: 'Agotada',
    color: 'text-[#8F4343]',
    bg: 'bg-[#F9EDED]',
    border: 'border-[#EACCCC]',
    images: ['/wife/sick.webp', '/wife/worried.webp'],
    lines: [
      '“Tengo algo de frío… un poco de reposo o botiquín nos vendría bien.”',
      '“No te preocupes por mí, solo cuida tu propio ritmo.”',
    ],
  },
};

function clamp(v) {
  return Math.max(0, Math.min(100, Math.round(v)));
}

function diffDays(prevDateStr, todayStr) {
  if (!prevDateStr || prevDateStr === todayStr) return 0;
  const a = Date.parse(`${prevDateStr}T00:00:00Z`);
  const b = Date.parse(`${todayStr}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.max(0, Math.floor((b - a) / 86400000));
}

export function applyDailyDecay(homeState, todayStr) {
  const base = {
    funds: 30,
    rentDueDays: 7,
    lastDecayDate: todayStr,
    stats: {
      security: 60,
      affection: 75,
      hunger: 70,
      health: 90,
    },
    inventory: {
      comida: 1,
      alquiler: 0,
      medicina: 0,
      ropa: 0,
      regalo: 0,
    },
    lastEvent: 'Hoy empezamos juntos. Todo lo que aprendas con las máquinas nos ayudará a salir adelante.',
    ...(homeState || {}),
    stats: {
      security: 60,
      affection: 75,
      hunger: 70,
      health: 90,
      ...(homeState?.stats || {}),
    },
    inventory: {
      comida: 1,
      alquiler: 0,
      medicina: 0,
      ropa: 0,
      regalo: 0,
      ...(homeState?.inventory || {}),
    },
  };

  const days = diffDays(base.lastDecayDate, todayStr);
  if (days <= 0) return { ...base, lastDecayDate: todayStr };

  let rentDueDays = typeof base.rentDueDays === 'number' ? base.rentDueDays : 7;
  let security = base.stats.security;
  let hunger = base.stats.hunger;
  let affection = base.stats.affection;
  let health = base.stats.health;
  let lastEvent = base.lastEvent;

  for (let i = 0; i < days; i += 1) {
    hunger = clamp(hunger - 12);
    affection = clamp(affection - 4);
    if (rentDueDays > 0) {
      rentDueDays -= 1;
      security = clamp(security - 3);
    } else {
      security = clamp(security - 12);
      health = clamp(health - 6);
      lastEvent = 'El alquiler está vencido; la tensión se nota en la casa.';
    }
    if (hunger < 25) {
      health = clamp(health - 7);
    }
  }

  return {
    ...base,
    rentDueDays,
    lastDecayDate: todayStr,
    stats: { security, affection, hunger, health },
    lastEvent,
  };
}

export function pickVariant(stateConfig, userName = 'cariño', completedCount = 0, seed = 0) {
  const safeName = (userName || '').trim() || 'cariño';
  const images =
    Array.isArray(stateConfig?.images) && stateConfig.images.length > 0
      ? stateConfig.images
      : [stateConfig?.image || '/wife/safe.webp'];
  const lines =
    Array.isArray(stateConfig?.lines) && stateConfig.lines.length > 0
      ? stateConfig.lines
      : ['Estoy aquí contigo.'];

  const image = images[(completedCount + seed) % images.length];
  const rawLine = lines[(completedCount * 3 + seed) % lines.length];
  const line = rawLine.replaceAll('{user}', safeName);

  return { image, line };
}

export function getWifeMood(homeState, userName = 'cariño', completedCount = 0, tapCount = 0) {
  const stats = homeState?.stats || { security: 60, affection: 75, hunger: 70, health: 90 };
  const rentDueDays = typeof homeState?.rentDueDays === 'number' ? homeState.rentDueDays : 7;

  let key = 'safe';
  if (stats.health < 45) {
    key = 'sick';
  } else if (stats.hunger < 35) {
    key = 'hungry';
  } else if (rentDueDays <= 1 || stats.security < 35) {
    key = 'insecure';
  } else if (tapCount > 0 && tapCount % 5 === 0) {
    key = 'sleepy';
  } else if (completedCount > 0 && completedCount % 4 === 0 && tapCount % 2 === 1) {
    key = 'surprised';
  } else if (stats.affection >= 80 && tapCount % 3 === 1) {
    key = 'shy';
  }

  const cfg = WIFE_STATES[key] || WIFE_STATES.safe;
  const variant = pickVariant(cfg, userName, completedCount, tapCount);

  return {
    key,
    ...cfg,
    image: variant.image,
    line: variant.line,
  };
}
