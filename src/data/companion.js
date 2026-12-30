import { COMPANION_MESSAGES } from './companionMessages';

export const RENT_COST = 45;
export const RENT_CYCLE_DAYS = 7;
export const MAX_LEDGER_ENTRIES = 30;

export const EXPRESSION_IMAGES = {
  care: '/wife/care.webp',
  focused_proud: '/wife/focused_proud.webp',
  gentle_scold: '/wife/gentle_scold.webp',
  grateful: '/wife/grateful.webp',
  happy: '/wife/happy.webp',
  hungry: '/wife/hungry.webp',
  pensive: '/wife/pensive.webp',
  relieved: '/wife/relieved.webp',
  sad: '/wife/sad.webp',
  shy: '/wife/shy.webp',
  sick: '/wife/sick.webp',
  sleepy: '/wife/sleepy.webp',
  sleepy_warm: '/wife/sleepy_warm.webp',
  surprised: '/wife/surprised.webp',
  tender_devoted: '/wife/tender_devoted.webp',
  worried: '/wife/worried.webp',
};

export const HOME_ITEMS = [
  {
    id: 'comida',
    name: 'Comida caliente',
    cost: 12,
    desc: 'Reduce el hambre y mejora un poco el ánimo.',
    effect: { hunger: 32, affection: 6, health: 4 },
    reactionMood: 'happy',
    reactionLines: [
      { text: '¡Qué rico huele! Gracias por traer algo caliente, {user}.', expression: 'grateful' },
      { text: 'Me hacía falta comer algo así… siéntate conmigo un rato.', expression: 'happy' },
    ],
  },
  {
    id: 'alquiler',
    name: 'Pago de alquiler',
    cost: RENT_COST,
    desc: `Cubre el cuarto por ${RENT_CYCLE_DAYS} días y devuelve la tranquilidad.`,
    resetsRent: true,
    effect: { security: 40, affection: 12 },
    reactionMood: 'relieved',
    reactionLines: [
      { text: 'Pagaste el alquiler… por fin puedo respirar sin ese nudo en el pecho.', expression: 'relieved' },
      { text: 'Gracias por sostener este techo, {user}. Hoy duermo en paz.', expression: 'tender_devoted' },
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
      { text: 'El té me sentó de maravilla. Cuídate tú también, ¿sí?', expression: 'care' },
      { text: 'Qué atento eres… siempre pendiente de que no me falte nada.', expression: 'shy' },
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
      { text: '¿En serio es para mí? Es suave… me da vergüenza aceptar tanto.', expression: 'shy' },
      { text: 'Con este abrigo ya no se siente el frío de la noche.', expression: 'sleepy_warm' },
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
      { text: 'No hacía falta gastar en mí, {user}… pero me hiciste el día.', expression: 'surprised' },
      { text: 'Lo voy a guardar aquí mismo. Gracias por no olvidar que existo.', expression: 'grateful' },
    ],
  },
];

