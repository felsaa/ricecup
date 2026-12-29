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
  shy: {
    label: 'Emocionada / tímida',
    color: 'text-pink-400',
    border: 'border-pink-500/40',
    bg: 'bg-pink-500/10',
    image: '/wife/shy.webp',
    lines: [
      '"No tenías que esforzarte tanto por mí, {user}…" Se sonroja un poco y no deja de mirar cómo te preocupas por cada detalle.',
      'Te tomó la mano un segundo más de lo normal. Se siente verdaderamente a salvo contigo.',
    ],
  },
  surprised: {
    label: 'Sorprendida',
    color: 'text-cyan-400',
    border: 'border-cyan-500/40',
    bg: 'bg-cyan-500/10',
    image: '/wife/surprised.webp',
    lines: [
      '"¿Todo esto lo conseguiste tú solo estudiando, {user}?" Te mira con los ojos abiertos, genuinamente impresionada.',
      'No esperaba verte llegar con tanto avance hoy. "Sabía que eras brillante con las máquinas."',
    ],
  },
  sleepy: {
    label: 'Con sueño',
    color: 'text-indigo-300',
    border: 'border-indigo-500/40',
    bg: 'bg-indigo-500/10',
    image: '/wife/sleepy.webp',
    lines: [
      'Se frota los ojos frente al escritorio. "Ya es tarde, {user}… ¿hacemos solo una lección más y nos dormimos?"',
      'Se quedó medio dormida esperando a que terminaras de repasar. Te sonríe débilmente para que no te sientas culpable.',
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
  const { health, hunger, security, affection } = home.stats;
  const hour = new Date().getHours();

  let key = 'safe';
  if (health < 45) key = 'sick';
  else if (hunger < 40) key = 'hungry';
  else if (security < 45) key = 'insecure';
  else if (hour >= 23 || hour < 6) key = 'sleepy';
  else if (home.funds >= 80 && security >= 80) key = 'surprised';
  else if (affection >= 90 && security >= 75) key = 'shy';

  const cfg = WIFE_STATES[key];
  const seed = new Date().getDate() + Math.floor(home.funds || 0);
  const rawLine = cfg.lines[seed % cfg.lines.length];

  return {
    key,
    ...cfg,
    line: rawLine.replaceAll('{user}', userName || 'amor'),
  };
}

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
