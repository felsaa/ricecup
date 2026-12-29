export const HOME_ITEMS = [
  {
    id: 'comida',
    name: 'Comida casera',
    cost: 15,
    desc: 'Quita el hambre y da un poco de calma.',
    effect: { hunger: 35, security: 5, affection: 5 },
    reactionMood: 'shy',
    reactionLines: [
      '"¿Todo esto lo conseguiste para mí, {user}?" Se sienta contigo en la mesa y te sirve la mitad.',
      'Sonríe con las mejillas tibias mientras come. "Contigo hasta el pan simple sabe a hogar."',
    ],
  },
  {
    id: 'alquiler',
    name: 'Alquiler y cuentas',
    cost: 45,
    desc: 'Reinicia el plazo del alquiler (7 días) y sube fuerte la Seguridad.',
    effect: { security: 35, affection: 10 },
    resetsRent: true,
    reactionMood: 'surprised',
    reactionLines: [
      '"¿Ya pudiste pagar el alquiler completo, {user}?" Respira profundo y te abraza con fuerza.',
      'Deja el comprobante sobre la mesa con alivio. "Por fin podremos dormir tranquilos esta semana."',
    ],
  },
  {
    id: 'medicina',
    name: 'Medicina básica',
    cost: 30,
    desc: 'Cura el malestar y recupera su Salud.',
    effect: { health: 45, security: 10, affection: 8 },
    reactionMood: 'safe',
    reactionLines: [
      'Toma la medicina y apoya la cabeza en tu hombro. "Gracias por cuidarme siempre, {user}."',
      '"Perdón por preocuparte… ya me siento mucho mejor con verte aquí."',
    ],
  },
  {
    id: 'ropa',
    name: 'Ropa de abrigo',
    cost: 40,
    desc: 'Para el frío de la pieza. Sube Salud y Seguridad.',
    effect: { health: 15, security: 20, affection: 15 },
    reactionMood: 'shy',
    reactionLines: [
      'Se envuelve en el abrigo nuevo y se sonroja. "Está súper calentito… gracias, {user}."',
      'Te mira con ternura. "Primero me abrigas a mí antes que a ti, siempre eres así."',
    ],
  },
  {
    id: 'regalo',
    name: 'Detalle pequeño',
    cost: 25,
    desc: 'Una flor, un té rico o algo que le guste.',
    effect: { affection: 28, security: 5 },
    reactionMood: 'shy',
    reactionLines: [
      '"No tenías que gastar en esto, {user}…" Lo guarda con muchísimo cuidado, sin dejar de sonreír.',
      'Se le iluminan los ojos al verlo. "Me haces sentir la mujer más afortunada del mundo."',
    ],
  },
];

export const WIFE_STATES = {
  safe: {
    label: 'Tranquila y segura',
    color: 'text-[#4F6E52]',
    border: 'border-[#CFE0CF]',
    bg: 'bg-[#EEF4EE]',
    image: '/wife/happy.webp',
    lines: [
      'Te preparó té mientras revisabas tus apuntes. "No necesitamos lujos, {user}. Con verte aquí y saber que estamos bien me basta."',
      'Ordenó tus cables sobre la mesa con cuidado. Te mira con una sonrisa tranquila, confiada en el futuro contigo.',
      'Se queda un momento viendo cómo trabajas con las máquinas. "Qué suerte tengo de caminar a tu lado."',
    ],
  },
  shy: {
    label: 'Emocionada / tímida',
    color: 'text-[#B36255]',
    border: 'border-[#EED2CD]',
    bg: 'bg-[#FBF0EE]',
    image: '/wife/shy.webp',
    lines: [
      '"No tenías que esforzarte tanto por mí, {user}…" Se sonroja un poco y no deja de mirar cómo te preocupas por cada detalle.',
      'Te tomó la mano un segundo más de lo normal. Se siente verdaderamente a salvo contigo.',
    ],
  },
  surprised: {
    label: 'Sorprendida',
    color: 'text-[#8C6D3F]',
    border: 'border-[#E9DCC3]',
    bg: 'bg-[#FAF4E8]',
    image: '/wife/surprised.webp',
    lines: [
      '"¿Todo esto lo conseguiste tú solo estudiando, {user}?" Te mira con los ojos abiertos, genuinamente impresionada.',
      'No esperaba verte llegar con tanto avance hoy. "Sabía que eras brillante con las máquinas."',
    ],
  },
  sleepy: {
    label: 'Con sueño',
    color: 'text-[#6A6575]',
    border: 'border-[#DCD9E3]',
    bg: 'bg-[#F3F1F6]',
    image: '/wife/sleepy.webp',
    lines: [
      'Se frota los ojos frente al escritorio. "Ya es tarde, {user}… ¿hacemos solo una lección más y nos dormimos?"',
      'Se quedó medio dormida esperando a que terminaras de repasar. Te sonríe débilmente para que no te sientas culpable.',
    ],
  },
  hungry: {
    label: 'Con hambre',
    color: 'text-[#9A6B2F]',
    border: 'border-[#EAD8BE]',
    bg: 'bg-[#FAF2E6]',
    image: '/wife/worried.webp',
    lines: [
      'No te quiere preocupar, pero se nota que no ha comido bien. "Estudia tranquilo, {user}, yo aguanto un poco más."',
      'Revisó la despensa casi vacía en silencio y volvió a sonreír cuando la miraste.',
    ],
  },
  insecure: {
    label: 'Preocupada por el hogar',
    color: 'text-[#9A6B2F]',
    border: 'border-[#EAD8BE]',
    bg: 'bg-[#FAF2E6]',
    image: '/wife/worried.webp',
    lines: [
      'Se quedó mirando la cuenta de la luz y el alquiler. "Confío en ti, {user}, solo me da miedo que nos falte lo básico."',
      'Aunque trata de disimularlo, el frío y las cuentas pendientes le pesan hoy.',
    ],
  },
  sick: {
    label: 'Enferma / débil',
    color: 'text-[#A84E4E]',
    border: 'border-[#EACCCC]',
    bg: 'bg-[#F9EDED]',
    image: '/wife/sick.webp',
    lines: [
      'Tiene fiebre y está abrigada en la cama. "Perdón por darte otro gasto, {user}… solo quédate un rato cerca."',
      'Se ve agotada y pálida. Necesita medicina y un poco de descanso urgente.',
    ],
  },
};

