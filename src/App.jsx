import React, { useState, useEffect } from 'react';
import {
  Flame,
  Zap,
  Map as MapIcon,
  Play,
  Users,
  Sparkles,
  CheckCircle2,
  XCircle,
  RotateCcw,
  RefreshCw,
  ShieldAlert,
  BookOpen,
  ChevronRight,
  Award,
  Plus,
  Trash2,
  MessageSquare,
  Target,
  Brain,
  Terminal,
} from 'lucide-react';

const MENTORS = [
  {
    id: 'sofia',
    name: 'Sofía Valdés',
    role: 'SRE Staff Engineer',
    badge: 'Arquitecta de Caos',
    accent: 'cyan',
    avatarBg: 'from-cyan-500 to-blue-700',
    initials: 'SV',
    emoji: '🛡️',
    bio: '12 años levantando sistemas críticos en producción. Odia los parches temporales y ama los logs claros.',
    quote: 'Si no lo puedes medir ni reproducir, solo estás rezando.',
  },
  {
    id: 'mateo',
    name: 'Mateo Rojas',
    role: 'Tech Recruiter & Estratega',
    badge: 'Estratega Tech',
    accent: 'emerald',
    avatarBg: 'from-emerald-500 to-teal-700',
    initials: 'MR',
    emoji: '🎯',
    bio: 'Sabe exactamente qué filtran los equipos de contratación y qué habilidades te suben el techo salarial.',
    quote: 'No necesitas saberlo todo; necesitas demostrar criterio bajo presión.',
  },
  {
    id: 'elena',
    name: 'Elena K.',
    role: 'Coach de Inglés Técnico',
    badge: 'Comunicación Global',
    accent: 'violet',
    avatarBg: 'from-violet-500 to-purple-700',
    initials: 'EK',
    emoji: '🌐',
    bio: 'Prepara perfiles técnicos para entrevistas remotas, documentación oficial y negociación en inglés.',
    quote: 'El inglés técnico multiplica tu mercado laboral sin que aprendas otro framework.',
  },
  {
    id: 'tomas',
    name: 'Tomás Méndez',
    role: 'Ingeniero OT / Electrónica',
    badge: 'Campo & Control',
    accent: 'amber',
    avatarBg: 'from-amber-500 to-orange-700',
    initials: 'TM',
    emoji: '⚡',
    bio: 'Puente entre el mundo físico (tableros, PLC, telemetría) y las redes IT modernas.',
    quote: 'Cuando un sensor falla en planta, ningún tutorial de YouTube te salva: manda el multímetro.',
  },
];

const ONBOARDING_STEPS = [
  {
    id: 'scope',
    title: '¿Qué tipo de problemas te dan energía resolver?',
    subtitle: 'Paso 1 · Amplio. Descarta lo que odias sin culpa.',
    options: [
      { id: 'infra', label: 'Infraestructura, redes y Linux', tag: 'Sistemas' },
      { id: 'code', label: 'Crear software, APIs y automatizaciones', tag: 'Dev' },
      { id: 'hardware', label: 'Electrónica, tableros y sensores', tag: 'OT / Campo' },
      { id: 'data', label: 'Analizar datos, métricas y patrones', tag: 'Datos' },
    ],
    altPool: [
      { id: 'security', label: 'Ciberseguridad ofensiva / defensiva', tag: 'Sec' },
      { id: 'design', label: 'Diseño de producto y experiencia UX', tag: 'Producto' },
      { id: 'ops', label: 'Gestión de proyectos y operaciones', tag: 'Ops' },
    ],
  },
  {
    id: 'environment',
    title: '¿Dónde te imaginas trabajando mejor?',
    subtitle: 'Paso 2 · Específico. Afinamos tu entorno real.',
    options: [
      { id: 'terminal', label: 'Frente a la terminal / homelab / remoto', tag: 'Remoto' },
      { id: 'hybrid', label: 'Mitad oficina/remoto y mitad terreno', tag: 'Híbrido' },
      { id: 'solo', label: 'Independiente / consultoría técnica', tag: 'Freelance' },
      { id: 'team', label: 'Equipo de ingeniería estructurado', tag: 'Corp' },
    ],
    altPool: [
      { id: 'startup', label: 'Entorno rápido y caótico (startup)', tag: 'Startup' },
      { id: 'industrial', label: 'Planta industrial o data center físico', tag: 'Campo' },
      { id: 'research', label: 'Laboratorio, documentación y prototipos', tag: 'I+D' },
    ],
  },
];

