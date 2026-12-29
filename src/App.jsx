import React, { useState, useEffect, useRef } from 'react';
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
  ChevronLeft,
  Plus,
  Trash2,
  MessageSquare,
  Brain,
  Terminal,
  Lock,
  Star,
  Gift,
  Lightbulb,
  Target,
  AlertTriangle,
  Home,
  Heart,
  Shield,
  Utensils,
  Activity,
  Download,
  Upload,
  Wallet,
} from 'lucide-react';

import { MENTORS } from './data/mentors';
import { ONBOARDING_STEPS, COMPLEMENT_SUGGESTIONS } from './data/onboarding';
import { DAILY_STIMULI } from './data/dailyStimuli';
import { UNITS } from './data/curriculum';
import { HOME_ITEMS, getWifeMood, applyDailyDecay } from './data/companion';

const STORAGE_KEY = 'ricecup_home_v6';

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function createInitialState() {
  return {
    onboarded: false,
    userName: '',
    wifeName: '',
    xp: 0,
    streak: 1,
    completedLessons: [],
    completedStimuli: [],
    affinity: { sofia: 30, mateo: 25, elena: 20, tomas: 20 },
    calibration: {
      selectedOpts: [],
      discardedOpts: [],
      customItems: [],
      complements: ['english'],
    },
    home: {
      funds: 30,
      lastDecayDate: getTodayStr(),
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
    },
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...parsed,
        home: applyDailyDecay(parsed.home, getTodayStr()),
      };
    }
  } catch {
    // ignore storage errors
  }
  return createInitialState();
}

function normalizeSlides(lesson) {
  if (Array.isArray(lesson.learnSlides) && lesson.learnSlides.length > 0) {
    return lesson.learnSlides;
  }
  if (lesson.learn) return [lesson.learn];
  return [];
}

function normalizeExercises(lesson) {
  if (Array.isArray(lesson.exercises) && lesson.exercises.length > 0) {
    return lesson.exercises.map((ex, i) => ({
      id: ex.id || `${lesson.id}-ex-${i}`,
      kind: ex.kind || 'single',
      question: ex.question,
      options: ex.options,
      correct: ex.correct,
      explanation: ex.explanation || 'Revisa los fundamentos de la tarjeta teórica para asegurar el concepto.',
    }));
  }
  if (lesson.quiz) {
    return [
      {
        id: `${lesson.id}-ex-0`,
        kind: 'single',
        question: lesson.quiz.question,
        options: lesson.quiz.options,
        correct: lesson.quiz.correct,
        explanation: lesson.quiz.explanation || 'Concepto clave de la lección actual.',
      },
    ];
  }
  return [];
}

function isMultiCorrect(pickedArray, correctArray) {
  if (!Array.isArray(pickedArray) || !Array.isArray(correctArray)) return false;
  if (pickedArray.length !== correctArray.length) return false;
  const a = [...pickedArray].sort((x, y) => x - y);
  const b = [...correctArray].sort((x, y) => x - y);
  return a.every((val, idx) => val === b[idx]);
}

function clamp(v) {
  return Math.max(0, Math.min(100, Math.round(v)));
}

