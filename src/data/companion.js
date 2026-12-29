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
      '"Gracias por acordarte de comer bien conmigo. Así tenemos fuerzas para todo lo que venga."',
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
      'Te mira con orgullo sincero. "Cada vez que creía que no iba a alcanzar, tú encontrabas la forma."',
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
      '"Cuando estás cerca hasta el malestar pesa menos. Gracias por no dejarme sola."',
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
      '"Ven, compartamos el abrigo un rato. No quiero que pases frío estudiando."',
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
      '"Con un gesto así me basta para recordar que todo nuestro esfuerzo vale la pena."',
    ],
  },
];

export const WIFE_STATES = {
  safe: {
    label: 'Tranquila y segura',
    color: 'text-[#4F6E52]',
    border: 'border-[#CFE0CF]',
    bg: 'bg-[#EEF4EE]',
    images: ['/wife/happy.webp', '/wife/shy.webp'],
    lines: [
      'Te preparó té mientras revisabas tus apuntes. "No necesitamos lujos, {user}. Con verte aquí y saber que estamos bien me basta."',
      'Ordenó tus cables sobre la mesa con cuidado. Te mira con una sonrisa tranquila, confiada en el futuro contigo.',
      'Se queda un momento viendo cómo trabajas con las máquinas. "Qué suerte tengo de caminar a tu lado."',
      '"No importa cuánto falte para la meta, {user}. Mientras estemos juntos en esta mesa, ya ganamos."',
      'Te acerca una taza caliente sin hacer ruido. "Descansa un segundo. Lo estás haciendo increíble."',
      '"Me encanta la paz que siento cuando llegas a casa, aunque vengas cansado."',
    ],
  },
  shy: {
    label: 'Agradecida y tierna',
    color: 'text-[#B36255]',
    border: 'border-[#EED2CD]',
    bg: 'bg-[#FBF0EE]',
    images: ['/wife/shy.webp', '/wife/happy.webp'],
    lines: [
      '"No tenías que esforzarte tanto por mí, {user}…" Se sonroja un poco y no deja de mirar cómo te preocupas por cada detalle.',
      'Te tomó la mano un segundo más de lo normal. Se siente verdaderamente a salvo contigo.',
      '"A veces pienso que no merezco tanto cuidado… pero prometo cuidarte igual de bien, {user}."',
      'Sonríe bajando un poco la mirada. "Cada detalle tuyo me recuerda que no estoy sola."',
      '"Gracias por no rendirte conmigo ni con nosotros. Eres mi lugar seguro."',
      '"Cuando el mundo se pone difícil allá afuera, tu abrazo siempre lo arregla todo."',
    ],
  },
  surprised: {
    label: 'Sorprendida y orgullosa',
    color: 'text-[#8C6D3F]',
    border: 'border-[#E9DCC3]',
    bg: 'bg-[#FAF4E8]',
    images: ['/wife/surprised.webp', '/wife/happy.webp'],
    lines: [
      '"¿Todo esto lo conseguiste tú solo estudiando, {user}?" Te mira con los ojos abiertos, genuinamente impresionada.',
      'No esperaba verte llegar con tanto avance hoy. "Sabía que eras brillante con las máquinas."',
      '"Mírate todo lo que has logrado desde que empezamos en esta pieza. Estoy muy orgullosa de ti."',
    ],
  },
  sleepy: {
    label: 'Con sueño, pero cerca',
    color: 'text-[#6A6575]',
    border: 'border-[#DCD9E3]',
    bg: 'bg-[#F3F1F6]',
    images: ['/wife/sleepy.webp', '/wife/worried.webp'],
    lines: [
      'Se frota los ojos frente al escritorio. "Ya es tarde, {user}… ¿hacemos solo una lección más y nos dormimos?"',
      'Se quedó medio dormida esperando a que terminaras de repasar. Te sonríe débilmente para que no te sientas culpable.',
      '"No te quedes despierto solo si te sientes agotado. Mañana también cuenta, ¿sí?"',
    ],
  },
  hungry: {
    label: 'Con hambre, pero contigo',
    color: 'text-[#9A6B2F]',
    border: 'border-[#EAD8BE]',
    bg: 'bg-[#FAF2E6]',
    images: ['/wife/worried.webp', '/wife/sleepy.webp'],
    lines: [
      'No te quiere preocupar, pero se nota que no ha comido bien. "Estudia tranquilo, {user}, yo aguanto un poco más."',
      'Revisó la despensa casi vacía en silencio y volvió a sonreír cuando la miraste.',
      '"No te castigues si hoy alcanzó para poco. Ya vendrán días mejores; mientras tanto nos tenemos el uno al otro."',
    ],
  },
  insecure: {
    label: 'Preocupada, pero firme',
    color: 'text-[#9A6B2F]',
    border: 'border-[#EAD8BE]',
    bg: 'bg-[#FAF2E6]',
    images: ['/wife/worried.webp'],
    lines: [
      'Se quedó mirando la cuenta de la luz y el alquiler. "Confío en ti, {user}, solo me da miedo que nos falte lo básico."',
      'Te toma de la mano con firmeza. "Aunque hoy falte dinero o las cosas salgan mal, {user}, no te voy a soltar."',
      '"Un mal día no significa que hayas fallado. Respira hondo; mañana volvemos a intentarlo juntos."',
      '"No tienes que cargar todo el peso tú solo. Si hace falta, cenamos algo sencillo y seguimos adelante."',
      '"Sé que te esfuerzas el doble cuando te preocupas. No te castigues: siempre estaré de tu lado."',
    ],
  },
  sick: {
    label: 'Enferma / necesita apoyo',
    color: 'text-[#A84E4E]',
    border: 'border-[#EACCCC]',
    bg: 'bg-[#F9EDED]',
    images: ['/wife/sick.webp', '/wife/worried.webp'],
    lines: [
      'Tiene fiebre y está abrigada en la cama. "Perdón por darte otro gasto, {user}… solo quédate un rato cerca."',
      'Se ve agotada y pálida. "No te desesperes, {user}. Vamos paso a paso, una lección a la vez."',
      '"Pase lo que pase hoy, no te rindas contigo mismo. Yo sigo creyendo en ti."',
      '"Esta tormenta también va a pasar. Solo quédate un momento conmigo y volvamos a empezar."',
    ],
  },
};