export const WIFE_STATES = {
  safe: {
    label: 'Tranquila y segura',
    color: 'text-[#4F6E52]',
    images: ['/wife/happy.webp', '/wife/tender_devoted.webp'],
    lines: [
      { text: 'Verte estudiar con tanta calma me da paz, {user}.', expression: 'tender_devoted' },
      { text: 'Mientras estemos juntos, este cuarto se siente como un hogar.', expression: 'happy' },
    ],
  },
  love: {
    label: 'Agradecida',
    color: 'text-[#B36255]',
    images: ['/wife/grateful.webp', '/wife/tender_devoted.webp'],
    lines: [
      { text: 'Cada avance tuyo es un respiro para los dos.', expression: 'grateful' },
      { text: 'Gracias por no rendirte, {user}.', expression: 'tender_devoted' },
    ],
  },
  shy: {
    label: 'Conmovida',
    color: 'text-[#9A6B2F]',
    images: ['/wife/shy.webp', '/wife/pensive.webp'],
    lines: [
      { text: 'A veces me da pena no poder ayudarte más con el código, pero aquí estoy.', expression: 'shy' },
      { text: 'Sonríes distinto cuando resuelves algo difícil.', expression: 'focused_proud' },
    ],
  },
  relieved: {
    label: 'Aliviada',
    color: 'text-[#466855]',
    images: ['/wife/relieved.webp', '/wife/happy.webp'],
    lines: [
      { text: 'Qué alivio sentir que el piso está firme otra vez.', expression: 'relieved' },
      { text: 'Podemos descansar un momento antes de la siguiente lección.', expression: 'sleepy_warm' },
    ],
  },
  care: {
    label: 'Cuidándote',
    color: 'text-[#6F8F72]',
    images: ['/wife/care.webp', '/wife/gentle_scold.webp'],
    lines: [
      { text: 'Te preparé té mientras revisabas tus apuntes. Con verte concentrado y saber que estamos bien me basta.', expression: 'care' },
      { text: 'No te olvides de parpadear y tomar agua, {user}.', expression: 'gentle_scold' },
    ],
  },
  hungry: {
    label: 'Con hambre',
    color: 'text-[#9A6B2F]',
    images: ['/wife/hungry.webp', '/wife/worried.webp'],
    lines: [
      { text: 'La despensa está flaca… ¿nos alcanza para algo caliente hoy?', expression: 'hungry' },
      { text: 'Si consigues un poco de comida, compartimos.', expression: 'care' },
    ],
  },
  worried: {
    label: 'Preocupada',
    color: 'text-[#9A6B2F]',
    images: ['/wife/worried.webp', '/wife/pensive.webp'],
    lines: [
      { text: 'El alquiler se acerca y me pesa el silencio de la habitación.', expression: 'worried' },
      { text: 'Confío en tu cabeza, {user}, solo no te cargues todo tú solo.', expression: 'tender_devoted' },
    ],
  },
  sick: {
    label: 'Agotada / Débil',
    color: 'text-[#8F4343]',
    images: ['/wife/sick.webp', '/wife/sleepy.webp'],
    lines: [
      { text: 'Me duele un poco el cuerpo… un poco de abrigo o medicina ayudaría.', expression: 'sick' },
      { text: 'Perdón por bajar el ritmo hoy.', expression: 'sleepy' },
    ],
  },
  sad: {
    label: 'Triste',
    color: 'text-[#8F4343]',
    images: ['/wife/sad.webp', '/wife/pensive.webp'],
    lines: [
      { text: 'No te castigues si hoy costó más de la cuenta.', expression: 'sad' },
      { text: 'Mañana podemos intentarlo de nuevo, {user}.', expression: 'tender_devoted' },
    ],
  },
};

const MOOD_EXTRA_LINES = {
  safe: [...COMPANION_MESSAGES.growth, ...COMPANION_MESSAGES.care.slice(0, 2)],
  love: [...COMPANION_MESSAGES.containment.slice(0, 4), ...COMPANION_MESSAGES.care.slice(0, 3)],
  shy: [...COMPANION_MESSAGES.care.slice(0, 5), ...COMPANION_MESSAGES.containment.slice(0, 4)],
  relieved: [...COMPANION_MESSAGES.containment.slice(0, 5), ...COMPANION_MESSAGES.growth.slice(0, 3)],
  care: [...COMPANION_MESSAGES.care, ...COMPANION_MESSAGES.containment.slice(0, 3)],
  hungry: [COMPANION_MESSAGES.care[0], COMPANION_MESSAGES.care[5], ...COMPANION_MESSAGES.containment.slice(0, 3)],
  worried: [...COMPANION_MESSAGES.containment, ...COMPANION_MESSAGES.care.slice(0, 3)],
  sick: [...COMPANION_MESSAGES.care, ...COMPANION_MESSAGES.containment.slice(0, 4)],
  sad: [...COMPANION_MESSAGES.containment, ...COMPANION_MESSAGES.care.slice(0, 4)],
};

function normalizeEntry(entry, fallbackExpression) {
  if (typeof entry === 'string') {
    return { text: entry, expression: fallbackExpression };
  }
  return {
    text: entry?.text || 'Estoy contigo, {user}.',
    expression: entry?.expression || fallbackExpression,
  };
}

function formatLine(line, userName) {
  const safeName = (userName || '').trim() || 'cariño';
  return line.replace(/\{user\}/g, safeName);
}

function clampStat(v) {
  return Math.max(0, Math.min(100, Math.round(Number(v) || 0)));
}

