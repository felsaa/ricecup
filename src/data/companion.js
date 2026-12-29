export const HOME_ITEMS = [
  {
    id: 'comida',
    name: 'Comida casera',
    cost: 15,
    desc: 'Quita el hambre y da un poco de calma.',
    effect: { hunger: 35, security: 5, affection: 5 },
  },
  {
    id: 'alquiler',
    name: 'Alquiler y cuentas',
    cost: 45,
    desc: 'Asegura el techo y la luz. Sube fuerte la Seguridad.',
    effect: { security: 35, affection: 10 },
  },
  {
    id: 'medicina',
    name: 'Medicina básica',
    cost: 30,
    desc: 'Cura el malestar y recupera su Salud.',
    effect: { health: 45, security: 10, affection: 8 },
  },
  {
    id: 'ropa',
    name: 'Ropa de abrigo',
    cost: 40,
    desc: 'Para el frío de la pieza. Sube Salud y Seguridad.',
    effect: { health: 15, security: 20, affection: 15 },
  },
  {
    id: 'regalo',
    name: 'Detalle pequeño',
    cost: 25,
    desc: 'Una flor, un té rico o algo que le guste.',
    effect: { affection: 28, security: 5 },
  },
];

export const WIFE_STATES = {
  safe: {
    label: 'Tranquila y segura',
    color: 'text-emerald-400',
    border: 'border-emerald-500/40',
    bg: 'bg-emerald-500/10',
    image: '/wife/happy.webp',
    lines: [
      'Te preparó té mientras revisabas tus apuntes. "No necesitamos lujos, {user}. Con verte aquí y saber que estamos bien me basta."',
      'Ordenó tus cables sobre la mesa con cuidado. Te mira con una sonrisa tranquila, confiada en el futuro contigo.',
    ],
  },
  hungry: {
    label: 'Con hambre',
    color: 'text-amber-400',
    border: 'border-amber-500/40',
    bg: 'bg-amber-500/10',
    image: '/wife/worried.webp',
    lines: [
      'No te quiere preocupar, pero se nota que no ha comido bien. "Estudia tranquilo, {user}, yo aguanto un poco más."',
      'Revisó la despensa casi vacía en silencio y volvió a sonreír cuando la miraste.',
    ],
  },
  insecure: {
    label: 'Preocupada por el hogar',
    color: 'text-amber-400',
    border: 'border-amber-500/40',
    bg: 'bg-amber-500/10',
    image: '/wife/worried.webp',
    lines: [
      'Se quedó mirando la cuenta de la luz y el alquiler. "Confío en ti, {user}, solo me da miedo que nos falte lo básico."',
      'Aunque trata de disimularlo, el frío y las cuentas pendientes le pesan hoy.',
    ],
  },
  sick: {
    label: 'Enferma / débil',
    color: 'text-rose-400',
    border: 'border-rose-500/40',
    bg: 'bg-rose-500/10',
    image: '/wife/sick.webp',
    lines: [
      'Tiene fiebre y está abrigada en la cama. "Perdón por darte otro gasto, {user}… solo quédate un rato cerca."',
      'Se ve agotada y pálida. Necesita medicina y un poco de descanso urgente.',
    ],
  },
};

export function getWifeMood(home, userName = 'amor') {
  const { health, hunger, security } = home.stats;
  let key = 'safe';
  if (health < 45) key = 'sick';
  else if (hunger < 40) key = 'hungry';
  else if (security < 45) key = 'insecure';

  const cfg = WIFE_STATES[key];
  const seed = new Date().getDate() + Math.floor(home.funds || 0);
  const rawLine = cfg.lines[seed % cfg.lines.length];

  return {
    key,
    ...cfg,
    line: rawLine.replaceAll('{user}', userName || 'amor'),
  };
}

/**
 * Aplica deterioro diario realista según los días desde la última visita.
 */
export function applyDailyDecay(home, todayStr) {
  if (!home.lastDecayDate || home.lastDecayDate === todayStr) return home;
  const last = new Date(`${home.lastDecayDate}T00:00:00`).getTime();
  const now = new Date(`${todayStr}T00:00:00`).getTime();
  const days = Math.min(7, Math.max(0, Math.floor((now - last) / (1000 * 60 * 60 * 24))));
  if (days <= 0) return home;

  const hunger = Math.max(0, home.stats.hunger - days * 18);
  const security = Math.max(0, home.stats.security - days * 12);
  const healthPenalty = (hunger < 25 ? days * 12 : 0) + (security < 25 ? days * 8 : 0);
  const health = Math.max(10, home.stats.health - healthPenalty);
  const affection = Math.max(10, home.stats.affection - (security < 30 ? days * 4 : 0));

  return {
    ...home,
    lastDecayDate: todayStr,
    stats: { hunger, security, health, affection },
  };
}