export function pickVariant(cfg, userName = 'amor', completedCount = 0, variantSeed = 0) {
  const imgPool = Array.isArray(cfg.images) && cfg.images.length > 0 ? cfg.images : [cfg.image];
  const linePool = Array.isArray(cfg.lines) ? cfg.lines : [];

  const imgIdx = Math.abs(variantSeed) % imgPool.length;
  const lineIdx = Math.abs(variantSeed) % linePool.length;

  return {
    image: imgPool[imgIdx],
    line: (linePool[lineIdx] || '')
      .replaceAll('{user}', userName || 'amor')
      .replaceAll('{count}', String(completedCount)),
  };
}

export function getWifeMood(home, userName = 'amor', completedCount = 0, tapCount = 0) {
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

  if (key === 'safe' && affection >= 85) {
    pool.push('Te abraza por la espalda un segundo. "Cada día contigo se siente más como un hogar de verdad, {user}."');
  }
  if (key === 'safe' && completedCount >= 3) {
    pool.push('"Ya llevas {count} lecciones dominadas, {user}. Me encanta ver cómo construyes nuestro futuro con tus manos."');
  }
  if (key === 'insecure' && rentDue <= 1) {
    pool.push('"El alquiler vence muy pronto, {user}… sé que estás haciendo todo lo que puedes, no te rindas."');
  }

  const seed = new Date().getDate() + Math.floor(home.funds || 0) + completedCount + tapCount;
  const variant = pickVariant({ ...cfg, lines: pool }, userName, completedCount, seed);

  return {
    key,
    ...cfg,
    image: variant.image,
    line: variant.line,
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