export default function App() {
  const [data, setData] = useState(loadState);
  const [tab, setTab] = useState('route');
  const [stepIdx, setStepIdx] = useState(0);
  const [useAltPool, setUseAltPool] = useState({});
  const [customNote, setCustomNote] = useState('');
  const [importMsg, setImportMsg] = useState('');
  const [imgError, setImgError] = useState(false);
  const fileInputRef = useRef(null);

  // Motor de Lección
  const [activeLesson, setActiveLesson] = useState(null);
  const [lessonPhase, setLessonPhase] = useState('learn');
  const [slideIdx, setSlideIdx] = useState(0);
  const [queue, setQueue] = useState([]);
  const [totalInitialExercises, setTotalInitialExercises] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [pickedSingle, setPickedSingle] = useState(null);
  const [pickedMulti, setPickedMulti] = useState([]);
  const [checked, setChecked] = useState(false);
  const [lastWasCorrect, setLastWasCorrect] = useState(false);
  const [lastLoot, setLastLoot] = useState(null);

  // Daily stimulus
  const [stimulusIdx, setStimulusIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }, [data]);

  const wifeMood = getWifeMood(data.home, data.userName || 'amor');

  useEffect(() => {
    setImgError(false);
  }, [wifeMood.key]);

  const getMentor = (id) => MENTORS.find((m) => m.id === id) || MENTORS[0];

  const allLessonIds = UNITS.flatMap((u) => u.lessons.map((l) => l.id));
  const totalLessons = allLessonIds.length;
  const completedLessons = data.completedLessons || [];
  const overallProgress = totalLessons
    ? Math.round((completedLessons.length / totalLessons) * 100)
    : 0;

  const isLessonUnlocked = (lessonId) => {
    const idx = allLessonIds.indexOf(lessonId);
    if (idx <= 0) return true;
    return completedLessons.includes(allLessonIds[idx - 1]);
  };

  const applyItemEffect = (item, usedFromInventory = false) => {
    setData((prev) => {
      const s = prev.home.stats;
      const nextStats = {
        security: clamp(s.security + (item.effect.security || 0)),
        affection: clamp(s.affection + (item.effect.affection || 0)),
        hunger: clamp(s.hunger + (item.effect.hunger || 0)),
        health: clamp(s.health + (item.effect.health || 0)),
      };
      const nextFunds = usedFromInventory ? prev.home.funds : Math.max(0, prev.home.funds - item.cost);
      const nextInv = { ...prev.home.inventory };
      if (usedFromInventory) {
        nextInv[item.id] = Math.max(0, (nextInv[item.id] || 0) - 1);
      }

      const name = prev.wifeName || 'Ella';
      const eventMsg =
        item.id === 'alquiler'
          ? `Pagaste ${item.name}. ${name} respiró aliviada al ver las cuentas al día.`
          : item.id === 'medicina'
          ? `Le diste ${item.name}. ${name} se siente un poco mejor y te tomó la mano.`
          : `Usaste ${item.name}. ${name} te agradeció en silencio con una sonrisa sincera.`;

      return {
        ...prev,
        home: {
          ...prev.home,
          funds: nextFunds,
          stats: nextStats,
          inventory: nextInv,
          lastEvent: eventMsg,
        },
      };
    });
  };

  const startLesson = (lesson, mentorId) => {
    const slides = normalizeSlides(lesson);
    const exs = normalizeExercises(lesson);
    setActiveLesson({ ...lesson, mentorId, _slides: slides });
    setSlideIdx(0);
    setQueue(exs);
    setTotalInitialExercises(exs.length);
    setAnsweredCount(0);
    setMistakes(0);
    setPickedSingle(null);
    setPickedMulti([]);
    setChecked(false);
    setLastWasCorrect(false);
    setLastLoot(null);
    setLessonPhase(slides.length > 0 ? 'learn' : 'quiz');
  };

  const currentExercise = queue[0] || null;

  const handleCheckAnswer = () => {
    if (!currentExercise) return;
    const right =
      currentExercise.kind === 'multi'
        ? isMultiCorrect(pickedMulti, currentExercise.correct)
        : pickedSingle === currentExercise.correct;
    setChecked(true);
    setLastWasCorrect(right);
    if (!right) setMistakes((m) => m + 1);
  };

  const handleNextExercise = () => {
    if (!currentExercise) return;
    const [, ...rest] = queue;

    if (lastWasCorrect) {
      const nextCount = answeredCount + 1;
      setAnsweredCount(nextCount);
      if (rest.length === 0) {
        const cashEarned = activeLesson.type === 'chest' ? 40 : 25;
        const dropPool = ['comida', 'comida', 'regalo', 'medicina'];
        const droppedId = dropPool[Math.floor(Math.random() * dropPool.length)];
        const droppedItem = HOME_ITEMS.find((it) => it.id === droppedId);

        setLastLoot({ cash: cashEarned, item: droppedItem });

        if (!completedLessons.includes(activeLesson.id)) {
          setData((prev) => ({
            ...prev,
            xp: prev.xp + activeLesson.xp,
            completedLessons: [...prev.completedLessons, activeLesson.id],
            affinity: {
              ...prev.affinity,
              [activeLesson.mentorId]: Math.min(100, (prev.affinity[activeLesson.mentorId] ?? 10) + 10),
            },
            home: {
              ...prev.home,
              funds: prev.home.funds + cashEarned,
              inventory: {
                ...prev.home.inventory,
                [droppedId]: (prev.home.inventory[droppedId] || 0) + 1,
              },
              lastEvent: `Ganaste $${cashEarned} y conseguiste "${droppedItem.name}" para la casa.`,
            },
          }));
        }
        setLessonPhase('summary');
      } else {
        setQueue(rest);
      }
    } else {
      setQueue([...rest, { ...currentExercise, isRetry: true }]);
    }

    setPickedSingle(null);
    setPickedMulti([]);
    setChecked(false);
    setLastWasCorrect(false);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ricecup_hogar_${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed?.home && parsed?.calibration) {
          setData(parsed);
          setImportMsg('Respaldo cargado.');
        } else {
          setImportMsg('Archivo no válido.');
        }
      } catch {
        setImportMsg('Error al leer JSON.');
      }
      setTimeout(() => setImportMsg(''), 3000);
    };
    reader.readAsText(file);
  };

  // --- ONBOARDING (ELLA TE PREGUNTA TU NOMBRE Y EL SUYO) ---
  if (!data.onboarded) {
    const cal = data.calibration;
    const totalSteps = ONBOARDING_STEPS.length + 1;
    const isLoreStep = stepIdx === ONBOARDING_STEPS.length;
    const step = !isLoreStep ? ONBOARDING_STEPS[stepIdx] : null;
    const pool = step
      ? useAltPool[step.id]
        ? [...step.options, ...step.altPool]
        : step.options
      : [];
    const visibleOptions = pool.filter((o) => !cal.discardedOpts.includes(o.id));
    const hiddenOptions = pool.filter((o) => cal.discardedOpts.includes(o.id));

    return (
      <div className="h-dvh overflow-hidden bg-zinc-950 text-zinc-100 flex items-center justify-center p-0 sm:p-4">
        <div className="w-full max-w-md h-full sm:h-[740px] bg-zinc-950 sm:border sm:border-zinc-800 sm:rounded-[2.5rem] flex flex-col overflow-hidden shadow-2xl">
          <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between border-b border-zinc-900 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-zinc-950 font-black text-xs">
                R
              </div>
              <span className="font-bold tracking-tight text-base">RiceCup</span>
            </div>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800">
              {stepIdx + 1}/{totalSteps}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-4">
            {!isLoreStep ? (
              <>
                <div>
                  <h1 className="text-lg font-bold leading-snug">{step.title}</h1>
                  <p className="text-xs text-zinc-400 mt-1">{step.subtitle}</p>
                </div>

                <div className="space-y-2">
                  {visibleOptions.map((opt) => {
                    const isSelected = cal.selectedOpts.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        className={`flex items-center justify-between gap-2 p-3 rounded-2xl border transition ${
                          isSelected
                            ? 'bg-emerald-500/10 border-emerald-500/60'
                            : 'bg-zinc-900/70 border-zinc-800'
                        }`}
                      >
                        <button
                          onClick={() =>
                            setData((p) => ({
                              ...p,
                              calibration: {
                                ...p.calibration,
                                selectedOpts: p.calibration.selectedOpts.includes(opt.id)
                                  ? p.calibration.selectedOpts.filter((x) => x !== opt.id)
                                  : [...p.calibration.selectedOpts, opt.id],
                              },
                            }))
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
                              setData((p) => ({
                                ...p,
                                calibration: {
                                  ...p.calibration,
                                  selectedOpts: p.calibration.selectedOpts.includes(opt.id)
                                    ? p.calibration.selectedOpts.filter((x) => x !== opt.id)
                                    : [...p.calibration.selectedOpts, opt.id],
                                },
                              }))
                            }
                            className={`p-1.5 rounded-xl border ${
                              isSelected
                                ? 'bg-emerald-500 text-zinc-950 border-emerald-400'
                                : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                            }`}
                          >
                            <CheckCircle2 size={15} />
                          </button>
                          <button
                            onClick={() =>
                              setData((p) => ({
                                ...p,
                                calibration: {
                                  ...p.calibration,
                                  selectedOpts: p.calibration.selectedOpts.filter((x) => x !== opt.id),
                                  discardedOpts: p.calibration.discardedOpts.includes(opt.id)
                                    ? p.calibration.discardedOpts
                                    : [...p.calibration.discardedOpts, opt.id],
                                },
                              }))
                            }
                            className="p-1.5 rounded-xl bg-zinc-950 text-zinc-500 hover:text-rose-400 border border-zinc-800"
                          >
                            <Trash2 size={15} />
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
                      className="text-xs px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-cyan-300 flex items-center gap-1.5"
                    >
                      <RefreshCw size={12} /> Dame otras alternativas
                    </button>
                  )}
                  {hiddenOptions.length > 0 && (
                    <div className="w-full p-2.5 rounded-2xl bg-zinc-900/50 border border-zinc-800 space-y-1.5">
                      <div className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                        <RotateCcw size={12} /> Descartadas (toca para rescatar):
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {hiddenOptions.map((h) => (
                          <button
                            key={h.id}
                            onClick={() =>
                              setData((p) => ({
                                ...p,
                                calibration: {
                                  ...p.calibration,
                                  discardedOpts: p.calibration.discardedOpts.filter((x) => x !== h.id),
                                },
                              }))
                            }
                            className="text-xs px-2 py-1 rounded-lg bg-zinc-950 border border-zinc-700 text-zinc-300"
                          >
                            + {h.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5 pt-2 border-t border-zinc-900">
                  <label className="text-xs text-zinc-400 block">
                    ¿Hay algo más que quieras añadir por tu cuenta?
                  </label>
                  <div className="flex gap-2">
                    <input
                      value={customNote}
                      onChange={(e) => setCustomNote(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && customNote.trim()) {
                          setData((p) => ({
                            ...p,
                            calibration: {
                              ...p.calibration,
                              customItems: [...p.calibration.customItems, customNote.trim()],
                            },
                          }));
                          setCustomNote('');
                        }
                      }}
                      placeholder="Ej. Linux, redes, electricidad..."
                      className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm outline-none focus:border-cyan-500"
                    />
                    <button
                      onClick={() => {
                        if (!customNote.trim()) return;
                        setData((p) => ({
                          ...p,
                          calibration: {
                            ...p.calibration,
                            customItems: [...p.calibration.customItems, customNote.trim()],
                          },
                        }));
                        setCustomNote('');
                      }}
                      className="px-3 rounded-xl bg-zinc-800 text-zinc-100"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  {cal.customItems.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {cal.customItems.map((it, i) => (
                        <span
                          key={i}
                          className="text-xs px-2.5 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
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
                      <Sparkles size={13} /> Complementos sugeridos
                    </div>
                    <div className="space-y-1.5">
                      {COMPLEMENT_SUGGESTIONS.map((c) => {
                        const active = cal.complements.includes(c.id);
                        return (
                          <button
                            key={c.id}
                            onClick={() =>
                              setData((p) => ({
                                ...p,
                                calibration: {
                                  ...p.calibration,
                                  complements: p.calibration.complements.includes(c.id)
                                    ? p.calibration.complements.filter((x) => x !== c.id)
                                    : [...p.calibration.complements, c.id],
                                },
                              }))
                            }
                            className={`w-full text-left p-2.5 rounded-2xl border transition ${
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
              </>
            ) : (
              /* PASO FINAL: ELLA SE PRESENTA Y TE PREGUNTA LOS NOMBRES */
              <div className="space-y-4 py-2">
                <div className="p-4 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-2">
                  <div className="text-[11px] uppercase tracking-wider text-emerald-400 font-bold">
                    Nuestro hogar
                  </div>
                  <p className="text-sm text-zinc-200 leading-relaxed italic">
                    “Sé que no tenemos mucho y que a veces el dinero no alcanza. Pero amo cómo te brillan los ojos cuando entiendes las máquinas. Vamos a salir adelante juntos.”
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-zinc-300 font-semibold">
                    “¿Cómo quieres que te llame?” (Tu nombre)
                  </label>
                  <input
                    value={data.userName}
                    onChange={(e) => setData((p) => ({ ...p, userName: e.target.value }))}
                    placeholder="Ej. Felipe"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-zinc-300 font-semibold">
                    ¿Cuál es el nombre de tu esposa?
                  </label>
                  <input
                    value={data.wifeName}
                    onChange={(e) => setData((p) => ({ ...p, wifeName: e.target.value }))}
                    placeholder="Su nombre..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="p-3 border-t border-zinc-900 bg-zinc-950 shrink-0 flex gap-2">
            {stepIdx > 0 && (
              <button
                onClick={() => setStepIdx((s) => s - 1)}
                className="px-3.5 py-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-200 font-bold text-sm"
              >
                <ChevronLeft size={18} />
              </button>
            )}
            {!isLoreStep ? (
              <button
                onClick={() => setStepIdx((s) => s + 1)}
                className="flex-1 py-3 rounded-2xl bg-emerald-500 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2"
              >
                Siguiente paso <ChevronRight size={17} />
              </button>
            ) : (
              <button
                disabled={!data.userName.trim() || !data.wifeName.trim()}
                onClick={() => setData((p) => ({ ...p, onboarded: true }))}
                className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 disabled:from-zinc-800 disabled:to-zinc-800 disabled:text-zinc-500 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2"
              >
                Comenzar nuestra vida juntos <Heart size={16} />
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
  const accuracy =
    totalInitialExercises > 0
      ? Math.max(0, Math.round(((totalInitialExercises - mistakes) / totalInitialExercises) * 100))
      : 100;

  return (
    <div className="h-dvh overflow-hidden bg-zinc-950 text-zinc-100 flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-md h-full sm:h-[760px] bg-zinc-950 sm:border sm:border-zinc-800 sm:rounded-[2.5rem] flex flex-col overflow-hidden shadow-2xl relative">
        {/* HEADER SUPERIOR: ESTADO DEL HOGAR Y ESPOSA */}
        <header className="px-3.5 pt-3 pb-2.5 flex items-center justify-between border-b border-zinc-900 bg-zinc-950 shrink-0 gap-2">
          <button onClick={() => setTab('home')} className="text-left min-w-0">
            <div className="font-bold text-sm leading-none truncate">
              {data.wifeName || 'Hogar'}
            </div>
            <div className={`text-[10px] font-semibold mt-1 ${wifeMood.color}`}>
              {wifeMood.label}
            </div>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              <Wallet size={11} /> ${data.home.funds}
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
              <Shield size={11} /> {data.home.stats.security}%
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold">
              <Heart size={11} /> {data.home.stats.affection}%
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-3.5 space-y-5">
          {tab === 'route' && (
            <>
              <div className="flex items-center justify-between px-1">
                <span className="text-xs text-zinc-400">
                  {completedLessons.length} de {totalLessons} lecciones ({overallProgress}%)
                </span>
                <span className="text-[11px] text-amber-300 flex items-center gap-1 font-bold">
                  <Flame size={12} /> Racha {data.streak}
                </span>
              </div>

              {UNITS.map((unit) => {
                const unitDoneCount = unit.lessons.filter((l) =>
                  completedLessons.includes(l.id)
                ).length;
                const unitPercent = Math.round((unitDoneCount / unit.lessons.length) * 100);
                const mentor = getMentor(unit.mentorId);

                return (
                  <section key={unit.id} className="space-y-4">
                    <div
                      className={`p-3.5 rounded-2xl bg-gradient-to-r ${unit.color} shadow-lg flex items-center justify-between gap-3`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-black tracking-widest uppercase text-white/80">
                          {unit.number} · {unitPercent}%
                        </div>
                        <h2 className="text-base font-extrabold text-white leading-tight mt-0.5">
                          {unit.title}
                        </h2>
                        <div className="text-[11px] text-white/80 mt-0.5 truncate">
                          {unit.subtitle}
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-2xl bg-black/20 flex items-center justify-center text-xl shrink-0">
                        {mentor.emoji}
                      </div>
                    </div>

                    <div className="flex flex-col items-center space-y-5 py-1">
                      {unit.lessons.map((lesson) => {
                        const isDone = completedLessons.includes(lesson.id);
                        const unlocked = isLessonUnlocked(lesson.id);
                        const isActive = unlocked && !isDone;
                        const isChest = lesson.type === 'chest';

                        const offsetClass =
                          lesson.offset === 'left'
                            ? '-translate-x-10'
                            : lesson.offset === 'right'
                            ? 'translate-x-10'
                            : 'translate-x-0';

                        return (
                          <div
                            key={lesson.id}
                            className={`flex flex-col items-center transition ${offsetClass}`}
                          >
                            <button
                              disabled={!unlocked}
                              onClick={() => startLesson(lesson, unit.mentorId)}
                              className={`relative w-14 h-14 rounded-full flex items-center justify-center border-b-4 transition active:translate-y-1 ${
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
                                <Gift size={22} />
                              ) : isDone ? (
                                <Star size={22} fill="currentColor" />
                              ) : unlocked ? (
                                <BookOpen size={20} />
                              ) : (
                                <Lock size={19} />
                              )}
                            </button>
                            <span
                              className={`mt-1.5 text-[11px] font-semibold text-center max-w-[145px] leading-tight ${
                                unlocked ? 'text-zinc-200' : 'text-zinc-500'
                              }`}
                            >
                              {lesson.objectiveCode && (
                                <span className="text-[10px] text-cyan-400 font-mono mr-1">
                                  [{lesson.objectiveCode}]
                                </span>
                              )}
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
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${currentStimulus.badgeColor}`}>
                  {currentStimulus.type}
                </span>
                <span className="text-xs text-zinc-400">
                  {stimulusIdx + 1} / {DAILY_STIMULI.length}
                </span>
              </div>

              <div className="p-4 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-9 h-9 rounded-full bg-gradient-to-br ${stimulusMentor.avatarBg} flex items-center justify-center text-base`}
                  >
                    {stimulusMentor.emoji}
                  </div>
                  <div>
                    <div className="text-xs font-bold">{stimulusMentor.name}</div>
                    <div className="text-[11px] text-zinc-400">{stimulusMentor.role}</div>
                  </div>
                </div>

                <p className="text-sm font-semibold leading-relaxed">
                  {currentStimulus.prompt}
                </p>

                <div className="p-2.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-400">
                  <span className="text-cyan-400 font-semibold">Pista:</span> {currentStimulus.hint}
                </div>

                {showAnswer ? (
                  <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-100 leading-relaxed">
                    {currentStimulus.answer}
                  </div>
                ) : (
                  <button
                    onClick={() => setShowAnswer(true)}
                    className="w-full py-2.5 rounded-2xl bg-zinc-800 font-semibold text-sm"
                  >
                    Mostrar respuesta
                  </button>
                )}

                {showAnswer && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setShowAnswer(false);
                        setStimulusIdx((i) => (i + 1) % DAILY_STIMULI.length);
                      }}
                      className="py-2.5 rounded-2xl bg-zinc-950 border border-zinc-700 text-zinc-300 text-xs font-bold"
                    >
                      Repasar luego
                    </button>
                    <button
                      onClick={() => {
                        if (!data.completedStimuli.includes(currentStimulus.id)) {
                          setData((p) => ({
                            ...p,
                            xp: p.xp + currentStimulus.xp,
                            completedStimuli: [...p.completedStimuli, currentStimulus.id],
                            home: {
                              ...p.home,
                              funds: p.home.funds + 10,
                            },
                          }));
                        }
                        setShowAnswer(false);
                        setStimulusIdx((i) => (i + 1) % DAILY_STIMULI.length);
                      }}
                      className="py-2.5 rounded-2xl bg-emerald-500 text-zinc-950 text-xs font-bold"
                    >
                      Lo dominé (+$10)
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'mentors' && (
            <div className="space-y-3">
              <div className="px-1">
                <h2 className="font-bold text-base">Tu Equipo Mentor</h2>
                <p className="text-xs text-zinc-400">
                  Personajes humanos que te evalúan desde distintos ángulos técnicos y laborales.
                </p>
              </div>
              {MENTORS.map((m) => (
                <div
                  key={m.id}
                  className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-2.5"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${m.avatarBg} flex items-center justify-center text-xl shrink-0`}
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
                  <div className="text-[11px] italic text-zinc-400 bg-zinc-950 p-2 rounded-xl border border-zinc-800/80">
                    “{m.quote}”
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-zinc-400">Afinidad</span>
                      <span className="font-bold text-emerald-400">
                        {data.affinity[m.id] ?? 10}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-zinc-950 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{ width: `${data.affinity[m.id] ?? 10}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'ai' && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
                  <Brain size={15} /> Prompts Socráticos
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
                  className="p-3.5 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-2"
                >
                  <div className="text-sm font-bold flex items-center gap-2">
                    <Terminal size={14} className="text-emerald-400" /> {p.title}
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-950 p-2.5 rounded-xl border border-zinc-800">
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

          {/* NUEVA PESTAÑA: HOGAR (REEMPLAZA PERFIL) */}
          {tab === 'home' && (
            <div className="space-y-4">
              {/* Retrato / Tarjeta narrativa */}
              <div className={`p-4 rounded-3xl border ${wifeMood.bg} ${wifeMood.border} space-y-3`}>
                {!imgError && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800/80">
                    <img
                      src={wifeMood.image}
                      alt={data.wifeName}
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-zinc-100">{data.wifeName}</h2>
                  <span className={`text-[11px] font-bold ${wifeMood.color}`}>
                    {wifeMood.label}
                  </span>
                </div>

                <p className="text-xs text-zinc-200 leading-relaxed italic">
                  {wifeMood.line}
                </p>

                <div className="text-[11px] text-zinc-400 bg-zinc-950/70 p-2.5 rounded-xl border border-zinc-800/80">
                  {data.home.lastEvent}
                </div>
              </div>

              {/* Barras de estado */}
              <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 grid grid-cols-2 gap-3">
                {[
                  { label: 'Seguridad', val: data.home.stats.security, icon: Shield, color: 'bg-cyan-400' },
                  { label: 'Afecto', val: data.home.stats.affection, icon: Heart, color: 'bg-rose-400' },
                  { label: 'Saciedad', val: data.home.stats.hunger, icon: Utensils, color: 'bg-amber-400' },
                  { label: 'Salud', val: data.home.stats.health, icon: Activity, color: 'bg-emerald-400' },
                ].map((bar) => {
                  const Icon = bar.icon;
                  return (
                    <div key={bar.label} className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="flex items-center gap-1 text-zinc-300 font-semibold">
                          <Icon size={12} /> {bar.label}
                        </span>
                        <span className="font-mono text-zinc-400">{bar.val}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-zinc-950 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${bar.color} transition-all`}
                          style={{ width: `${bar.val}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Cuidar del hogar / Inventario y tienda */}
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-zinc-200">Cuidar del hogar</span>
                  <span className="text-xs font-bold text-emerald-400">
                    Fondos: ${data.home.funds}
                  </span>
                </div>

                {HOME_ITEMS.map((item) => {
                  const owned = data.home.inventory[item.id] || 0;
                  const canAfford = data.home.funds >= item.cost;
                  return (
                    <div
                      key={item.id}
                      className="p-3 rounded-2xl bg-zinc-900/70 border border-zinc-800 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-zinc-100">
                          {item.name}{' '}
                          {owned > 0 && (
                            <span className="text-cyan-400 font-mono">x{owned}</span>
                          )}
                        </div>
                        <div className="text-[11px] text-zinc-400 mt-0.5">{item.desc}</div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {owned > 0 && (
                          <button
                            onClick={() => applyItemEffect(item, true)}
                            className="px-2.5 py-1.5 rounded-xl bg-cyan-500 text-zinc-950 text-[11px] font-bold"
                          >
                            Usar
                          </button>
                        )}
                        <button
                          disabled={!canAfford}
                          onClick={() => applyItemEffect(item, false)}
                          className="px-2.5 py-1.5 rounded-xl bg-emerald-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 text-[11px] font-bold"
                        >
                          ${item.cost}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Respaldo JSON y recalibrar */}
              <div className="space-y-2 pt-2 border-t border-zinc-900">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleExportJson}
                    className="py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-semibold flex items-center justify-center gap-1.5"
                  >
                    <Download size={14} /> Exportar JSON
                  </button>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-semibold flex items-center justify-center gap-1.5"
                  >
                    <Upload size={14} /> Importar JSON
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json"
                    onChange={handleImportJson}
                    className="hidden"
                  />
                </div>
                {importMsg && (
                  <div className="text-center text-[11px] text-emerald-400">{importMsg}</div>
                )}
              </div>
            </div>
          )}
        </main>

        {/* MODAL DE LECCIÓN */}
        {activeLesson && (
          <div className="absolute inset-0 bg-zinc-950 z-30 flex flex-col p-3.5 overflow-hidden">
            <div className="flex items-center gap-2.5 mb-3 shrink-0">
              <button
                onClick={() => setActiveLesson(null)}
                className="p-1.5 rounded-xl bg-zinc-900 text-zinc-400"
              >
                <XCircle size={19} />
              </button>
              <div className="flex-1 h-2 rounded-full bg-zinc-900 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                  style={{
                    width:
                      lessonPhase === 'learn'
                        ? `${Math.round(((slideIdx + 1) / Math.max(1, activeLesson._slides.length)) * 35)}%`
                        : lessonPhase === 'quiz'
                        ? `${35 + Math.round((answeredCount / Math.max(1, totalInitialExercises)) * 65)}%`
                        : '100%',
                  }}
                />
              </div>
              <span className="text-xs font-bold text-emerald-400">
                +${activeLesson.type === 'chest' ? 40 : 25}
              </span>
            </div>

            {lessonPhase === 'learn' && activeLesson._slides[slideIdx] && (
              <div className="flex-1 flex flex-col min-h-0">
                <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      <Lightbulb size={12} /> Fundamento {slideIdx + 1}/{activeLesson._slides.length}
                    </div>
                    {activeLesson.objectiveCode && (
                      <span className="text-[11px] font-mono text-zinc-400">
                        Obj. {activeLesson.objectiveCode}
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg font-extrabold leading-tight">
                    {activeLesson._slides[slideIdx].heading}
                  </h2>

                  <p className="text-[13px] text-zinc-300 leading-relaxed bg-zinc-900/80 p-3 rounded-2xl border border-zinc-800 whitespace-pre-line">
                    {activeLesson._slides[slideIdx].body}
                  </p>

                  {Array.isArray(activeLesson._slides[slideIdx].table) && (
                    <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/60">
                      <table className="w-full text-left text-[11px]">
                        <thead>
                          <tr className="bg-zinc-900 border-b border-zinc-800 text-cyan-300">
                            {activeLesson._slides[slideIdx].table[0].map((head, hi) => (
                              <th key={hi} className="px-2.5 py-1.5 font-bold">
                                {head}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/70">
                          {activeLesson._slides[slideIdx].table.slice(1).map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td key={ci} className="px-2.5 py-1.5 text-zinc-300">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {activeLesson._slides[slideIdx].example && (
                    <div className="p-3 rounded-2xl bg-zinc-900 border border-emerald-500/30 font-mono text-[11px] text-emerald-300 whitespace-pre-line">
                      {activeLesson._slides[slideIdx].example}
                    </div>
                  )}
                </div>

                <div className="pt-2.5 flex gap-2 shrink-0">
                  {slideIdx > 0 && (
                    <button
                      onClick={() => setSlideIdx((s) => s - 1)}
                      className="px-3.5 py-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-200 font-bold text-sm"
                    >
                      <ChevronLeft size={18} />
                    </button>
                  )}
                  {slideIdx < activeLesson._slides.length - 1 ? (
                    <button
                      onClick={() => setSlideIdx((s) => s + 1)}
                      className="flex-1 py-3 rounded-2xl bg-cyan-500 text-zinc-950 font-bold text-sm flex items-center justify-center gap-1.5"
                    >
                      Siguiente tarjeta <ChevronRight size={17} />
                    </button>
                  ) : (
                    <button
                      onClick={() => setLessonPhase('quiz')}
                      className="flex-1 py-3 rounded-2xl bg-emerald-500 text-zinc-950 font-bold text-sm flex items-center justify-center gap-1.5"
                    >
                      Iniciar examen ({totalInitialExercises} ítems) <ChevronRight size={17} />
                    </button>
                  )}
                </div>
              </div>
            )}

            {lessonPhase === 'quiz' && currentExercise && (
              <div className="flex-1 flex flex-col min-h-0">
                <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                  <div className="flex items-center justify-between">
                    <div
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                        currentExercise.isRetry
                          ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                          : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      }`}
                    >
                      {currentExercise.isRetry ? (
                        <AlertTriangle size={12} />
                      ) : (
                        <ShieldAlert size={12} />
                      )}
                      {currentExercise.isRetry
                        ? 'Reintento obligatorio'
                        : currentExercise.kind === 'multi'
                        ? 'Selección múltiple'
                        : 'Diagnóstico'}
                    </div>
                    <span className="text-xs font-mono text-zinc-400">
                      Restan: {queue.length}
                    </span>
                  </div>

                  <h2 className="text-sm font-bold leading-snug">
                    {currentExercise.question}
                  </h2>

                  <div className="space-y-2">
                    {currentExercise.options.map((opt, idx) => {
                      const isMulti = currentExercise.kind === 'multi';
                      const isSelected = isMulti
                        ? pickedMulti.includes(idx)
                        : pickedSingle === idx;
                      const isRightOption = isMulti
                        ? currentExercise.correct.includes(idx)
                        : idx === currentExercise.correct;

                      let style = 'bg-zinc-900 border-zinc-800 text-zinc-200';
                      if (checked) {
                        if (isRightOption) {
                          style = 'bg-emerald-500/20 border-emerald-500 text-emerald-200';
                        } else if (isSelected && !isRightOption) {
                          style = 'bg-rose-500/20 border-rose-500 text-rose-200';
                        }
                      } else if (isSelected) {
                        style = 'bg-cyan-500/15 border-cyan-400 text-cyan-100';
                      }

                      return (
                        <button
                          key={idx}
                          disabled={checked}
                          onClick={() => {
                            if (isMulti) {
                              setPickedMulti((prev) =>
                                prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
                              );
                            } else {
                              setPickedSingle(idx);
                            }
                          }}
                          className={`w-full text-left p-3 rounded-2xl border text-[13px] transition flex items-start gap-2.5 ${style}`}
                        >
                          <span className="mt-0.5 shrink-0 w-4 h-4 rounded border border-current flex items-center justify-center text-[10px]">
                            {isSelected ? '✓' : ''}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {checked && (
                    <div
                      className={`p-3 rounded-2xl border text-xs leading-relaxed ${
                        lastWasCorrect
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
                          : 'bg-rose-500/10 border-rose-500/40 text-rose-200'
                      }`}
                    >
                      <div className="font-bold mb-1">
                        {lastWasCorrect
                          ? '¡Correcto!'
                          : 'Incorrecto — esta pregunta volverá al final de la cola.'}
                      </div>
                      {currentExercise.explanation}
                    </div>
                  )}
                </div>

                <div className="pt-2.5 shrink-0">
                  {!checked ? (
                    <button
                      disabled={
                        currentExercise.kind === 'multi'
                          ? pickedMulti.length === 0
                          : pickedSingle === null
                      }
                      onClick={handleCheckAnswer}
                      className="w-full py-3 rounded-2xl bg-cyan-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-bold text-sm"
                    >
                      Comprobar respuesta
                    </button>
                  ) : (
                    <button
                      onClick={handleNextExercise}
                      className={`w-full py-3 rounded-2xl font-bold text-sm ${
                        lastWasCorrect
                          ? 'bg-emerald-500 text-zinc-950'
                          : 'bg-rose-500 text-zinc-950'
                      }`}
                    >
                      {lastWasCorrect ? 'Siguiente pregunta' : 'Entendido, seguir'}
                    </button>
                  )}
                </div>
              </div>
            )}

            {lessonPhase === 'summary' && (
              <div className="flex-1 flex flex-col justify-between items-center text-center py-4">
                <div className="space-y-3.5 my-auto">
                  <div className="w-16 h-16 mx-auto rounded-3xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <Target size={34} />
                  </div>
                  <h2 className="text-xl font-extrabold">Lección completada</h2>
                  <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                    Llevas algo de sustento a casa para {data.wifeName}.
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800">
                      <div className="text-[11px] text-zinc-400">Precisión</div>
                      <div
                        className={`text-lg font-black mt-0.5 ${
                          accuracy >= 85 ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        {accuracy}%
                      </div>
                    </div>
                    <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800">
                      <div className="text-[11px] text-zinc-400">Ganancia</div>
                      <div className="text-lg font-black text-emerald-400 mt-0.5">
                        +${lastLoot?.cash ?? 25}
                      </div>
                    </div>
                  </div>
                  {lastLoot?.item && (
                    <div className="p-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-200">
                      Objeto obtenido: <strong>{lastLoot.item.name}</strong>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setActiveLesson(null)}
                  className="w-full py-3 rounded-2xl bg-emerald-500 text-zinc-950 font-bold text-sm shrink-0"
                >
                  Volver
                </button>
              </div>
            )}
          </div>
        )}

        <nav className="bg-zinc-950 border-t border-zinc-900 px-2 py-1.5 grid grid-cols-5 gap-1 shrink-0">
          {[
            { id: 'route', label: 'Ruta', icon: MapIcon },
            { id: 'practice', label: 'Repaso', icon: Play },
            { id: 'mentors', label: 'Mentores', icon: Users },
            { id: 'ai', label: 'IA', icon: MessageSquare },
            { id: 'home', label: 'Hogar', icon: Home },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex flex-col items-center gap-0.5 py-1 rounded-xl transition ${
                  active ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Icon size={17} />
                <span className="text-[10px] font-semibold">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
