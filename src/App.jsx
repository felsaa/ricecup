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
  User,
  Download,
  Upload,
  Clock,
  Award,
  Edit3,
} from 'lucide-react';

import { MENTORS } from './data/mentors';
import { ONBOARDING_STEPS, COMPLEMENT_SUGGESTIONS } from './data/onboarding';
import { DAILY_STIMULI } from './data/dailyStimuli';
import { UNITS } from './data/curriculum';
import { COMPANION, getCompanionState } from './data/companion';
import AdaAvatar from './components/AdaAvatar';

const STORAGE_KEY = 'ricecup_mobile_v5';
const LEGACY_KEY = 'ricecup_mobile_v4';

const DAILY_GOALS = [
  { id: 'light', minutes: 5, label: '5 min/día', desc: 'Mantener la racha sin excusas', targetXp: 25 },
  { id: 'regular', minutes: 15, label: '15 min/día', desc: 'Avance constante y sólido', targetXp: 65 },
  { id: 'hard', minutes: 30, label: '30 min/día', desc: 'Rigor real de certificación', targetXp: 130 },
  { id: 'beast', minutes: 60, label: '60 min/día', desc: 'Modo examen intensivo', targetXp: 250 },
];

const AVATAR_EMOJIS = ['🧑‍💻', '👨‍🔧', '🛠️', '⚡', '🐧', '🛡️', '🛰️', '🧠', '🦊', '🦉', '🤖', '🎯'];

const AVATAR_RINGS = [
  { id: 'emerald', label: 'Esmeralda', cls: 'from-emerald-400 to-cyan-500' },
  { id: 'cyan', label: 'Cian', cls: 'from-cyan-400 to-blue-600' },
  { id: 'amber', label: 'Ámbar', cls: 'from-amber-400 to-orange-600' },
  { id: 'violet', label: 'Violeta', cls: 'from-violet-400 to-fuchsia-600' },
  { id: 'rose', label: 'Carmesí', cls: 'from-rose-400 to-red-600' },
];

function getRankTitle(xp) {
  if (xp >= 1500) return 'Arquitecto';
  if (xp >= 800) return 'Especialista';
  if (xp >= 300) return 'Operador';
  return 'Iniciado';
}

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function createProfile(overrides = {}) {
  return {
    id: overrides.id || `prof_${Date.now()}`,
    nickname: overrides.nickname || 'Wizzrds',
    targetTitle: overrides.targetTitle || 'CompTIA A+ Core 1 & 2',
    dailyGoalMinutes: overrides.dailyGoalMinutes || 30,
    dailyXpToday: overrides.dailyXpToday || 0,
    lastActiveDate: overrides.lastActiveDate || getTodayStr(),
    avatar: overrides.avatar || {
      emoji: '🧑‍💻',
      ring: 'from-emerald-400 to-cyan-500',
    },
    xp: overrides.xp || 0,
    streak: overrides.streak || 1,
    completedLessons: overrides.completedLessons || [],
    completedStimuli: overrides.completedStimuli || [],
    affinity: overrides.affinity || { sofia: 30, mateo: 25, elena: 20, tomas: 20 },
    calibration: overrides.calibration || {
      onboarded: false,
      selectedOpts: [],
      discardedOpts: [],
      customItems: [],
      complements: ['english'],
    },
  };
}

function loadInitialStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.profiles && Object.keys(parsed.profiles).length > 0) {
        return parsed;
      }
    }
    const legacyRaw = localStorage.getItem(LEGACY_KEY);
    if (legacyRaw) {
      const leg = JSON.parse(legacyRaw);
      const migrated = createProfile({
        id: 'default',
        nickname: 'Wizzrds',
        targetTitle: 'CompTIA A+ Core 1 & 2',
        xp: leg.xp ?? 0,
        streak: leg.streak ?? 1,
        completedLessons: leg.completedLessons ?? [],
        completedStimuli: leg.completedStimuli ?? [],
        affinity: leg.affinity ?? { sofia: 30, mateo: 25, elena: 20, tomas: 20 },
        calibration: {
          onboarded: leg.onboarded ?? false,
          selectedOpts: leg.selectedOpts ?? [],
          discardedOpts: leg.discardedOpts ?? [],
          customItems: [],
          complements: ['english'],
        },
      });
      return { activeProfileId: 'default', profiles: { default: migrated } };
    }
  } catch {
    // ignore storage errors
  }
  const initial = createProfile({ id: 'default' });
  return { activeProfileId: 'default', profiles: { default: initial } };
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