export function getWifeMood(home, userName = 'amor', completedCount = 0) {
  const { health, hunger, security, affection } = home.stats;
  const hour = new Date().getHours();
  const rentDue = typeof home.rentDueDays === 'number' ? home.rentDueDays : 7;

  let key = 'safe';
  if (health < 45) key = 'sick';
  else if (hunger < 40) key = 'hungry';
  else if (security < 45 || rentDue <= 1) key = 'insecure';
  else if (hour >= 23 || hour < 6) key = 'sleepy';
  else if (home.funds >= 80 && security >= 80) key = 'surprised';
  else if (affection >= 90 && security >= 75) key = 'shy';

  const cfg = WIFE_STATES[key];
  let pool = [...cfg.lines];

  // Mecánica 3: Diálogos extra por Afecto alto o progreso en la Ruta
  if (key === 'safe' && affection >= 85) {
    pool.push('Te abraza por la espalda un segundo. "Cada día contigo se siente más como un hogar de verdad, {user}."');
  }
  if (key === 'safe' && completedCount >= 3) {
    pool.push('"Ya llevas {count} lecciones dominadas, {user}. Me encanta ver cómo construyes nuestro futuro con tus manos."');
  }
  if (key === 'insecure' && rentDue <= 1) {
    pool.push('"El alquiler vence muy pronto, {user}… sé que estás haciendo todo lo que puedes, no te rindas."');
  }

  const seed = new Date().getDate() + Math.floor(home.funds || 0) + completedCount;
  const rawLine = pool[seed % pool.length];

  return {
    key,
    ...cfg,
    line: rawLine
      .replaceAll('{user}', userName || 'amor')
      .replaceAll('{count}', String(completedCount)),
  };
}

export function applyDailyDecay(home, todayStr) {
  const baseRent = typeof home.rentDueDays === 'number' ? home.rentDueDays : 7;
  if (!home.lastDecayDate || home.lastDecayDate === todayStr) {
    return { ...home, rentDueDays: baseRent };
  }

  const last = new Date(`${home.lastDecayDate}T00:00:00`).getTime();
  const now = new Date(`${todayStr}T00:00:00`).getTime();
  const days = Math.min(7, Math.max(0, Math.floor((now - last) / (1000 * 60 * 60 * 24))));
  if (days <= 0) return { ...home, rentDueDays: baseRent };

  const rentDueDays = Math.max(0, baseRent - days);
  const rentMissedPenalty = rentDueDays === 0 ? 15 : 0;

  const hunger = Math.max(0, home.stats.hunger - days * 18);
  const security = Math.max(0, home.stats.security - days * 12 - rentMissedPenalty);
  const healthPenalty = (hunger < 25 ? days * 12 : 0) + (security < 25 ? days * 8 : 0);
  const health = Math.max(10, home.stats.health - healthPenalty);
  const affection = Math.max(10, home.stats.affection - (security < 30 ? days * 4 : 0));

  return {
    ...home,
    rentDueDays,
    lastDecayDate: todayStr,
    stats: { hunger, security, health, affection },
  };
}
