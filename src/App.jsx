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
  Plus,
  Trash2,
  MessageSquare,
  Brain,
  Terminal,
  Lock,
  Star,
  Gift,
  Lightbulb,
} from 'lucide-react';

import { MENTORS } from './data/mentors';
import { ONBOARDING_STEPS, COMPLEMENT_SUGGESTIONS } from './data/onboarding';
import { DAILY_STIMULI } from './data/dailyStimuli';
import { UNITS } from './data/curriculum';

const STORAGE_KEY = 'ricecup_mobile_v3';

export default function App() {
  const [saved] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [onboarded, setOnboarded] = useState(saved?.onboarded ?? false);
  const [tab, setTab] = useState('route');
  const [xp, setXp] = useState(saved?.xp ?? 50);
  const [streak, setStreak] = useState(saved?.streak ?? 3);
  const [completedLessons, setCompletedLessons] = useState(saved?.completedLessons ?? []);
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

  // Active Lesson Runner (2 phases: 'learn' -> 'quiz')
  const [activeLesson, setActiveLesson] = useState(null);
  const [lessonPhase, setLessonPhase] = useState('learn');
  const [pickedAnswer, setPickedAnswer] = useState(null);

  // Daily stimulus state
  const [stimulusIdx, setStimulusIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const allLessonIds = UNITS.flatMap((u) => u.lessons.map((l) => l.id));
  const totalLessons = allLessonIds.length;
  const overallProgress = totalLessons
    ? Math.round((completedLessons.length / totalLessons) * 100)
    : 0;

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          onboarded,
          xp,
          streak,
          completedLessons,
          completedStimuli,
          affinity,
          selectedOpts,
          discardedOpts,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [onboarded, xp, streak, completedLessons, completedStimuli, affinity, selectedOpts, discardedOpts]);

  const gainXp = (amount, mentorId) => {
    setXp((prev) => prev + amount);
    if (mentorId) {
      setAffinity((prev) => ({
        ...prev,
        [mentorId]: Math.min(100, (prev[mentorId] ?? 10) + 10),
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
    setCompletedLessons([]);
    setCompletedStimuli([]);
  };

  const getMentor = (id) => MENTORS.find((m) => m.id === id) || MENTORS[0];

  const isLessonUnlocked = (lessonId) => {
    const idx = allLessonIds.indexOf(lessonId);
    if (idx <= 0) return true;
    return completedLessons.includes(allLessonIds[idx - 1]);
  };

  // --- ONBOARDING ---
  if (!onboarded) {
    const step = ONBOARDING_STEPS[stepIdx];
    const pool = useAltPool[step.id] ? [...step.options, ...step.altPool] : step.options;
    const visibleOptions = pool.filter((o) => !discardedOpts.includes(o.id));
    const hiddenOptions = pool.filter((o) => discardedOpts.includes(o.id));

    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-0 sm:p-4">
        <div className="w-full max-w-md min-h-screen sm:min-h-[760px] bg-zinc-950 sm:border sm:border-zinc-800 sm:rounded-[2.5rem] flex flex-col overflow-hidden shadow-2xl">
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
                      onClick={() =>
                        setSelectedOpts((p) =>
                          p.includes(opt.id) ? p.filter((x) => x !== opt.id) : [...p, opt.id]
                        )
                      }
                      className="flex-1 text-left"
                    >
                      <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
                        {opt.tag}
                      </span>
                      <div className="text-sm font-medium mt-0.5">{opt.label}</div>
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() =>
                          setSelectedOpts((p) =>
                            p.includes(opt.id) ? p.filter((x) => x !== opt.id) : [...p, opt.id]
                          )
                        }
                        className={`p-2 rounded-xl border ${
                          isSelected
                            ? 'bg-emerald-500 text-zinc-950 border-emerald-400'
                            : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                        }`}
                      >
                        <CheckCircle2 size={16} />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedOpts((p) => p.filter((x) => x !== opt.id));
                          setDiscardedOpts((p) => (p.includes(opt.id) ? p : [...p, opt.id]));
                        }}
                        className="p-2 rounded-xl bg-zinc-950 text-zinc-500 hover:text-rose-400 border border-zinc-800"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2">
              {!useAltPool[step.id] && (
                <button
                  onClick={() => setUseAltPool((prev) => ({ ...prev, [step.id]: true }))}
                  className="text-xs px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-cyan-300 flex items-center gap-1.5"
                >
                  <RefreshCw size={13} /> Dame otras alternativas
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
                        onClick={() => setDiscardedOpts((p) => p.filter((x) => x !== h.id))}
                        className="text-xs px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-700 text-zinc-300"
                      >
                        + {h.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-900">
              <label className="text-xs text-zinc-400 block">
                ¿Hay algo más que quieras añadir por tu cuenta?
              </label>
              <div className="flex gap-2">
                <input
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && customNote.trim()) {
                      setCustomItems((p) => [...p, customNote.trim()]);
                      setCustomNote('');
                    }
                  }}
                  placeholder="Ej. Automatización, Go, Linux..."
                  className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm outline-none focus:border-cyan-500"
                />
                <button
                  onClick={() => {
                    if (!customNote.trim()) return;
                    setCustomItems((p) => [...p, customNote.trim()]);
                    setCustomNote('');
                  }}
                  className="px-3 rounded-xl bg-zinc-800 text-zinc-100"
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
                          setComplements((p) =>
                            p.includes(c.id) ? p.filter((x) => x !== c.id) : [...p, c.id]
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

          <div className="p-4 border-t border-zinc-900 bg-zinc-950/95">
            {stepIdx < ONBOARDING_STEPS.length - 1 ? (
              <button
                onClick={() => setStepIdx((s) => s + 1)}
                className="w-full py-3.5 rounded-2xl bg-emerald-500 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2"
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

  // --- MAIN APP ---
  const currentStimulus = DAILY_STIMULI[stimulusIdx];
  const stimulusMentor = getMentor(currentStimulus.mentorId);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-md min-h-screen sm:h-[780px] bg-zinc-950 sm:border sm:border-zinc-800 sm:rounded-[2.5rem] flex flex-col overflow-hidden shadow-2xl relative">
        <header className="px-5 pt-5 pb-3 flex items-center justify-between border-b border-zinc-900 bg-zinc-950/90 backdrop-blur">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-zinc-950 font-black text-sm">
              R
            </div>
            <div>
              <div className="font-bold text-sm leading-none">RiceCup</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">
                Avance global: {overallProgress}%
              </div>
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

        <main className="flex-1 overflow-y-auto px-4 py-4 pb-24 space-y-6">
          {tab === 'route' && (
            <>
              <div className="flex items-center justify-between px-1">
                <span className="text-xs text-zinc-400">
                  {completedLessons.length} de {totalLessons} lecciones completadas
                </span>
                <button
                  onClick={resetProgress}
                  className="text-[11px] text-zinc-500 hover:text-zinc-300"
                >
                  Recalibrar
                </button>
              </div>

              {UNITS.map((unit) => {
                const unitDoneCount = unit.lessons.filter((l) =>
                  completedLessons.includes(l.id)
                ).length;
                const unitPercent = Math.round((unitDoneCount / unit.lessons.length) * 100);
                const mentor = getMentor(unit.mentorId);

                return (
                  <section key={unit.id} className="space-y-5">
                    <div
                      className={`p-4 rounded-2xl bg-gradient-to-r ${unit.color} shadow-lg flex items-center justify-between gap-3`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-black tracking-widest uppercase text-white/80">
                          {unit.number} · {unitPercent}%
                        </div>
                        <h2 className="text-lg font-extrabold text-white leading-tight mt-0.5">
                          {unit.title}
                        </h2>
                        <div className="text-[11px] text-white/80 mt-0.5 truncate">
                          {unit.subtitle}
                        </div>
                      </div>
                      <div className="w-11 h-11 rounded-2xl bg-black/20 flex items-center justify-center text-2xl shrink-0">
                        {mentor.emoji}
                      </div>
                    </div>

                    <div className="flex flex-col items-center space-y-6 py-2">
                      {unit.lessons.map((lesson) => {
                        const isDone = completedLessons.includes(lesson.id);
                        const unlocked = isLessonUnlocked(lesson.id);
                        const isActive = unlocked && !isDone;
                        const isChest = lesson.type === 'chest';

                        const offsetClass =
                          lesson.offset === 'left'
                            ? '-translate-x-12'
                            : lesson.offset === 'right'
                            ? 'translate-x-12'
                            : 'translate-x-0';

                        return (
                          <div
                            key={lesson.id}
                            className={`flex flex-col items-center transition ${offsetClass}`}
                          >
                            <button
                              disabled={!unlocked}
                              onClick={() => {
                                setActiveLesson({ ...lesson, mentorId: unit.mentorId });
                                setLessonPhase('learn');
                                setPickedAnswer(null);
                              }}
                              className={`relative w-16 h-16 rounded-full flex items-center justify-center border-b-4 transition active:translate-y-1 ${
                                isDone
                                  ? 'bg-emerald-500 border-emerald-700 text-zinc-950'
                                  : isActive
                                  ? isChest
                                    ? 'bg-amber-400 border-amber-600 text-zinc-950 ring-4 ring-amber-400/30'
                                    : 'bg-cyan-400 border-cyan-600 text-zinc-950 ring-4 ring-cyan-400/30'
                                  : 'bg-zinc-800 border-zinc-900 text-zinc-500 cursor-not-allowed'
                              }`}
                            >
                              {isChest ? (
                                <Gift size={26} />
                              ) : isDone ? (
                                <Star size={26} fill="currentColor" />
                              ) : unlocked ? (
                                <BookOpen size={24} />
                              ) : (
                                <Lock size={22} />
                              )}
                            </button>
                            <span
                              className={`mt-2 text-[11px] font-semibold text-center max-w-[140px] leading-tight ${
                                unlocked ? 'text-zinc-200' : 'text-zinc-500'
                              }`}
                            >
                              {lesson.title}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </>
          )}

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
                    className="w-full py-3 rounded-2xl bg-zinc-800 font-semibold text-sm"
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
                      className="py-3 rounded-2xl bg-emerald-500 text-zinc-950 text-xs font-bold"
                    >
                      Lo dominé (+{currentStimulus.xp} XP)
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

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
                    className="w-full py-2 rounded-xl bg-zinc-800 text-xs font-semibold"
                  >
                    Copiar prompt
                  </button>
                </div>
              ))}
            </div>
          )}
        </main>

        {/* MODAL DE LECCIÓN: APRENDE -> PRACTICA */}
        {activeLesson && (
          <div className="absolute inset-0 bg-zinc-950 z-30 flex flex-col p-5">
            <div className="flex items-center gap-3 mb-5">
              <button
                onClick={() => setActiveLesson(null)}
                className="p-1.5 rounded-xl bg-zinc-900 text-zinc-400"
              >
                <XCircle size={20} />
              </button>
              <div className="flex-1 h-2.5 rounded-full bg-zinc-900 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                  style={{ width: lessonPhase === 'learn' ? '50%' : '100%' }}
                />
              </div>
              <span className="text-xs font-bold text-cyan-300">+{activeLesson.xp} XP</span>
            </div>

            {lessonPhase === 'learn' ? (
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                    <Lightbulb size={13} /> Concepto Clave
                  </div>
                  <h2 className="text-2xl font-extrabold leading-tight">
                    {activeLesson.learn.heading}
                  </h2>
                  <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-900/80 p-4 rounded-2xl border border-zinc-800">
                    {activeLesson.learn.body}
                  </p>
                  <div className="p-3.5 rounded-2xl bg-zinc-900 border border-emerald-500/30 font-mono text-xs text-emerald-300">
                    {activeLesson.learn.example}
                  </div>
                </div>

                <button
                  onClick={() => setLessonPhase('quiz')}
                  className="w-full py-3.5 rounded-2xl bg-emerald-500 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2"
                >
                  Entendido, probar mi conocimiento <ChevronRight size={18} />
                </button>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    <ShieldAlert size={13} /> Comprueba lo aprendido
                  </div>
                  <h2 className="text-lg font-bold leading-snug">
                    {activeLesson.quiz.question}
                  </h2>
                  <div className="space-y-2.5">
                    {activeLesson.quiz.options.map((opt, idx) => {
                      const isPicked = pickedAnswer === idx;
                      const isRight = idx === activeLesson.quiz.correct;
                      let style = 'bg-zinc-900 border-zinc-800 text-zinc-200';
                      if (pickedAnswer !== null) {
                        if (isRight) style = 'bg-emerald-500/20 border-emerald-500 text-emerald-200';
                        else if (isPicked) style = 'bg-rose-500/20 border-rose-500 text-rose-200';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={pickedAnswer !== null}
                          onClick={() => {
                            setPickedAnswer(idx);
                            if (
                              idx === activeLesson.quiz.correct &&
                              !completedLessons.includes(activeLesson.id)
                            ) {
                              setCompletedLessons((p) => [...p, activeLesson.id]);
                              gainXp(activeLesson.xp, activeLesson.mentorId);
                            }
                          }}
                          className={`w-full text-left p-3.5 rounded-2xl border text-sm transition ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {pickedAnswer !== null && (
                  <button
                    onClick={() => setActiveLesson(null)}
                    className={`w-full py-3.5 rounded-2xl font-bold text-sm ${
                      pickedAnswer === activeLesson.quiz.correct
                        ? 'bg-emerald-500 text-zinc-950'
                        : 'bg-zinc-800 text-zinc-100'
                    }`}
                  >
                    {pickedAnswer === activeLesson.quiz.correct
                      ? `¡Excelente! Siguiente nodo desbloqueado (+${activeLesson.xp} XP)`
                      : 'Volver al mapa para repasar'}
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        <nav className="absolute bottom-0 inset-x-0 bg-zinc-950/95 backdrop-blur border-t border-zinc-900 px-3 py-2 grid grid-cols-4 gap-1 z-20">
          {[
            { id: 'route', label: 'Ruta', icon: MapIcon },
            { id: 'practice', label: 'Repaso', icon: Play },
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