export default function App() {
  const [store, setStore] = useState(loadInitialStore);
  const activeProfile = store.profiles[store.activeProfileId] || Object.values(store.profiles)[0];

  const [tab, setTab] = useState('route');
  const [stepIdx, setStepIdx] = useState(0);
  const [useAltPool, setUseAltPool] = useState({});
  const [customNote, setCustomNote] = useState('');

  // Estado UI de Perfil
  const [editingProfile, setEditingProfile] = useState(false);
  const [newProfileName, setNewProfileName] = useState('');
  const [importMsg, setImportMsg] = useState('');
  const fileInputRef = useRef(null);

  // Motor de Lección de Alto Rigor
  const [activeLesson, setActiveLesson] = useState(null);
  const [lessonPhase, setLessonPhase] = useState('learn'); // 'learn' | 'quiz' | 'summary'
  const [slideIdx, setSlideIdx] = useState(0);
  const [queue, setQueue] = useState([]);
  const [totalInitialExercises, setTotalInitialExercises] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [pickedSingle, setPickedSingle] = useState(null);
  const [pickedMulti, setPickedMulti] = useState([]);
  const [checked, setChecked] = useState(false);
  const [lastWasCorrect, setLastWasCorrect] = useState(false);
  const [showQuitConfirm, setShowQuitConfirm] = useState(false);

  // Daily stimulus
  const [stimulusIdx, setStimulusIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // ignore storage errors
    }
  }, [store]);

  const updateActiveProfile = (updater) => {
    setStore((prev) => {
      const id = prev.activeProfileId;
      const current = prev.profiles[id];
      if (!current) return prev;
      const updated = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
      return {
        ...prev,
        profiles: {
          ...prev.profiles,
          [id]: updated,
        },
      };
    });
  };

  const gainXp = (amount, mentorId) => {
    const today = getTodayStr();
    updateActiveProfile((p) => {
      const sameDay = p.lastActiveDate === today;
      return {
        ...p,
        xp: p.xp + amount,
        dailyXpToday: (sameDay ? p.dailyXpToday : 0) + amount,
        lastActiveDate: today,
        affinity: mentorId
          ? { ...p.affinity, [mentorId]: Math.min(100, (p.affinity[mentorId] ?? 10) + 10) }
          : p.affinity,
      };
    });
  };

  const resetCurrentProfileCalibration = () => {
    updateActiveProfile((p) => ({
      ...p,
      calibration: {
        onboarded: false,
        selectedOpts: [],
        discardedOpts: [],
        customItems: [],
        complements: ['english'],
      },
    }));
    setStepIdx(0);
    setUseAltPool({});
  };

  const handleCreateProfile = () => {
    const clean = newProfileName.trim();
    if (!clean) return;
    const p = createProfile({ nickname: clean });
    setStore((prev) => ({
      activeProfileId: p.id,
      profiles: { ...prev.profiles, [p.id]: p },
    }));
    setNewProfileName('');
    setStepIdx(0);
    setTab('route');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ricecup_backup_${activeProfile.nickname}_${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data?.profiles && data?.activeProfileId) {
          setStore(data);
          setImportMsg('Respaldo importado correctamente.');
        } else {
          setImportMsg('El archivo no tiene formato válido de RiceCup.');
        }
      } catch {
        setImportMsg('Error al leer el archivo JSON.');
      }
      setTimeout(() => setImportMsg(''), 3500);
    };
    reader.readAsText(file);
  };

  const getMentor = (id) => MENTORS.find((m) => m.id === id) || MENTORS[0];

  const allLessonIds = UNITS.flatMap((u) => u.lessons.map((l) => l.id));
  const totalLessons = allLessonIds.length;
  const completedLessons = activeProfile.completedLessons || [];
  const overallProgress = totalLessons
    ? Math.round((completedLessons.length / totalLessons) * 100)
    : 0;

  const currentGoalObj =
    DAILY_GOALS.find((g) => g.minutes === activeProfile.dailyGoalMinutes) || DAILY_GOALS[2];
  const dailyXpToday =
    activeProfile.lastActiveDate === getTodayStr() ? activeProfile.dailyXpToday || 0 : 0;
  const dailyGoalPct = Math.min(100, Math.round((dailyXpToday / currentGoalObj.targetXp) * 100));

  const companionState = getCompanionState(activeProfile, currentGoalObj.targetXp);

  const isLessonUnlocked = (lessonId) => {
    const idx = allLessonIds.indexOf(lessonId);
    if (idx <= 0) return true;
    return completedLessons.includes(allLessonIds[idx - 1]);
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
    setShowQuitConfirm(false);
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
        if (!completedLessons.includes(activeLesson.id)) {
          updateActiveProfile((p) => ({
            ...p,
            completedLessons: [...p.completedLessons, activeLesson.id],
          }));
          gainXp(activeLesson.xp, activeLesson.mentorId);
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

  // --- ONBOARDING ---
  const cal = activeProfile.calibration;
  if (!cal.onboarded) {
    const totalSteps = ONBOARDING_STEPS.length + 1;
    const isFinalMetaStep = stepIdx === ONBOARDING_STEPS.length;
    const step = !isFinalMetaStep ? ONBOARDING_STEPS[stepIdx] : null;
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
              Calibración {stepIdx + 1}/{totalSteps}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-4">
            {!isFinalMetaStep ? (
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
                            updateActiveProfile((p) => ({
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
                              updateActiveProfile((p) => ({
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
                              updateActiveProfile((p) => ({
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
                              updateActiveProfile((p) => ({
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
                          updateActiveProfile((p) => ({
                            ...p,
                            calibration: {
                              ...p.calibration,
                              customItems: [...p.calibration.customItems, customNote.trim()],
                            },
                          }));
                          setCustomNote('');
                        }
                      }}
                      placeholder="Ej. Automatización, Go, Linux..."
                      className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm outline-none focus:border-cyan-500"
                    />
                    <button
                      onClick={() => {
                        if (!customNote.trim()) return;
                        updateActiveProfile((p) => ({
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
                      <Sparkles size={13} /> Complementos sugeridos (boosters)
                    </div>
                    <div className="space-y-1.5">
                      {COMPLEMENT_SUGGESTIONS.map((c) => {
                        const active = cal.complements.includes(c.id);
                        return (
                          <button
                            key={c.id}
                            onClick={() =>
                              updateActiveProfile((p) => ({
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
              <div className="space-y-4">
                <div>
                  <h1 className="text-lg font-bold leading-snug">Identidad y Meta Diaria</h1>
                  <p className="text-xs text-zinc-400 mt-1">
                    Define quién está entrenando y qué tan duro quieres que te exija la app cada día.
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-zinc-400 font-semibold">Nickname</label>
                  <input
                    value={activeProfile.nickname}
                    onChange={(e) => updateActiveProfile({ nickname: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-emerald-500"
                    placeholder="Tu apodo o alias"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-zinc-400 font-semibold">Título / Meta a la que aspiras</label>
                  <input
                    value={activeProfile.targetTitle}
                    onChange={(e) => updateActiveProfile({ targetTitle: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-emerald-500"
                    placeholder="Ej. CompTIA A+ Core 1 & 2"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-zinc-400 font-semibold flex items-center gap-1.5">
                    <Clock size={13} className="text-cyan-400" /> Meta diaria de estudio
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {DAILY_GOALS.map((g) => {
                      const active = activeProfile.dailyGoalMinutes === g.minutes;
                      return (
                        <button
                          key={g.id}
                          onClick={() => updateActiveProfile({ dailyGoalMinutes: g.minutes })}
                          className={`p-3 rounded-2xl border text-left transition ${
                            active
                              ? 'bg-emerald-500/15 border-emerald-500 text-emerald-100'
                              : 'bg-zinc-900 border-zinc-800 text-zinc-300'
                          }`}
                        >
                          <div className="text-sm font-bold">{g.label}</div>
                          <div className="text-[11px] text-zinc-400 mt-0.5">{g.desc}</div>
                        </button>
                      );
                    })}
                  </div>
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
            {!isFinalMetaStep ? (
              <button
                onClick={() => setStepIdx((s) => s + 1)}
                className="flex-1 py-3 rounded-2xl bg-emerald-500 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2"
              >
                Siguiente paso <ChevronRight size={17} />
              </button>
            ) : (
              <button
                onClick={() =>
                  updateActiveProfile((p) => ({
                    ...p,
                    calibration: { ...p.calibration, onboarded: true },
                  }))
                }
                className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2"
              >
                Construir mi ruta RiceCup <Zap size={17} />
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
        <header className="px-4 pt-3.5 pb-2.5 flex items-center justify-between border-b border-zinc-900 bg-zinc-950 shrink-0">
          <button
            onClick={() => setTab('profile')}
            className="flex items-center gap-2 text-left"
          >
            <div
              className={`w-8 h-8 rounded-full bg-gradient-to-br ${activeProfile.avatar.ring} p-[2px]`}
            >
              <div className="w-full h-full rounded-full bg-zinc-950 flex items-center justify-center text-sm">
                {activeProfile.avatar.emoji}
              </div>
            </div>
            <div>
              <div className="font-bold text-sm leading-none">{activeProfile.nickname}</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">
                Meta hoy: {dailyXpToday}/{currentGoalObj.targetXp} XP
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
              <Flame size={12} /> {activeProfile.streak}
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
              <Zap size={12} /> {activeProfile.xp} XP
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-3.5 space-y-5">
          {tab === 'route' && (
            <>
              {/* BURBUJA DE LA COMPANION (ADA) CON AVATAR VECTORIAL */}
              <div
                className={`p-3 rounded-2xl border ${companionState.bg} ${companionState.border} flex items-center gap-3`}
              >
                <AdaAvatar mood={companionState.key} size={46} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-zinc-100">{companionState.name}</span>
                    <span className={`text-[10px] font-bold ${companionState.text}`}>
                      {companionState.label}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-snug mt-0.5">{companionState.line}</p>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-300 font-semibold flex items-center gap-1.5">
                    <Clock size={12} className="text-emerald-400" /> Meta diaria ({currentGoalObj.label})
                  </span>
                  <span className="font-mono text-emerald-400">{dailyGoalPct}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-zinc-950 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-400 transition-all"
                    style={{ width: `${dailyGoalPct}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between px-1">
                <span className="text-xs text-zinc-400">
                  {completedLessons.length} de {totalLessons} lecciones dominadas ({overallProgress}%)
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
                        if (!activeProfile.completedStimuli.includes(currentStimulus.id)) {
                          updateActiveProfile((p) => ({
                            ...p,
                            completedStimuli: [...p.completedStimuli, currentStimulus.id],
                          }));
                          gainXp(currentStimulus.xp, currentStimulus.mentorId);
                        }
                        setShowAnswer(false);
                        setStimulusIdx((i) => (i + 1) % DAILY_STIMULI.length);
                      }}
                      className="py-2.5 rounded-2xl bg-emerald-500 text-zinc-950 text-xs font-bold"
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
                        {activeProfile.affinity[m.id] ?? 10}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-zinc-950 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{ width: `${activeProfile.affinity[m.id] ?? 10}%` }}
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

          {tab === 'profile' && (
            <div className="space-y-4">
              <div className="p-4 rounded-3xl bg-zinc-900 border border-zinc-800 flex flex-col items-center text-center relative">
                <button
                  onClick={() => setEditingProfile((v) => !v)}
                  className="absolute top-3.5 right-3.5 p-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-100"
                >
                  <Edit3 size={15} />
                </button>

                <div
                  className={`w-20 h-20 rounded-full bg-gradient-to-br ${activeProfile.avatar.ring} p-[3px] shadow-lg`}
                >
                  <div className="w-full h-full rounded-full bg-zinc-950 flex items-center justify-center text-4xl">
                    {activeProfile.avatar.emoji}
                  </div>
                </div>

                <div className="mt-3 text-lg font-extrabold">{activeProfile.nickname}</div>
                <div className="text-xs text-cyan-400 font-semibold mt-0.5 flex items-center gap-1">
                  <Award size={13} /> Aspirando a: {activeProfile.targetTitle}
                </div>
                <span className="mt-2 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  Rango: {getRankTitle(activeProfile.xp)}
                </span>

                <div className="grid grid-cols-3 gap-2 w-full mt-4 pt-3 border-t border-zinc-800">
                  <div>
                    <div className="text-base font-black text-cyan-300">{activeProfile.xp}</div>
                    <div className="text-[10px] text-zinc-400">XP total</div>
                  </div>
                  <div>
                    <div className="text-base font-black text-amber-300">{activeProfile.streak}</div>
                    <div className="text-[10px] text-zinc-400">Racha días</div>
                  </div>
                  <div>
                    <div className="text-base font-black text-emerald-400">{overallProgress}%</div>
                    <div className="text-[10px] text-zinc-400">Avance</div>
                  </div>
                </div>
              </div>

              {editingProfile && (
                <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3">
                  <div className="text-xs font-bold text-zinc-300">Editar identidad</div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-zinc-400">Nickname</label>
                    <input
                      value={activeProfile.nickname}
                      onChange={(e) => updateActiveProfile({ nickname: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-zinc-400">Título objetivo</label>
                    <input
                      value={activeProfile.targetTitle}
                      onChange={(e) => updateActiveProfile({ targetTitle: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-zinc-400">Rostro / Emblema</label>
                    <div className="grid grid-cols-6 gap-1.5">
                      {AVATAR_EMOJIS.map((em) => (
                        <button
                          key={em}
                          onClick={() =>
                            updateActiveProfile((p) => ({
                              ...p,
                              avatar: { ...p.avatar, emoji: em },
                            }))
                          }
                          className={`p-2 rounded-xl text-lg border ${
                            activeProfile.avatar.emoji === em
                              ? 'bg-cyan-500/20 border-cyan-400'
                              : 'bg-zinc-950 border-zinc-800'
                          }`}
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-zinc-400">Color de marco</label>
                    <div className="flex gap-2">
                      {AVATAR_RINGS.map((r) => (
                        <button
                          key={r.id}
                          onClick={() =>
                            updateActiveProfile((p) => ({
                              ...p,
                              avatar: { ...p.avatar, ring: r.cls },
                            }))
                          }
                          className={`w-8 h-8 rounded-full bg-gradient-to-br ${r.cls} ${
                            activeProfile.avatar.ring === r.cls ? 'ring-2 ring-white ring-offset-2 ring-offset-zinc-900' : ''
                          }`}
                          title={r.label}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="p-3.5 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-2.5">
                <div className="text-xs font-bold flex items-center gap-1.5 text-zinc-200">
                  <Clock size={13} className="text-cyan-400" /> Meta diaria de estudio
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {DAILY_GOALS.map((g) => {
                    const active = activeProfile.dailyGoalMinutes === g.minutes;
                    return (
                      <button
                        key={g.id}
                        onClick={() => updateActiveProfile({ dailyGoalMinutes: g.minutes })}
                        className={`p-2.5 rounded-xl border text-left transition ${
                          active
                            ? 'bg-emerald-500/15 border-emerald-500 text-emerald-100'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        <div className="text-xs font-bold">{g.label}</div>
                        <div className="text-[10px] opacity-80">{g.targetXp} XP/día</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-2.5">
                <div className="text-xs font-bold text-zinc-200">Perfiles locales</div>
                <div className="space-y-1.5">
                  {Object.values(store.profiles).map((p) => {
                    const isCurrent = p.id === store.activeProfileId;
                    return (
                      <button
                        key={p.id}
                        onClick={() => setStore((prev) => ({ ...prev, activeProfileId: p.id }))}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left ${
                          isCurrent
                            ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-100'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-base">{p.avatar.emoji}</span>
                          <div>
                            <div className="text-xs font-bold">{p.nickname}</div>
                            <div className="text-[10px] text-zinc-400">{p.xp} XP</div>
                          </div>
                        </div>
                        {isCurrent && (
                          <span className="text-[10px] font-bold text-cyan-400">Activo</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-2 pt-1">
                  <input
                    value={newProfileName}
                    onChange={(e) => setNewProfileName(e.target.value)}
                    placeholder="Nuevo perfil..."
                    className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs outline-none focus:border-emerald-500"
                  />
                  <button
                    onClick={handleCreateProfile}
                    className="px-3 rounded-xl bg-emerald-500 text-zinc-950 text-xs font-bold"
                  >
                    Crear
                  </button>
                </div>
              </div>

              <div className="space-y-2">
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
                <button
                  onClick={resetCurrentProfileCalibration}
                  className="w-full py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200 text-xs font-semibold"
                >
                  Recalibrar intereses de este perfil
                </button>
              </div>
            </div>
          )}
        </main>

        {/* MODAL DE LECCIÓN DE ALTO RIGOR */}
        {activeLesson && (
          <div className="absolute inset-0 bg-zinc-950 z-30 flex flex-col p-3.5 overflow-hidden">
            <div className="flex items-center gap-2.5 mb-3 shrink-0">
              <button
                onClick={() => {
                  if (lessonPhase === 'summary') {
                    setActiveLesson(null);
                  } else {
                    setShowQuitConfirm(true);
                  }
                }}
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
              <span className="text-xs font-bold text-cyan-300">+{activeLesson.xp} XP</span>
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
                  <h2 className="text-xl font-extrabold">Lección dominada</h2>
                  <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                    Limpiaste toda la cola de ejercicios y superaste las correcciones.
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800">
                      <div className="text-[11px] text-zinc-400">Precisión 1er intento</div>
                      <div
                        className={`text-lg font-black mt-0.5 ${
                          accuracy >= 85 ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        {accuracy}%
                      </div>
                    </div>
                    <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800">
                      <div className="text-[11px] text-zinc-400">Recompensa</div>
                      <div className="text-lg font-black text-cyan-400 mt-0.5">
                        +{activeLesson.xp} XP
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setActiveLesson(null)}
                  className="w-full py-3 rounded-2xl bg-emerald-500 text-zinc-950 font-bold text-sm shrink-0"
                >
                  Volver a la ruta
                </button>
              </div>
            )}

            {/* MODAL DE CONFIRMACIÓN DE SALIDA (ADA) */}
            {showQuitConfirm && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-40 flex items-center justify-center p-5">
                <div className="w-full max-w-xs p-5 rounded-3xl bg-zinc-900 border border-rose-500/40 text-center space-y-3 shadow-2xl">
                  <div className="flex justify-center">
                    <AdaAvatar mood="needy" size={64} />
                  </div>
                  <h3 className="text-base font-extrabold text-zinc-100 leading-snug">
                    {COMPANION.quitConfirm.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {COMPANION.quitConfirm.body}
                  </p>
                  <div className="flex flex-col gap-2 pt-2">
                    <button
                      onClick={() => setShowQuitConfirm(false)}
                      className="w-full py-2.5 rounded-2xl bg-emerald-500 text-zinc-950 font-bold text-sm"
                    >
                      {COMPANION.quitConfirm.stay}
                    </button>
                    <button
                      onClick={() => {
                        setShowQuitConfirm(false);
                        setActiveLesson(null);
                      }}
                      className="w-full py-2.5 rounded-2xl bg-zinc-950 border border-zinc-800 text-rose-400 font-semibold text-xs"
                    >
                      {COMPANION.quitConfirm.leave}
                    </button>
                  </div>
                </div>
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
            { id: 'profile', label: 'Perfil', icon: User },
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