const COMPLEMENT_SUGGESTIONS = [
  { id: 'english', label: 'Inglés técnico (lectura + entrevistas)', why: '+40% empleabilidad remota' },
  { id: 'networking', label: 'Fundamentos de redes (TCP/IP, DNS)', why: 'Base transversal en TI y OT' },
  { id: 'storytelling', label: 'Explicar incidentes sin jerga (Feynman)', why: 'Clave para ascender a Senior/Lead' },
];

const CHECKPOINTS = [
  {
    id: 'cp1',
    title: 'Soporte TI & Diagnóstico Base',
    role: 'Checkpoint 1',
    status: 'active',
    cert: 'CompTIA A+ / Base Linux',
    progress: 68,
    mentorId: 'mateo',
    caseTitle: 'Caso Real: La impresora y la red fantasma',
    caseSummary:
      'Una sucursal pierde acceso al sistema interno después de un reinicio eléctrico. El switch responde a ping, pero nadie resuelve nombres de dominio.',
    question: '¿Qué verificas primero para aislar la falla en menos de 2 minutos?',
    options: [
      'Formatear el equipo del gerente para descartar virus.',
      'Comprobar resolución DNS (dig/nslookup) y gateway por defecto.',
      'Cambiar el cable de red de todos los computadores al azar.',
    ],
    correct: 1,
    xp: 50,
  },
  {
    id: 'cp2',
    title: 'Administrador de Sistemas',
    role: 'Checkpoint 2',
    status: 'active',
    cert: 'Cisco CCNA (200-301)',
    progress: 42,
    mentorId: 'sofia',
    caseTitle: 'Caso Histórico: Caída BGP / DNS global (2021)',
    caseSummary:
      'Un cambio de configuración dejó inaccesibles los servidores autoritativos y rompió incluso las herramientas internas de acceso remoto.',
    question: '¿Qué lección arquitectónica evita quedarte fuera de tu propia infraestructura?',
    options: [
      'No hacer nunca cambios en producción.',
      'Tener acceso Out-of-Band (OOB) y backups offline fuera de la misma red.',
      'Guardar todas las contraseñas en un archivo de texto local.',
    ],
    correct: 1,
    xp: 75,
  },
  {
    id: 'cp3',
    title: 'SRE & Observabilidad',
    role: 'Checkpoint 3',
    status: 'locked',
    cert: 'LFCS / Prometheus & Grafana',
    progress: 15,
    mentorId: 'sofia',
    caseTitle: 'Caso Probable: Latencia fantasma a las 3 AM',
    caseSummary:
      'La CPU del servidor está al 20%, pero los usuarios reportan timeouts constantes en la API de pagos.',
    question: '¿Cuál es el cuello de botella más probable si la CPU está baja?',
    options: [
      'Falta de color en el dashboard de Grafana.',
      'Saturación de I/O de disco, pool de conexiones a DB o DNS lento.',
      'El navegador del usuario está en modo oscuro.',
    ],
    correct: 1,
    xp: 100,
  },
];