export function appendLedgerEntry(ledger, entry) {
  const prev = Array.isArray(ledger) ? ledger : [];
  const next = [
    {
      id: entry.id || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      at: entry.at || new Date().toISOString().slice(0, 16).replace('T', ' '),
      type: entry.type, // 'income' | 'expense' | 'inventory_use'
      amount: Number(entry.amount) || 0,
      label: entry.label || 'Movimiento',
      balanceAfter: Number(entry.balanceAfter) || 0,
    },
    ...prev,
  ];
  return next.slice(0, MAX_LEDGER_ENTRIES);
}

export function creditFunds(home, amount, label, at) {
  const safeAmount = Math.max(0, Math.round(Number(amount) || 0));
  const currentFunds = Math.max(0, Math.round(Number(home?.funds) || 0));
  const balanceAfter = currentFunds + safeAmount;
  return {
    ...home,
    funds: balanceAfter,
    ledger: appendLedgerEntry(home?.ledger, {
      at,
      type: 'income',
      amount: safeAmount,
      label,
      balanceAfter,
    }),
  };
}

export function applyHomeItemTransaction(home, item, usedFromInventory = false, at) {
  const currentFunds = Math.max(0, Math.round(Number(home?.funds) || 0));
  const currentInv = {
    comida: 0,
    alquiler: 0,
    medicina: 0,
    ropa: 0,
    regalo: 0,
    ...(home?.inventory || {}),
  };
  const owned = Math.max(0, Math.round(Number(currentInv[item.id]) || 0));

  if (usedFromInventory) {
    if (owned <= 0) {
      return { ok: false, reason: 'empty_inventory', home };
    }
  } else {
    const cost = Math.max(0, Math.round(Number(item.cost) || 0));
    if (currentFunds < cost) {
      return { ok: false, reason: 'insufficient_funds', missing: cost - currentFunds, home };
    }
  }

  const s = home?.stats || { security: 60, affection: 75, hunger: 70, health: 90 };
  const nextStats = {
    security: clampStat(s.security + (item.effect?.security || 0)),
    affection: clampStat(s.affection + (item.effect?.affection || 0)),
    hunger: clampStat(s.hunger + (item.effect?.hunger || 0)),
    health: clampStat(s.health + (item.effect?.health || 0)),
  };

  const spent = usedFromInventory ? 0 : Math.max(0, Math.round(Number(item.cost) || 0));
  const nextFunds = currentFunds - spent;
  const nextInv = {
    ...currentInv,
    [item.id]: usedFromInventory ? owned - 1 : owned,
  };
  const nextRentDays = item.resetsRent ? RENT_CYCLE_DAYS : home?.rentDueDays ?? RENT_CYCLE_DAYS;

  const eventMsg = item.resetsRent
    ? `Pagaste ${item.name} ($${spent}). Alquiler cubierto por ${RENT_CYCLE_DAYS} días.`
    : usedFromInventory
    ? `Usaste ${item.name} de la despensa.`
    : `Compraste y aplicaste ${item.name} (-$${spent}).`;

  const nextHome = {
    ...home,
    funds: nextFunds,
    rentDueDays: nextRentDays,
    stats: nextStats,
    inventory: nextInv,
    lastEvent: eventMsg,
    ledger: appendLedgerEntry(home?.ledger, {
      at,
      type: usedFromInventory ? 'inventory_use' : 'expense',
      amount: spent,
      label: usedFromInventory ? `Uso despensa: ${item.name}` : `Compra: ${item.name}`,
      balanceAfter: nextFunds,
    }),
  };

  return { ok: true, spent, home: nextHome };
}

export function getLinesForMood(moodKey, baseLines = []) {
  return [...baseLines, ...(MOOD_EXTRA_LINES[moodKey] || [])];
}

export function pickVariant(stateCfg, userName, seed = 0, extraLines = [], fallbackExpression = 'happy') {
  const images = stateCfg?.images || ['/wife/happy.webp'];
  const combined = [...(stateCfg?.lines || []), ...(extraLines || [])];
  const safeSeed = Math.abs(Number(seed) || 0);
  const defaultExpr =
    images[safeSeed % images.length]
      ?.split('/')
      .pop()
      ?.replace('.webp', '') || fallbackExpression;

  const chosen =
    combined.length > 0
      ? normalizeEntry(combined[safeSeed % combined.length], defaultExpr)
      : { text: 'Estoy contigo, {user}.', expression: fallbackExpression };

  const image = EXPRESSION_IMAGES[chosen.expression] || images[0] || '/wife/happy.webp';

  return {
    image,
    expression: chosen.expression,
    line: formatLine(chosen.text, userName),
  };
}