const DAILY_STIMULI = [
  {
    id: 's1',
    type: 'Active Recall',
    mentorId: 'sofia',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    prompt: 'Sin mirar documentación: ¿qué puerto usa HTTPS por defecto y cuál usa SSH?',
    hint: 'Uno cifra tráfico web; el otro abre tu terminal remota.',
    answer: 'HTTPS usa el puerto 443/TCP y SSH usa el puerto 22/TCP.',
    xp: 25,
  },
  {
    id: 's2',
    type: 'Troubleshooting',
    mentorId: 'tomas',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    prompt: 'Un contenedor Docker reinicia en bucle (CrashLoop) apenas arranca. ¿Qué comando ejecutas primero?',
    hint: 'Necesitas leer la última salida antes de que muera el proceso.',
    answer: 'docker logs --tail 100 <nombre_contenedor> (o journalctl si es systemd).',
    xp: 30,
  },
  {
    id: 's3',
    type: 'Método Feynman',
    mentorId: 'mateo',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    prompt: 'Explícale en una frase a alguien no técnico qué es un Reverse Proxy.',
    hint: 'Piensa en un recepcionista de hotel o edificio.',
    answer: 'Es un recepcionista que recibe todas las visitas en la puerta y las dirige al departamento correcto sin exponer las oficinas internas.',
    xp: 35,
  },
  {
    id: 's4',
    type: 'Boost de Idioma',
    mentorId: 'elena',
    badgeColor: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    prompt: 'En un post-mortem en inglés, ¿qué significa "Root Cause Analysis (RCA)"?',
    hint: 'Es el núcleo de por qué ocurrió un incidente.',
    answer: 'Análisis de Causa Raíz: identificar qué originó realmente la falla, no solo el síntoma visible.',
    xp: 25,
  },
];

const STORAGE_KEY = 'ricecup_mobile_v1';

export default function App() {
  const [saved, setSaved] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [onboarded, setOnboarded] = useState(saved?.onboarded ?? false);
  const [tab, setTab] = useState('route');
  const [xp, setXp] = useState(saved?.xp ?? 120);
  const [streak, setStreak] = useState(saved?.streak ?? 4);
  const [completedCases, setCompletedCases] = useState(saved?.completedCases ?? []);
  const [completedStimuli, setCompletedStimuli] = useState(saved?.completedStimuli ?? []);
  const [affinity, setAffinity] = useState(
    saved?.affinity ?? { sofia: 35, mateo: 25, elena: 20, tomas: 15 }
  );

  // Onboarding state
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedOpts, setSelectedOpts] = useState(saved?.selectedOpts ?? []);
  const [discardedOpts, setDiscardedOpts] = useState(saved?.discardedOpts ?? []);
  const [useAltPool, setUseAltPool] = useState({});
  const [customNote, setCustomNote] = useState('');
  const [customItems, setCustomItems] = useState([]);
  const [complements, setComplements] = useState(['english']);

  // UI modals / interaction
  const [activeCase, setActiveCase] = useState(null);
  const [caseAnswer, setCaseAnswer] = useState(null);
  const [stimulusIdx, setStimulusIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          onboarded,
          xp,
          streak,
          completedCases,
          completedStimuli,
          affinity,
          selectedOpts,
          discardedOpts,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [onboarded, xp, streak, completedCases, completedStimuli, affinity, selectedOpts, discardedOpts]);

  const gainXp = (amount, mentorId) => {
    setXp((prev) => prev + amount);
    if (mentorId) {
      setAffinity((prev) => ({
        ...prev,
        [mentorId]: Math.min(100, (prev[mentorId] ?? 10) + 8),
      }));
    }
  };

  const resetProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setOnboarded(false);
    setStepIdx(0);
    setSelectedOpts([]);
    setDiscardedOpts([]);
    setUseAltPool({});
    setCustomItems([]);
    setXp(0);
    setStreak(1);
    setCompletedCases([]);
    setCompletedStimuli([]);
  };

  const getMentor = (id) => MENTORS.find((m) => m.id === id) || MENTORS[0];

  // --- ONBOARDING VIEW ---
  if (!onboarded) {
    const step = ONBOARDING_STEPS[stepIdx];
    const pool = useAltPool[step.id] ? [...step.options, ...step.altPool] : step.options;
    const visibleOptions = pool.filter((o) => !discardedOpts.includes(o.id));
    const hiddenOptions = pool.filter((o) => discardedOpts.includes(o.id));

    const toggleSelect = (id) => {
      setSelectedOpts((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    };

    const discardOption = (id) => {
      setSelectedOpts((prev) => prev.filter((x) => x !== id));
      setDiscardedOpts((prev) => (prev.includes(id) ? prev : [...prev, id]));
    };

    const restoreOption = (id) => {
      setDiscardedOpts((prev) => prev.filter((x) => x !== id));
    };

    const addCustom = () => {
      if (!customNote.trim()) return;
      setCustomItems((prev) => [...prev, customNote.trim()]);
      setCustomNote('');
    };

    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-0 sm:p-4">
        <div className="w-full max-w-md min-h-screen sm:min-h-[760px] bg-zinc-950 sm:border sm:border-zinc-800 sm:rounded-[2.5rem] flex flex-col overflow-hidden shadow-2xl">
          {/* Top bar */}
          <div className="px-5 pt-6 pb-3 flex items-center justify-between border-b border-zinc-900">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-zinc-950 font-black text-sm">
                R
              </div>
              <span className="font-bold tracking-tight text-lg">RiceCup</span>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800">
              Calibración {stepIdx + 1}/{ONBOARDING_STEPS.length}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
            <div>
              <h1 className="text-xl font-bold leading-snug">{step.title}</h1>
              <p className="text-xs text-zinc-400 mt-1">{step.subtitle}</p>
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {visibleOptions.map((opt) => {
                const isSelected = selectedOpts.includes(opt.id);
                return (
                  <div
                    key={opt.id}
                    className={`flex items-center justify-between gap-2 p-3.5 rounded-2xl border transition ${
                      isSelected
                        ? 'bg-emerald-500/10 border-emerald-500/60'
                        : 'bg-zinc-900/70 border-zinc-800'
                    }`}
                  >
                    <button
                      onClick={() => toggleSelect(opt.id)}
                      className="flex-1 text-left"
                    >
                      <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
                        {opt.tag}
                      </span>
                      <div className="text-sm font-medium mt-0.5">{opt.label}</div>
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => toggleSelect(opt.id)}
                        className={`p-2 rounded-xl border ${
                          isSelected
                            ? 'bg-emerald-500 text-zinc-950 border-emerald-400'
                            : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                        }`}
                        title="Elegir"
                      >
                        <CheckCircle2 size={16} />
                      </button>
                      <button
                        onClick={() => discardOption(opt.id)}
                        className="p-2 rounded-xl bg-zinc-950 text-zinc-500 hover:text-rose-400 border border-zinc-800"
                        title="Descartar opción"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Actions: Fresh options & restore */}
            <div className="flex flex-wrap gap-2">
              {!useAltPool[step.id] && (
                <button
                  onClick={() => setUseAltPool((prev) => ({ ...prev, [step.id]: true }))}
                  className="text-xs px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-cyan-300 flex items-center gap-1.5"
                >
                  <RefreshCw size={13} />
                  Dame otras alternativas
                </button>
              )}
              {hiddenOptions.length > 0 && (
                <div className="w-full p-3 rounded-2xl bg-zinc-900/50 border border-zinc-800 space-y-2">
                  <div className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                    <RotateCcw size={12} /> Descartadas (toca para rescatar):
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {hiddenOptions.map((h) => (
                      <button
                        key={h.id}
                        onClick={() => restoreOption(h.id)}
                        className="text-xs px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-700 text-zinc-300 hover:border-emerald-500"
                      >
                        + {h.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Free input */}
            <div className="space-y-2 pt-2 border-t border-zinc-900">
              <label className="text-xs text-zinc-400 block">
                ¿Hay algo más que quieras añadir por tu cuenta?
              </label>
              <div className="flex gap-2">
                <input
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addCustom()}
                  placeholder="Ej. Automatización, Go, Linux..."
                  className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm outline-none focus:border-cyan-500"
                />
                <button
                  onClick={addCustom}
                  className="px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100"
                >
                  <Plus size={18} />
                </button>
              </div>
              {customItems.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {customItems.map((it, i) => (
                    <span
                      key={i}
                      className="text-xs px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Complementary AI suggestions */}
            {stepIdx === ONBOARDING_STEPS.length - 1 && (
              <div className="space-y-2 pt-2 border-t border-zinc-900">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                  <Sparkles size={14} /> Complementos sugeridos (boosters)
                </div>
                <div className="space-y-2">
                  {COMPLEMENT_SUGGESTIONS.map((c) => {
                    const active = complements.includes(c.id);
                    return (
                      <button
                        key={c.id}
                        onClick={() =>
                          setComplements((prev) =>
                            prev.includes(c.id)
                              ? prev.filter((x) => x !== c.id)
                              : [...prev, c.id]
                          )
                        }
                        className={`w-full text-left p-3 rounded-2xl border transition ${
                          active
                            ? 'bg-amber-500/10 border-amber-500/50'
                            : 'bg-zinc-900/60 border-zinc-800'
                        }`}
                      >
                        <div className="text-sm font-medium">{c.label}</div>
                        <div className="text-[11px] text-zinc-400 mt-0.5">{c.why}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Footer CTA */}
          <div className="p-4 border-t border-zinc-900 bg-zinc-950/95">
            {stepIdx < ONBOARDING_STEPS.length - 1 ? (
              <button
                onClick={() => setStepIdx((s) => s + 1)}
                className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2"
              >
                Siguiente paso <ChevronRight size={18} />
              </button>
            ) : (
              <button
                onClick={() => setOnboarded(true)}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2"
              >
                Construir mi ruta RiceCup <Zap size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- MAIN MOBILE APP ---
  const currentStimulus = DAILY_STIMULI[stimulusIdx];
  const stimulusMentor = getMentor(currentStimulus.mentorId);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-md min-h-screen sm:h-[780px] bg-zinc-950 sm:border sm:border-zinc-800 sm:rounded-[2.5rem] flex flex-col overflow-hidden shadow-2xl relative">
        {/* Header */}
        <header className="px-5 pt-5 pb-3 flex items-center justify-between border-b border-zinc-900 bg-zinc-950/90 backdrop-blur">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-zinc-950 font-black text-sm">
              R
            </div>
            <div>
              <div className="font-bold text-sm leading-none">RiceCup</div>
              <div className="text-[10px] text-zinc-500 mt-0.5">Ruta Adaptativa</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
              <Flame size={13} /> {streak}
            </div>
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
              <Zap size={13} /> {xp} XP
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto px-4 py-4 pb-24 space-y-4">
          {/* TAB: RUTA */}
          {tab === 'route' && (
            <>
              <div className="p-4 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
                    Tu Ruta Activa
                  </span>
                  <button
                    onClick={resetProgress}
                    className="text-[11px] text-zinc-500 hover:text-zinc-300"
                  >
                    Recalibrar
                  </button>
                </div>
                <h2 className="text-lg font-bold mt-1">
                  Soporte TI → SysAdmin → SRE
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Cada checkpoint desbloquea casos reales/históricos y mide tu preparación para certificaciones.
                </p>
              </div>

              <div className="space-y-3 relative">
                {CHECKPOINTS.map((cp, idx) => {
                  const m = getMentor(cp.mentorId);
                  const isDone = completedCases.includes(cp.id);
                  return (
                    <div
                      key={cp.id}
                      className={`p-4 rounded-2xl border transition ${
                        cp.status === 'locked'
                          ? 'bg-zinc-900/40 border-zinc-800/80 opacity-80'
                          : 'bg-zinc-900/80 border-zinc-800'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300">
                              {cp.role}
                            </span>
                            {isDone && (
                              <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5">
                                <CheckCircle2 size={11} /> Caso superado
                              </span>
                            )}
                          </div>
                          <h3 className="font-bold text-base mt-1.5">{cp.title}</h3>
                        </div>
                        <div
                          className={`w-9 h-9 rounded-full bg-gradient-to-br ${m.avatarBg} flex items-center justify-center text-xs font-bold shrink-0`}
                        >
                          {m.emoji}
                        </div>
                      </div>

                      {/* Cert readiness */}
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="text-zinc-400 flex items-center gap-1">
                            <Award size={12} className="text-amber-400" /> {cp.cert}
                          </span>
                          <span className="font-bold text-zinc-200">{cp.progress}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-zinc-950 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                            style={{ width: `${cp.progress}%` }}
                          />
                        </div>
                      </div>

                      {/* Real case trigger */}
                      <button
                        onClick={() => {
                          setActiveCase(cp);
                          setCaseAnswer(null);
                        }}
                        className="mt-3.5 w-full py-2.5 px-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold flex items-center justify-between"
                      >
                        <span className="flex items-center gap-2 text-amber-300">
                          <ShieldAlert size={14} /> {cp.caseTitle}
                        </span>
                        <span className="text-zinc-400">+{cp.xp} XP</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* TAB: SESIÓN DIARIA */}
          {tab === 'practice' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${currentStimulus.badgeColor}`}>
                  {currentStimulus.type}
                </span>
                <span className="text-xs text-zinc-400">
                  {stimulusIdx + 1} / {DAILY_STIMULI.length}
                </span>
              </div>

              <div className="p-5 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${stimulusMentor.avatarBg} flex items-center justify-center text-lg`}
                  >
                    {stimulusMentor.emoji}
                  </div>
                  <div>
                    <div className="text-xs font-bold">{stimulusMentor.name}</div>
                    <div className="text-[11px] text-zinc-400">{stimulusMentor.role}</div>
                  </div>
                </div>

                <p className="text-base font-semibold leading-relaxed">
                  {currentStimulus.prompt}
                </p>

                <div className="p-3 rounded-2xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-400">
                  <span className="text-cyan-400 font-semibold">Pista:</span> {currentStimulus.hint}
                </div>

                {showAnswer ? (
                  <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-emerald-100 leading-relaxed">
                    {currentStimulus.answer}
                  </div>
                ) : (
                  <button
                    onClick={() => setShowAnswer(true)}
                    className="w-full py-3 rounded-2xl bg-zinc-800 hover:bg-zinc-700 font-semibold text-sm"
                  >
                    Mostrar respuesta
                  </button>
                )}

                {showAnswer && (
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => {
                        setShowAnswer(false);
                        setStimulusIdx((i) => (i + 1) % DAILY_STIMULI.length);
                      }}
                      className="py-3 rounded-2xl bg-zinc-950 border border-zinc-700 text-zinc-300 text-xs font-bold"
                    >
                      Repasar luego
                    </button>
                    <button
                      onClick={() => {
                        if (!completedStimuli.includes(currentStimulus.id)) {
                          setCompletedStimuli((p) => [...p, currentStimulus.id]);
                          gainXp(currentStimulus.xp, currentStimulus.mentorId);
                        }
                        setShowAnswer(false);
                        setStimulusIdx((i) => (i + 1) % DAILY_STIMULI.length);
                      }}
                      className="py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-bold"
                    >
                      Lo dominé (+{currentStimulus.xp} XP)
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: MENTORES */}
          {tab === 'mentors' && (
            <div className="space-y-3">
              <div className="px-1">
                <h2 className="font-bold text-lg">Tu Equipo Mentor</h2>
                <p className="text-xs text-zinc-400">
                  Personajes humanos que te evalúan desde distintos ángulos técnicos y laborales.
                </p>
              </div>
              {MENTORS.map((m) => (
                <div
                  key={m.id}
                  className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${m.avatarBg} flex items-center justify-center text-2xl shrink-0`}
                    >
                      {m.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-sm truncate">{m.name}</h3>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 shrink-0">
                          {m.badge}
                        </span>
                      </div>
                      <div className="text-xs text-zinc-400">{m.role}</div>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">{m.bio}</p>
                  <div className="text-[11px] italic text-zinc-400 bg-zinc-950 p-2.5 rounded-xl border border-zinc-800/80">
                    “{m.quote}”
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-zinc-400">Afinidad</span>
                      <span className="font-bold text-emerald-400">{affinity[m.id] ?? 10}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-zinc-950 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{ width: `${affinity[m.id] ?? 10}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: CO-PILOTO IA */}
          {tab === 'ai' && (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
                  <Brain size={16} /> Prompts Socráticos
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Usa la IA para que te haga pensar y te audite, no para que te regale la respuesta.
                </p>
              </div>
              {[
                {
                  title: 'Simulador de incidente real',
                  text: 'Actúa como un SRE senior. Plantea un incidente en un servidor Linux con red intermitente y solo dame pistas según los comandos que yo te pida ejecutar.',
                },
                {
                  title: 'Auditor de método Feynman',
                  text: 'Voy a explicarte qué es DNS en 3 líneas. Dime qué parte es imprecisa, qué analogía falla y hazme una pregunta difícil para validar que lo entendí.',
                },
                {
                  title: 'Entrevista en inglés técnico',
                  text: 'Entrevístame en inglés para un puesto Junior SysAdmin. Una pregunta a la vez. Corrige mi gramática técnica solo después de evaluar mi respuesta.',
                },
              ].map((p, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-2.5"
                >
                  <div className="text-sm font-bold flex items-center gap-2">
                    <Terminal size={14} className="text-emerald-400" /> {p.title}
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                    {p.text}
                  </p>
                  <button
                    onClick={() => navigator.clipboard?.writeText(p.text)}
                    className="w-full py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold"
                  >
                    Copiar prompt
                  </button>
                </div>
              ))}
            </div>
          )}
        </main>

        {/* Active Case Modal */}
        {activeCase && (
          <div className="absolute inset-0 bg-zinc-950/95 backdrop-blur-sm z-30 flex flex-col p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <ShieldAlert size={15} /> Desafío Real
              </span>
              <button
                onClick={() => setActiveCase(null)}
                className="p-1.5 rounded-xl bg-zinc-900 text-zinc-400"
              >
                <XCircle size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4">
              <h2 className="text-xl font-bold">{activeCase.caseTitle}</h2>
              <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-900 p-4 rounded-2xl border border-zinc-800">
                {activeCase.caseSummary}
              </p>
              <p className="text-sm font-semibold">{activeCase.question}</p>
              <div className="space-y-2.5">
                {activeCase.options.map((opt, idx) => {
                  const isPicked = caseAnswer === idx;
                  const isRight = idx === activeCase.correct;
                  let style = 'bg-zinc-900 border-zinc-800 text-zinc-200';
                  if (caseAnswer !== null) {
                    if (isRight) style = 'bg-emerald-500/20 border-emerald-500 text-emerald-200';
                    else if (isPicked) style = 'bg-rose-500/20 border-rose-500 text-rose-200';
                  }
                  return (
                    <button
                      key={idx}
                      disabled={caseAnswer !== null}
                      onClick={() => {
                        setCaseAnswer(idx);
                        if (idx === activeCase.correct && !completedCases.includes(activeCase.id)) {
                          setCompletedCases((p) => [...p, activeCase.id]);
                          gainXp(activeCase.xp, activeCase.mentorId);
                        }
                      }}
                      className={`w-full text-left p-3.5 rounded-2xl border text-sm transition ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {caseAnswer !== null && (
                <button
                  onClick={() => setActiveCase(null)}
                  className="w-full py-3.5 rounded-2xl bg-emerald-500 text-zinc-950 font-bold text-sm"
                >
                  {caseAnswer === activeCase.correct
                    ? `¡Excelente! +${activeCase.xp} XP`
                    : 'Entendido, volver a la ruta'}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Bottom Navigation Bar */}
        <nav className="absolute bottom-0 inset-x-0 bg-zinc-950/95 backdrop-blur border-t border-zinc-900 px-3 py-2 grid grid-cols-4 gap-1 z-20">
          {[
            { id: 'route', label: 'Ruta', icon: MapIcon },
            { id: 'practice', label: 'Sesión', icon: Play },
            { id: 'mentors', label: 'Mentores', icon: Users },
            { id: 'ai', label: 'IA', icon: MessageSquare },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex flex-col items-center gap-1 py-1.5 rounded-xl transition ${
                  active ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Icon size={18} />
                <span className="text-[10px] font-semibold">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