export function resolveMoodKey(home, completedCount = 0) {
  const stats = home?.stats ?? { security: 60, affection: 75, hunger: 70, health: 90 };
  const rentDueDays = typeof home?.rentDueDays === 'number' ? home.rentDueDays : RENT_CYCLE_DAYS;

  if (stats.health < 45) return 'sick';
  if (stats.hunger < 35) return 'hungry';
  if (rentDueDays <= 2 || stats.security < 35) return 'worried';
  if (stats.affection >= 88 && stats.security >= 70) return 'love';
  if (completedCount > 0 && completedCount % 4 === 0) return 'relieved';
  if (stats.affection < 55) return 'sad';
  return 'safe';
}

export function buildHomeTelemetry(home, completedCount = 0) {
  const stats = home?.stats ?? { security: 60, affection: 75, hunger: 70, health: 90 };
  const funds = Math.max(0, Math.round(Number(home?.funds ?? 0)));
  const rentDueDays = typeof home?.rentDueDays === 'number' ? home.rentDueDays : RENT_CYCLE_DAYS;
  const inventory = home?.inventory ?? {};
  const ledger = Array.isArray(home?.ledger) ? home.ledger : [];

  const rentCoveragePct = Math.max(
    0,
    Math.min(100, Math.round((rentDueDays / RENT_CYCLE_DAYS) * 100))
  );
  const rentDeficit = Math.max(0, RENT_COST - funds);
  const rentReserve = Math.min(funds, RENT_COST);
  const freeCash = Math.max(0, funds - RENT_COST);
  const cyclesAffordable = Math.floor(funds / RENT_COST);
  const rentRunwayDays = rentDueDays + cyclesAffordable * RENT_CYCLE_DAYS;

  const mealsOwned = Number(inventory.comida || 0);
  const mealDaysCovered = Math.round(mealsOwned * 3.5);
  const runwayDays = Math.min(rentRunwayDays, Math.max(1, rentDueDays + mealDaysCovered));

  const totalIncome = ledger
    .filter((e) => e.type === 'income')
    .reduce((acc, e) => acc + (Number(e.amount) || 0), 0);
  const totalExpense = ledger
    .filter((e) => e.type === 'expense')
    .reduce((acc, e) => acc + (Number(e.amount) || 0), 0);

  const isHungryPenalty = stats.hunger < 30;
  const isRentOverdue = rentDueDays === 0;

  const paramDetails = [
    {
      key: 'security',
      label: 'Seguridad',
      value: stats.security,
      threshold: 35,
      dailyDecay: isRentOverdue ? 13 : 5,
      moodImpact: 'worried',
      isCritical: stats.security < 35,
      note: isRentOverdue ? 'Alquiler vencido (-8 extra/día)' : 'Estable si cubres el alquiler',
    },
    {
      key: 'affection',
      label: 'Afecto',
      value: stats.affection,
      threshold: 55,
      dailyDecay: 3,
      moodImpact: 'sad',
      isCritical: stats.affection < 55,
      note: stats.affection >= 88 ? 'Vínculo alto (activa gratitud)' : 'Cae lento si no atiendes el hogar',
    },
    {
      key: 'hunger',
      label: 'Saciedad',
      value: stats.hunger,
      threshold: 35,
      dailyDecay: 9,
      moodImpact: 'hungry',
      isCritical: stats.hunger < 35,
      note: isHungryPenalty ? 'Penaliza Salud (-6/día)' : 'Principal gasto diario de energía',
    },
    {
      key: 'health',
      label: 'Salud',
      value: stats.health,
      threshold: 45,
      dailyDecay: isHungryPenalty ? 6 : 2,
      moodImpact: 'sick',
      isCritical: stats.health < 45,
      note: isHungryPenalty ? 'Cae rápido por falta de comida' : 'Protegida mientras haya saciedad',
    },
  ];

  const alerts = paramDetails.filter((p) => p.isCritical);
  const driverMoodKey = resolveMoodKey(home, completedCount);

  let driverReason = 'Parámetros estables y alquiler dentro de margen.';
  if (stats.health < 45) {
    driverReason = `Salud en ${stats.health}% (bajo el umbral de 45%).`;
  } else if (stats.hunger < 35) {
    driverReason = `Saciedad en ${stats.hunger}% (bajo el umbral de 35%).`;
  } else if (rentDueDays <= 2 || stats.security < 35) {
    driverReason =
      rentDueDays <= 2
        ? `Alquiler por vencer en ${rentDueDays} ${rentDueDays === 1 ? 'día' : 'días'}.`
        : `Seguridad en ${stats.security}% (bajo el umbral de 35%).`;
  } else if (stats.affection >= 88 && stats.security >= 70) {
    driverReason = 'Vínculo alto y hogar sólido.';
  } else if (completedCount > 0 && completedCount % 4 === 0) {
    driverReason = 'Hito de estudio completado.';
  } else if (stats.affection < 55) {
    driverReason = `Afecto en ${stats.affection}% (bajo el umbral de 55%).`;
  }

  return {
    funds,
    rentCost: RENT_COST,
    rentCycleDays: RENT_CYCLE_DAYS,
    rentDueDays,
    rentCoveragePct,
    rentDeficit,
    rentReserve,
    freeCash,
    rentRunwayDays,
    runwayDays,
    totalIncome,
    totalExpense,
    netCashflow: totalIncome - totalExpense,
    ledger,
    inventoryCount: Object.values(inventory).reduce((acc, n) => acc + (Number(n) || 0), 0),
    paramDetails,
    alerts,
    driverMoodKey,
    driverReason,
  };
}

export function applyDailyDecay(home, todayStr) {
  const fallback = {
    funds: 30,
    rentDueDays: RENT_CYCLE_DAYS,
    lastDecayDate: todayStr,
    stats: { security: 60, affection: 75, hunger: 70, health: 90 },
    inventory: { comida: 1, alquiler: 0, medicina: 0, ropa: 0, regalo: 0 },
    ledger: [],
    lastEvent: 'Hoy empezamos juntos. Todo lo que aprendas con las máquinas nos ayudará a salir adelante.',
  };

  if (!home || !home.stats) return fallback;

  const base = {
    ...fallback,
    ...home,
    stats: { ...fallback.stats, ...home.stats },
    inventory: { ...fallback.inventory, ...(home.inventory || {}) },
    ledger: Array.isArray(home.ledger) ? home.ledger : [],
  };

  const lastDate = base.lastDecayDate || todayStr;
  if (lastDate === todayStr) return base;

  const msPerDay = 86400000;
  const parsedLast = Date.parse(`${lastDate}T00:00:00Z`);
  const parsedToday = Date.parse(`${todayStr}T00:00:00Z`);
  const elapsedDays =
    Number.isFinite(parsedLast) && Number.isFinite(parsedToday)
      ? Math.max(0, Math.min(14, Math.floor((parsedToday - parsedLast) / msPerDay)))
      : 0;

  if (elapsedDays === 0) {
    return { ...base, lastDecayDate: todayStr };
  }

  const prevRent = typeof base.rentDueDays === 'number' ? base.rentDueDays : RENT_CYCLE_DAYS;
  const nextRent = Math.max(0, prevRent - elapsedDays);
  const overduePenalty = nextRent === 0 ? 8 * elapsedDays : 0;

  const nextStats = {
    hunger: clampStat(base.stats.hunger - 9 * elapsedDays),
    security: clampStat(base.stats.security - 5 * elapsedDays - overduePenalty),
    affection: clampStat(base.stats.affection - 3 * elapsedDays),
    health: clampStat(
      base.stats.health - (base.stats.hunger < 30 ? 6 * elapsedDays : 2 * elapsedDays)
    ),
  };

  return {
    ...base,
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
  const key = resolveMoodKey(home, completedCount);
  const cfg = WIFE_STATES[key] || WIFE_STATES.safe;
  const extraLines = MOOD_EXTRA_LINES[key] || [];
  const variant = pickVariant(cfg, userName, seed + completedCount, extraLines, key);

  return {
    key,
    ...cfg,
    expression: variant.expression,
    image: variant.image,
    line: variant.line,
  };
}
