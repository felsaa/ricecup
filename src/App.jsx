import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Flame,
  Map as MapIcon,
  Briefcase,
  XCircle,
  ShieldAlert,
  BookOpen,
  ChevronRight,
  ChevronLeft,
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
  CalendarDays,
  Check,
  Sparkles,
  TrendingDown,
  Package,
  Receipt,
  BarChart3,
  Zap,
  X,
} from 'lucide-react';

import {
  MENTOR,
  createInitialMentorState,
  getMentorFeedback,
  computeUpdatedMentor,
} from './data/mentor';
import { JOBS, JOB_DIFFICULTY_META, evaluateJobEligibility } from './data/jobs';
import { UNITS } from './data/curriculum';
import {
  HOME_ITEMS,
  WIFE_STATES,
  EXPRESSION_IMAGES,
  getLinesForMood,
  pickVariant,
  resolveMoodKey,
  buildHomeTelemetry,
  applyDailyDecay,
  applyHomeItemTransaction,
  creditFunds,
} from './data/companion';

const STORAGE_KEY = 'ricecup_home_v6';
const NEUTRAL_USER_TOKEN = 'cariño';
const TYPEWRITER_MS = 34;
const HOLD_AFTER_TYPING_MS = 15000;
const CROSSFADE_MS = 650;
const WIFE_FALLBACK_IMAGE = '/wife/happy.webp';
const MAX_PENDING_REACTIONS = 6;

const PARAM_META = {
  security: { icon: Shield, barClass: 'bg-[#6F8F72]', badgeClass: 'text-[#4F6E52] bg-[#EEF4EE] border-[#CFE0CF]' },
  affection: { icon: Heart, barClass: 'bg-[#C97D6E]', badgeClass: 'text-[#B36255] bg-[#FBF0EE] border-[#EED2CD]' },
  hunger: { icon: Utensils, barClass: 'bg-[#D4A159]', badgeClass: 'text-[#9A6B2F] bg-[#FAF2E6] border-[#EAD8BE]' },
  health: { icon: Activity, barClass: 'bg-[#7A9C88]', badgeClass: 'text-[#466855] bg-[#EDF3EF] border-[#C6D8CE]' },
};

const INTRO_SCENES = [
  {
    image: '/wife/worried.webp',
    tag: 'Prólogo · 1/3',
    title: 'Empezar desde cero',
    text: 'El dinero apenas alcanza y la habitación se enfría por las noches. No tienes influencias ni suerte de sobra, pero entiendes cómo piensan las máquinas… y tienes a alguien que camina a tu lado.',
  },
  {
    image: '/wife/happy.webp',
    tag: 'Prólogo · 2/3',
    title: 'Una promesa simple',
    text: 'Cada lección que domines te dará sustento para el alquiler, la comida y su tranquilidad. No se trata de acumular puntos: se trata de construir un hogar donde pueda dormir sin miedo.',
  },
  {
    image: '/wife/shy.webp',
    tag: 'Prólogo · 3/3',
    title: 'Antes de empezar',
    text: '“Prometo cuidarte mientras estudias, y celebrar cada pequeño paso contigo. No hacen falta nombres: este refugio es nuestro.”',
  },
];

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function getNowStamp() {
  return new Date().toISOString().slice(0, 16).replace('T', ' ');
}

function createInitialTelemetry() {
  return {
    attempts: 0,
    firstTryCorrect: 0,
    retriesResolved: 0,
    jobPayouts: [],
  };
}

function createInitialState() {
  return {
    onboarded: false,
    userName: '',
    wifeName: '',
    xp: 0,
    streak: 1,
    mentorBuffActive: false,
    completedLessons: [],
    completedJobs: [],
    telemetry: createInitialTelemetry(),
    mentor: createInitialMentorState(),
    home: {
      funds: 30,
      rentDueDays: 7,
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
      ledger: [],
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
        ...createInitialState(),
        ...parsed,
        userName: '',
        wifeName: '',
        mentorBuffActive: Boolean(parsed.mentorBuffActive),
        completedJobs: Array.isArray(parsed.completedJobs) ? parsed.completedJobs : [],
        telemetry: { ...createInitialTelemetry(), ...(parsed.telemetry || {}) },
        mentor: { ...createInitialMentorState(), ...(parsed.mentor || {}) },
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

function normalizeExercises(item) {
  if (Array.isArray(item.exercises) && item.exercises.length > 0) {
    return item.exercises.map((ex, i) => ({
      id: ex.id || `${item.id}-ex-${i}`,
      kind: ex.kind || 'single',
      question: ex.question,
      options: ex.options,
      correct: ex.correct,
      explanation: ex.explanation || 'Revisa los fundamentos de la tarjeta teórica para asegurar el concepto.',
    }));
  }
  if (item.quiz) {
    return [
      {
        id: `${item.id}-ex-0`,
        kind: 'single',
        question: item.quiz.question,
        options: item.quiz.options,
        correct: item.quiz.correct,
        explanation: item.quiz.explanation || 'Concepto clave de la lección actual.',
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

function getItemDeltas(item) {
  const deltas = [];
  if (item.resetsRent) deltas.push({ label: 'Alquiler 7d', cls: 'bg-[#EEF4EE] text-[#4F6E52] border-[#CFE0CF]' });
  if (item.effect?.hunger) deltas.push({ label: `+${item.effect.hunger} Saciedad`, cls: 'bg-[#FAF2E6] text-[#9A6B2F] border-[#EAD8BE]' });
  if (item.effect?.health) deltas.push({ label: `+${item.effect.health} Salud`, cls: 'bg-[#EDF3EF] text-[#466855] border-[#C6D8CE]' });
  if (item.effect?.security) deltas.push({ label: `+${item.effect.security} Seguridad`, cls: 'bg-[#EEF4EE] text-[#4F6E52] border-[#CFE0CF]' });
  if (item.effect?.affection) deltas.push({ label: `+${item.effect.affection} Afecto`, cls: 'bg-[#FBF0EE] text-[#B36255] border-[#EED2CD]' });
  return deltas;
}

function buildReactionSnapshot(item, completedCount = 0) {
  const reactionMoodKey = item.reactionMood || 'shy';
  const cfg = WIFE_STATES[reactionMoodKey] || WIFE_STATES.safe;
  const seed = Math.floor(Math.random() * 100) + completedCount;
  const variant = pickVariant(
    cfg,
    NEUTRAL_USER_TOKEN,
    seed,
    item.reactionLines || [],
    reactionMoodKey
  );

  return {
    key: reactionMoodKey,
    ...cfg,
    expression: variant.expression,
    image: variant.image,
    line: variant.line,
  };
}

export default function App() {
  const [data, setData] = useState(loadState);
  const [tab, setTab] = useState('wife');
  const [homeFilter, setHomeFilter] = useState('all'); // all | urgent | pantry
  const [jobFilter, setJobFilter] = useState('all'); // all | ready | easy | medium | hard
  const [showMentorModal, setShowMentorModal] = useState(false);
  const [financeNotice, setFinanceNotice] = useState('');
  const [introIdx, setIntroIdx] = useState(0);
  const [importMsg, setImportMsg] = useState('');
  const [imgError, setImgError] = useState(false);
  const [fallbackUsed, setFallbackUsed] = useState(false);
  const [ambientTick, setAmbientTick] = useState(0);
  const [copiedPromptId, setCopiedPromptId] = useState(null);
  const fileInputRef = useRef(null);

  const [pendingReactions, setPendingReactions] = useState([]);
  const [tempReaction, setTempReaction] = useState(null);
  const reactionTimerRef = useRef(null);
  const noticeTimerRef = useRef(null);

  const [typedChars, setTypedChars] = useState(0);
  const [typingDone, setTypingDone] = useState(false);
  const [lineFadeKey, setLineFadeKey] = useState(0);

  const [prevPortraitSrc, setPrevPortraitSrc] = useState(null);
  const [crossfadeActive, setCrossfadeActive] = useState(false);
  const prevPortraitRef = useRef(null);
  const crossfadeTimerRef = useRef(null);

  const [activeLesson, setActiveLesson] = useState(null);
  const [lessonPhase, setLessonPhase] = useState('learn');
  const [slideIdx, setSlideIdx] = useState(0);
  const [queue, setQueue] = useState([]);
  const [totalInitialExercises, setTotalInitialExercises] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [retriedResolved, setRetriedResolved] = useState(0);
  const [pickedSingle, setPickedSingle] = useState(null);
  const [pickedMulti, setPickedMulti] = useState([]);
  const [checked, setChecked] = useState(false);
  const [lastWasCorrect, setLastWasCorrect] = useState(false);
  const [lastLoot, setLastLoot] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...data, userName: '', wifeName: '' }));
    } catch {
      // ignore storage errors
    }
  }, [data]);

  useEffect(() => {
    return () => {
      if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
      if (crossfadeTimerRef.current) clearTimeout(crossfadeTimerRef.current);
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    };
  }, []);

  const showFinanceNotice = (msg) => {
    setFinanceNotice(msg);
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setFinanceNotice(''), 3400);
  };

  const companionLabel = 'Esposa';
  const completedLessons = data.completedLessons || [];
  const completedJobs = data.completedJobs || [];
  const mentorState = data.mentor || createInitialMentorState();
  const mentorFeedback = getMentorFeedback(mentorState, completedLessons.length);

  const homeTelemetry = useMemo(
    () => buildHomeTelemetry(data.home, completedLessons.length),
    [data.home, completedLessons.length]
  );

  const moodKey = resolveMoodKey(data.home, completedLessons.length);
  const moodCfg = WIFE_STATES[moodKey] || WIFE_STATES.safe;

  const moodPool = useMemo(() => {
    const combined = getLinesForMood(moodKey, moodCfg.lines || []);
    return combined.length > 0
      ? combined
      : [{ text: 'Estoy contigo, {user}.', expression: 'tender_devoted' }];
  }, [moodKey, moodCfg]);

  const baseWifeMood = useMemo(() => {
    const idx = Math.abs(ambientTick) % moodPool.length;
    const variant = pickVariant(moodCfg, NEUTRAL_USER_TOKEN, idx, moodPool, moodKey);
    return {
      key: moodKey,
      ...moodCfg,
      expression: variant.expression,
      image: variant.image,
      line: variant.line,
    };
  }, [moodKey, moodCfg, moodPool, ambientTick]);

  const activeMood = tempReaction || baseWifeMood;
  const fullLine = activeMood.line || '';

  const portraitSrc = fallbackUsed
    ? WIFE_FALLBACK_IMAGE
    : EXPRESSION_IMAGES[activeMood.expression] || activeMood.image || WIFE_FALLBACK_IMAGE;

  useEffect(() => {
    setImgError(false);
    setFallbackUsed(false);
  }, [activeMood.expression, activeMood.image]);

  useEffect(() => {
    const currentPrev = prevPortraitRef.current;
    if (currentPrev && currentPrev !== portraitSrc) {
      setPrevPortraitSrc(currentPrev);
      setCrossfadeActive(false);

      const raf = requestAnimationFrame(() => {
        setCrossfadeActive(true);
      });

      if (crossfadeTimerRef.current) clearTimeout(crossfadeTimerRef.current);
      crossfadeTimerRef.current = setTimeout(() => {
        setPrevPortraitSrc(null);
        setCrossfadeActive(false);
      }, CROSSFADE_MS + 80);

      prevPortraitRef.current = portraitSrc;
      return () => cancelAnimationFrame(raf);
    }

    prevPortraitRef.current = portraitSrc;
    return undefined;
  }, [portraitSrc]);

  useEffect(() => {
    setTypedChars(0);
    setTypingDone(false);
    setLineFadeKey((k) => k + 1);

    if (!fullLine) {
      setTypingDone(true);
      return undefined;
    }

    const interval = setInterval(() => {
      setTypedChars((prev) => {
        if (prev + 1 >= fullLine.length) {
          clearInterval(interval);
          setTypingDone(true);
          return fullLine.length;
        }
        return prev + 1;
      });
    }, TYPEWRITER_MS);

    return () => clearInterval(interval);
  }, [fullLine, activeMood.expression]);

  useEffect(() => {
    if (tab !== 'wife' || activeLesson || pendingReactions.length === 0) {
      return undefined;
    }

    const [nextReaction, ...rest] = pendingReactions;
    setPendingReactions(rest);
    setTempReaction(nextReaction);

    if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
    reactionTimerRef.current = setTimeout(() => {
      setTempReaction(null);
    }, HOLD_AFTER_TYPING_MS + 4500);

    return undefined;
  }, [tab, activeLesson, pendingReactions]);

  useEffect(() => {
    if (tab !== 'wife' || activeLesson || tempReaction || pendingReactions.length > 0 || !typingDone) {
      return undefined;
    }

    const timer = setTimeout(() => {
      setAmbientTick((t) => t + 1);
    }, HOLD_AFTER_TYPING_MS);

    return () => clearTimeout(timer);
  }, [tab, activeLesson, tempReaction, pendingReactions.length, typingDone]);

  const allLessonIds = UNITS.flatMap((u) => u.lessons.map((l) => l.id));
  const totalLessons = allLessonIds.length;
  const overallProgress = totalLessons
    ? Math.round((completedLessons.length / totalLessons) * 100)
    : 0;

  const stats = data.home.stats;
  const isWifeTab = tab === 'wife';
  const isHomeTab = tab === 'home';

  const isLessonUnlocked = (lessonId) => {
    const idx = allLessonIds.indexOf(lessonId);
    if (idx <= 0) return true;
    return completedLessons.includes(allLessonIds[idx - 1]);
  };

  const enqueueReaction = (item) => {
    const snapshot = buildReactionSnapshot(item, completedLessons.length);
    if (tab === 'wife' && !activeLesson) {
      setTempReaction(snapshot);
      if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
      reactionTimerRef.current = setTimeout(() => {
        setTempReaction(null);
      }, HOLD_AFTER_TYPING_MS + 4500);
      return;
    }

    setPendingReactions((prev) => [...prev, snapshot].slice(-MAX_PENDING_REACTIONS));
  };

  const applyItemEffect = (item, usedFromInventory = false) => {
    const stamp = getNowStamp();
    const preview = applyHomeItemTransaction(data.home, item, usedFromInventory, stamp);

    if (!preview.ok) {
      if (preview.reason === 'insufficient_funds') {
        showFinanceNotice(`Fondos insuficientes: te faltan $${preview.missing} para ${item.name}.`);
      } else if (preview.reason === 'empty_inventory') {
        showFinanceNotice(`No quedan unidades de ${item.name} en la despensa.`);
      }
      return;
    }

    const eventMsg = item.resetsRent
      ? `Pagaste ${item.name} (-$${preview.spent}). Alquiler cubierto por 7 días.`
      : usedFromInventory
      ? `Usaste ${item.name} de la despensa.`
      : item.id === 'medicina'
      ? `Compraste y diste ${item.name} (-$${preview.spent}).`
      : `Compraste y aplicaste ${item.name} (-$${preview.spent}).`;

    setData((prev) => {
      const next = applyHomeItemTransaction(prev.home, item, usedFromInventory, stamp);
      if (!next.ok) return prev;
      return {
        ...prev,
        home: {
          ...next.home,
          lastEvent: eventMsg,
        },
      };
    });

    showFinanceNotice(
      usedFromInventory
        ? `Usaste ${item.name} · Esposa tiene una reacción pendiente.`
        : `Compraste ${item.name} (-$${preview.spent}) · Esposa tiene una reacción pendiente.`
    );
    enqueueReaction(item);
  };

  const startLesson = (lesson) => {
    const slides = normalizeSlides(lesson);
    const exs = normalizeExercises(lesson);
    setActiveLesson({
      ...lesson,
      mode: 'lesson',
      payout: lesson.type === 'chest' ? 40 : 25,
      _slides: slides,
    });
    setSlideIdx(0);
    setQueue(exs);
    setTotalInitialExercises(exs.length);
    setAnsweredCount(0);
    setMistakes(0);
    setRetriedResolved(0);
    setPickedSingle(null);
    setPickedMulti([]);
    setChecked(false);
    setLastWasCorrect(false);
    setLastLoot(null);
    setLessonPhase(slides.length > 0 ? 'learn' : 'quiz');
  };

  const startJob = (job) => {
    const exs = normalizeExercises(job);
    const alreadyDone = completedJobs.includes(job.id);
    const payout = alreadyDone ? job.repeatPay ?? Math.round(job.pay * 0.4) : job.pay;

    setActiveLesson({
      ...job,
      mode: 'job',
      payout,
      isRepeat: alreadyDone,
      _slides: [],
    });
    setSlideIdx(0);
    setQueue(exs);
    setTotalInitialExercises(exs.length);
    setAnsweredCount(0);
    setMistakes(0);
    setRetriedResolved(0);
    setPickedSingle(null);
    setPickedMulti([]);
    setChecked(false);
    setLastWasCorrect(false);
    setLastLoot(null);
    setLessonPhase('quiz');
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

    setData((prev) => {
      const t = { ...createInitialTelemetry(), ...(prev.telemetry || {}) };
      return {
        ...prev,
        telemetry: {
          ...t,
          attempts: t.attempts + 1,
          firstTryCorrect:
            right && !currentExercise.isRetry ? t.firstTryCorrect + 1 : t.firstTryCorrect,
        },
      };
    });
  };

  const handleNextExercise = () => {
    if (!currentExercise) return;
    const [, ...rest] = queue;

    if (lastWasCorrect) {
      const nextCount = answeredCount + 1;
      const resolvedRetry = currentExercise.isRetry ? retriedResolved + 1 : retriedResolved;
      setAnsweredCount(nextCount);
      setRetriedResolved(resolvedRetry);

      if (rest.length === 0) {
        const stamp = getNowStamp();
        const lessonAccuracy =
          totalInitialExercises > 0
            ? Math.max(0, Math.round(((totalInitialExercises - mistakes) / totalInitialExercises) * 100))
            : 100;

        if (activeLesson.mode === 'job') {
          const payout = activeLesson.payout ?? activeLesson.pay ?? 20;
          setLastLoot({ cash: payout, item: null, mode: 'job' });

          setData((prev) => {
            const creditedHome = creditFunds(
              prev.home,
              payout,
              activeLesson.isRepeat
                ? `Trabajo (re-encargo): ${activeLesson.title}`
                : `Trabajo: ${activeLesson.title}`,
              stamp
            );
            const nextJobs = prev.completedJobs?.includes(activeLesson.id)
              ? prev.completedJobs
              : [...(prev.completedJobs || []), activeLesson.id];
            const t = { ...createInitialTelemetry(), ...(prev.telemetry || {}) };

            return {
              ...prev,
              xp: prev.xp + Math.round(payout * 1.5),
              completedJobs: nextJobs,
              telemetry: {
                ...t,
                retriesResolved: t.retriesResolved + resolvedRetry,
                jobPayouts: [
                  {
                    jobId: activeLesson.id,
                    title: activeLesson.title,
                    difficulty: activeLesson.difficulty || 'easy',
                    pay: payout,
                    mistakes,
                    at: stamp,
                  },
                  ...(t.jobPayouts || []),
                ].slice(0, 20),
              },
              mentor: computeUpdatedMentor(prev.mentor, {
                type: 'stimulus_mastered',
              }),
              home: {
                ...creditedHome,
                lastEvent: `Cobro freelance: +$${payout} por "${activeLesson.title}".`,
              },
            };
          });
          setLessonPhase('summary');
          return;
        }

        const cashEarned = activeLesson.type === 'chest' ? 40 : 25;
        const dropPool = ['comida', 'comida', 'regalo', 'medicina'];
        const droppedId = dropPool[Math.floor(Math.random() * dropPool.length)];
        const droppedItem = HOME_ITEMS.find((it) => it.id === droppedId);

        setLastLoot({ cash: cashEarned, item: droppedItem, mode: 'lesson' });

        if (!completedLessons.includes(activeLesson.id)) {
          setData((prev) => {
            const creditedHome = creditFunds(
              prev.home,
              cashEarned,
              `Lección: ${activeLesson.title}`,
              stamp
            );
            const xpEarned = prev.mentorBuffActive
              ? Math.round(activeLesson.xp * 1.2)
              : activeLesson.xp;
            const t = { ...createInitialTelemetry(), ...(prev.telemetry || {}) };

            return {
              ...prev,
              xp: prev.xp + xpEarned,
              mentorBuffActive: false,
              completedLessons: [...prev.completedLessons, activeLesson.id],
              telemetry: {
                ...t,
                retriesResolved: t.retriesResolved + resolvedRetry,
              },
              mentor: computeUpdatedMentor(prev.mentor, {
                type: 'lesson_complete',
                accuracy: lessonAccuracy,
                retriedCount: resolvedRetry,
              }),
              home: {
                ...creditedHome,
                inventory: {
                  ...creditedHome.inventory,
                  [droppedId]: (creditedHome.inventory[droppedId] || 0) + 1,
                },
                lastEvent: `Ganaste $${cashEarned} (+${xpEarned} XP) y conseguiste "${droppedItem.name}".`,
              },
            };
          });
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

  const handleCopyPrompt = (prompt) => {
    navigator.clipboard?.writeText(prompt.text);
    setCopiedPromptId(prompt.id);
    setData((prev) => ({
      ...prev,
      mentor: computeUpdatedMentor(prev.mentor, { type: 'prompt_copied' }),
    }));
    setTimeout(() => setCopiedPromptId(null), 2000);
  };

  const handleExportJson = () => {
    const payload = { ...data, userName: '', wifeName: '' };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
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
        if (parsed?.home?.stats) {
          setData({
            ...createInitialState(),
            ...parsed,
            userName: '',
            wifeName: '',
            mentorBuffActive: Boolean(parsed.mentorBuffActive),
            completedJobs: Array.isArray(parsed.completedJobs) ? parsed.completedJobs : [],
            telemetry: { ...createInitialTelemetry(), ...(parsed.telemetry || {}) },
            mentor: { ...createInitialMentorState(), ...(parsed.mentor || {}) },
            home: applyDailyDecay(parsed.home, getTodayStr()),
          });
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

  if (!data.onboarded) {
    const scene = INTRO_SCENES[introIdx] || INTRO_SCENES[0];
    const isLastScene = introIdx >= INTRO_SCENES.length - 1;

    return (
      <div className="h-dvh overflow-hidden bg-[#EDE6DA] text-[#3E362E] flex items-center justify-center p-0 sm:p-4">
        <div className="w-full max-w-md h-full sm:h-[740px] bg-[#F6F1E7] sm:border sm:border-[#DDD3C3] sm:rounded-[2.5rem] flex flex-col overflow-hidden shadow-xl">
          <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between border-b border-[#E6DDD0] bg-[#FFFCF7] shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-[#6F8F72] flex items-center justify-center text-[#FFFCF7] font-black text-xs shadow-sm">
                R
              </div>
              <span className="font-bold tracking-tight text-base text-[#3E362E]">RiceCup</span>
            </div>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#EFE8DB] text-[#6B6054] border border-[#DFD5C5]">
              {scene.tag}
            </span>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-4 py-4 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="w-full h-80 rounded-3xl overflow-hidden bg-[#E5DDD1] border border-[#DDD3C3] shadow-sm">
                <img
                  src={scene.image}
                  alt="Prólogo"
                  className="w-full h-full object-cover object-[50%_20%]"
                />
              </div>

              <div className="p-4 rounded-3xl bg-[#FFFCF7] border border-[#E6DDD0] space-y-2 shadow-sm">
                <h1 className="text-lg font-extrabold text-[#3E362E]">{scene.title}</h1>
                <p className="text-sm text-[#4D4339] leading-relaxed italic">{scene.text}</p>
              </div>
            </div>
          </div>

          <div className="p-3 border-t border-[#E6DDD0] bg-[#FFFCF7] shrink-0 flex gap-2">
            {introIdx > 0 && (
              <button
                onClick={() => setIntroIdx((s) => s - 1)}
                className="px-3.5 py-3 rounded-2xl bg-[#F6F1E7] border border-[#DDD3C3] text-[#52483E] font-bold text-sm"
              >
                <ChevronLeft size={18} />
              </button>
            )}
            {!isLastScene ? (
              <button
                onClick={() => setIntroIdx((s) => s + 1)}
                className="flex-1 py-3 rounded-2xl bg-[#6F8F72] text-[#FFFCF7] font-bold text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                Continuar <ChevronRight size={17} />
              </button>
            ) : (
              <button
                onClick={() => setData((p) => ({ ...p, onboarded: true, userName: '', wifeName: '' }))}
                className="flex-1 py-3 rounded-2xl bg-[#C97D6E] text-[#FFFCF7] font-bold text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                Entrar a nuestro hogar <Heart size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const accuracy =
    totalInitialExercises > 0
      ? Math.max(0, Math.round(((totalInitialExercises - mistakes) / totalInitialExercises) * 100))
      : 100;

  const hudChips = isWifeTab
    ? [
        { icon: Wallet, value: `$${homeTelemetry.funds}`, cls: 'bg-[#2A241F]/65 text-[#EAD09F] border-white/15' },
        { icon: Shield, value: `${stats.security}%`, cls: 'bg-[#2A241F]/65 text-[#B4D1B6] border-white/15' },
        { icon: Heart, value: `${stats.affection}%`, cls: 'bg-[#2A241F]/65 text-[#EAB2A6] border-white/15' },
        { icon: Utensils, value: `${stats.hunger}%`, cls: 'bg-[#2A241F]/65 text-[#E6C28E] border-white/15' },
        { icon: Activity, value: `${stats.health}%`, cls: 'bg-[#2A241F]/65 text-[#A7C8B7] border-white/15' },
      ]
    : [
        { icon: Wallet, value: `$${homeTelemetry.funds}`, cls: 'bg-[#FFFCF7]/90 text-[#9A6B2F] border-[#EAD8BE]' },
        { icon: Shield, value: `${stats.security}%`, cls: 'bg-[#EEF4EE]/90 text-[#4F6E52] border-[#CFE0CF]' },
        { icon: Heart, value: `${stats.affection}%`, cls: 'bg-[#FBF0EE]/90 text-[#B36255] border-[#EED2CD]' },
        { icon: Utensils, value: `${stats.hunger}%`, cls: 'bg-[#FAF2E6]/90 text-[#9A6B2F] border-[#EAD8BE]' },
        { icon: Activity, value: `${stats.health}%`, cls: 'bg-[#EDF3EF]/90 text-[#466855] border-[#C6D8CE]' },
      ];

  const filteredHomeItems = HOME_ITEMS.filter((item) => {
    const owned = data.home.inventory[item.id] || 0;
    if (homeFilter === 'pantry') return owned > 0;
    if (homeFilter === 'urgent') {
      return (
        (item.resetsRent && homeTelemetry.rentDueDays <= 2) ||
        (item.id === 'comida' && stats.hunger < 55) ||
        (item.id === 'medicina' && stats.health < 65) ||
        (item.id === 'ropa' && stats.security < 50)
      );
    }
    return true;
  });

  const evaluatedJobs = JOBS.map((job) => ({
    job,
    eligibility: evaluateJobEligibility(job, completedLessons),
    isDone: completedJobs.includes(job.id),
  }));

  const filteredJobs = evaluatedJobs.filter(({ job, eligibility }) => {
    if (jobFilter === 'ready') return eligibility.eligible;
    if (jobFilter === 'easy' || jobFilter === 'medium' || jobFilter === 'hard') {
      return job.difficulty === jobFilter;
    }
    return true;
  });

  const rentToneClass =
    homeTelemetry.rentDueDays <= 1
      ? 'bg-[#F9EDED] border-[#EACCCC] text-[#8F4343]'
      : homeTelemetry.rentDueDays <= 3
      ? 'bg-[#FAF2E6] border-[#EAD8BE] text-[#9A6B2F]'
      : 'bg-[#FFFCF7] border-[#E6DDD0] text-[#52483E]';

  const rentBarClass =
    homeTelemetry.rentDueDays <= 1
      ? 'bg-[#C96E6E]'
      : homeTelemetry.rentDueDays <= 3
      ? 'bg-[#D4A159]'
      : 'bg-[#6F8F72]';

  const breathDuration =
    activeMood.key === 'sick' || activeMood.key === 'sleepy' ? '8.5s' : '6.2s';

  const visibleLine = fullLine.slice(0, typedChars);

  return (
    <div className="h-dvh overflow-hidden bg-[#EDE6DA] text-[#3E362E] flex items-center justify-center p-0 sm:p-4">
      <style>{`
        @keyframes wifeBreathe {
          0%, 100% { transform: scale(1) translateY(0px); }
          50% { transform: scale(1.015) translateY(-2.5px); }
        }
        @keyframes lineSoftIn {
          from { opacity: 0.45; }
          to { opacity: 1; }
        }
        .wife-breath-layer {
          transform-origin: 50% 85%;
          animation: wifeBreathe var(--breath-dur, 6.2s) ease-in-out infinite;
          will-change: transform;
        }
        .line-soft-in {
          animation: lineSoftIn 260ms ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .wife-breath-layer,
          .line-soft-in { animation: none; }
        }
      `}</style>

      <div className="relative w-full max-w-md h-full sm:h-[760px] bg-[#F6F1E7] sm:border sm:border-[#DDD3C3] sm:rounded-[2.5rem] flex flex-col overflow-hidden shadow-xl">
        <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
          {!isWifeTab && (
            <header className="px-3.5 pt-3 pb-2.5 flex items-center justify-between border-b border-[#E6DDD0] bg-[#FFFCF7] shrink-0 gap-2">
              <button onClick={() => setTab('wife')} className="text-left min-w-0">
                <div className="font-bold text-sm leading-none truncate text-[#3E362E]">
                  {isHomeTab
                    ? 'Hogar'
                    : tab === 'jobs'
                    ? 'Trabajos'
                    : tab === 'route'
                    ? 'Academia'
                    : tab === 'career'
                    ? 'Carrera'
                    : companionLabel}
                </div>
                <div className={`text-[10px] font-semibold mt-1 ${activeMood.color}`}>
                  {activeMood.label}
                </div>
              </button>

              {isHomeTab ? (
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-bold bg-[#FAF2E6] text-[#9A6B2F] border-[#EAD8BE]">
                    <Wallet size={11} /> ${homeTelemetry.funds}
                  </div>
                  <div
                    className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-bold ${
                      homeTelemetry.rentDueDays <= 2
                        ? 'bg-[#F9EDED] text-[#8F4343] border-[#EACCCC]'
                        : 'bg-[#EEF4EE] text-[#4F6E52] border-[#CFE0CF]'
                    }`}
                  >
                    <CalendarDays size={11} /> {homeTelemetry.rentDueDays}d
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-1 flex-wrap justify-end">
                  {hudChips.map((chip, idx) => {
                    const Icon = chip.icon;
                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded-full border text-[10px] font-bold ${chip.cls}`}
                      >
                        <Icon size={10} /> {chip.value}
                      </div>
                    );
                  })}
                </div>
              )}
            </header>
          )}

          <main
            className={`flex-1 min-h-0 overflow-y-auto overflow-x-hidden ${
              isWifeTab ? 'p-0' : 'px-4 py-3.5 pb-24 sm:pb-6 space-y-4'
            }`}
          >
            {isWifeTab && (
              <div className="relative w-full h-full bg-[#2A241F] select-none overflow-hidden">
                {!imgError ? (
                  <div
                    className="wife-breath-layer absolute inset-0 w-full h-full"
                    style={{ '--breath-dur': breathDuration }}
                  >
                    {prevPortraitSrc && prevPortraitSrc !== portraitSrc && (
                      <img
                        src={prevPortraitSrc}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover object-[50%_18%]"
                      />
                    )}
                    <img
                      src={portraitSrc}
                      alt={companionLabel}
                      onError={() => {
                        if (!fallbackUsed && portraitSrc !== WIFE_FALLBACK_IMAGE) {
                          setFallbackUsed(true);
                        } else {
                          setImgError(true);
                        }
                      }}
                      style={{
                        transition: `opacity ${CROSSFADE_MS}ms ease-in-out`,
                        opacity:
                          prevPortraitSrc && prevPortraitSrc !== portraitSrc
                            ? crossfadeActive
                              ? 1
                              : 0
                            : 1,
                      }}
                      className="absolute inset-0 w-full h-full object-cover object-[50%_18%]"
                    />
                  </div>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-[#E6DDD0]/70 gap-2 p-6 text-center">
                    <Sparkles size={28} />
                    <span className="text-xs">No se pudo cargar la expresión actual.</span>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent" />

                <div className="absolute top-3 inset-x-3 z-10 flex items-start justify-between gap-2 pointer-events-none">
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2A241F]/65 backdrop-blur-md text-[#F6F1E7] text-xs font-bold border border-white/15 w-fit">
                      {companionLabel}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#2A241F]/55 backdrop-blur-md text-[#E6DDD0] text-[10px] font-semibold border border-white/10 w-fit">
                      {activeMood.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap justify-end gap-1 max-w-[66%]">
                    {hudChips.map((chip, idx) => {
                      const Icon = chip.icon;
                      return (
                        <div
                          key={idx}
                          className={`flex items-center gap-1 px-2 py-0.5 rounded-full backdrop-blur-md border text-[10px] font-bold shadow-sm ${chip.cls}`}
                        >
                          <Icon size={10} /> {chip.value}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                <div className="absolute inset-x-3.5 bottom-16 z-10 pointer-events-none">
                  <div
                    key={lineFadeKey}
                    className="line-soft-in p-3.5 rounded-2xl bg-[#2A241F]/65 backdrop-blur-md border border-white/15 text-[#F6F1E7] shadow-lg min-h-[4.25rem]"
                  >
                    <p className="text-[13px] leading-relaxed italic text-[#F6F1E7]">
                      {visibleLine}
                      {!typingDone && <span className="opacity-70">▍</span>}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {isHomeTab && (
              <div className="space-y-4">
                {financeNotice && (
                  <div className="px-3 py-2 rounded-2xl bg-[#EFE8DB] border border-[#DDD3C3] text-[11px] font-semibold text-[#3E362E]">
                    {financeNotice}
                  </div>
                )}

                <section className={`p-3.5 rounded-3xl border space-y-3 shadow-sm ${rentToneClass}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider opacity-75">
                        Alquiler y autonomía
                      </div>
                      <div className="text-sm font-extrabold">
                        {homeTelemetry.rentDueDays === 0
                          ? 'Alquiler vencido — seguridad en caída'
                          : `Vence en ${homeTelemetry.rentDueDays} ${
                              homeTelemetry.rentDueDays === 1 ? 'día' : 'días'
                            }`}
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-xl bg-black/5 shrink-0">
                      ${homeTelemetry.rentCost} / {homeTelemetry.rentCycleDays}d
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-black/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${rentBarClass}`}
                      style={{ width: `${homeTelemetry.rentCoveragePct}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-0.5">
                    <div className="p-2 rounded-2xl bg-[#FFFCF7]/75 border border-black/5">
                      <div className="text-[10px] text-[#7A6F63]">Autonomía</div>
                      <div className="text-xs font-black text-[#3E362E] font-mono">
                        ~{homeTelemetry.runwayDays}d
                      </div>
                    </div>
                    <div className="p-2 rounded-2xl bg-[#FFFCF7]/75 border border-black/5">
                      <div className="text-[10px] text-[#7A6F63]">Reserva alquiler</div>
                      <div
                        className={`text-xs font-black font-mono ${
                          homeTelemetry.rentDeficit === 0 ? 'text-[#4F6E52]' : 'text-[#8F4343]'
                        }`}
                      >
                        ${homeTelemetry.rentReserve}/${homeTelemetry.rentCost}
                      </div>
                    </div>
                    <div className="p-2 rounded-2xl bg-[#FFFCF7]/75 border border-black/5">
                      <div className="text-[10px] text-[#7A6F63]">Caja libre</div>
                      <div className="text-xs font-black text-[#3E362E] font-mono">
                        ${homeTelemetry.freeCash}
                      </div>
                    </div>
                  </div>

                  <div className="text-[11px] leading-relaxed bg-[#FFFCF7]/75 border border-black/5 rounded-2xl p-2.5 text-[#4A4138]">
                    <span className="font-bold">Motivo de ánimo actual:</span>{' '}
                    {homeTelemetry.driverReason}
                    {data.home.lastEvent && (
                      <div className="text-[10px] text-[#7A6F63] mt-1 italic">
                        Último evento: {data.home.lastEvent}
                      </div>
                    )}
                  </div>
                </section>

                <section className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <h2 className="text-xs font-bold text-[#3E362E]">Detalle de parámetros</h2>
                    {homeTelemetry.alerts.length > 0 ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F9EDED] text-[#8F4343] border border-[#EACCCC]">
                        {homeTelemetry.alerts.length} crítico{homeTelemetry.alerts.length > 1 ? 's' : ''}
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold text-[#4F6E52]">Todo bajo control</span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {homeTelemetry.paramDetails.map((param) => {
                      const meta = PARAM_META[param.key] || PARAM_META.security;
                      const Icon = meta.icon;
                      return (
                        <div
                          key={param.key}
                          className={`p-3 rounded-2xl border space-y-2 shadow-sm ${
                            param.isCritical
                              ? 'bg-[#F9EDED] border-[#EACCCC]'
                              : 'bg-[#FFFCF7] border-[#E6DDD0]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className={`w-7 h-7 rounded-xl border flex items-center justify-center ${meta.badgeClass}`}
                              >
                                <Icon size={14} />
                              </span>
                              <div>
                                <div className="text-xs font-bold text-[#3E362E] leading-none">
                                  {param.label}
                                </div>
                                <div className="text-[10px] text-[#7A6F63] mt-0.5">
                                  Umbral crítico: {'<'}{param.threshold}%
                                </div>
                              </div>
                            </div>

                            <div className="text-right">
                              <div className="text-sm font-black font-mono text-[#3E362E] leading-none">
                                {param.value}%
                              </div>
                              <div className="text-[10px] text-[#8F4343] font-mono inline-flex items-center gap-0.5 mt-0.5">
                                <TrendingDown size={10} /> -{param.dailyDecay}/día
                              </div>
                            </div>
                          </div>

                          <div className="w-full h-1.5 rounded-full bg-[#EFE8DB] overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                param.isCritical ? 'bg-[#C96E6E]' : meta.barClass
                              }`}
                              style={{ width: `${param.value}%` }}
                            />
                          </div>

                          <div className="text-[10px] text-[#6B6054]">{param.note}</div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 px-1">
                    <h2 className="text-xs font-bold text-[#3E362E]">Cuidar del hogar</h2>
                    <div className="flex items-center gap-1 bg-[#EFE8DB] p-0.5 rounded-xl border border-[#DDD3C3]">
                      {[
                        { id: 'all', label: 'Todos' },
                        { id: 'urgent', label: 'Urgentes' },
                        { id: 'pantry', label: `Despensa (${homeTelemetry.inventoryCount})` },
                      ].map((f) => (
                        <button
                          key={f.id}
                          onClick={() => setHomeFilter(f.id)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                            homeFilter === f.id
                              ? 'bg-[#FFFCF7] text-[#3E362E] shadow-sm'
                              : 'text-[#7A6F63]'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {filteredHomeItems.length === 0 ? (
                    <div className="p-4 rounded-2xl bg-[#FFFCF7] border border-dashed border-[#DDD3C3] text-center text-xs text-[#7A6F63] flex flex-col items-center gap-1.5">
                      <Package size={18} />
                      <span>
                        {homeFilter === 'pantry'
                          ? 'No tienes ítems guardados en la despensa.'
                          : 'No hay urgencias activas en este momento.'}
                      </span>
                    </div>
                  ) : (
                    filteredHomeItems.map((item) => {
                      const owned = data.home.inventory[item.id] || 0;
                      const canAfford = homeTelemetry.funds >= item.cost;
                      const missing = Math.max(0, item.cost - homeTelemetry.funds);
                      const deltas = getItemDeltas(item);

                      return (
                        <div
                          key={item.id}
                          className="p-3 rounded-2xl bg-[#FFFCF7] border border-[#E6DDD0] space-y-2 shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-bold text-[#3E362E] flex items-center gap-1.5">
                                <span>{item.name}</span>
                                {owned > 0 && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-[#EEF4EE] text-[#4F6E52] border border-[#CFE0CF] font-mono">
                                    x{owned}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-[#7A6F63] mt-0.5">{item.desc}</div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              {owned > 0 && (
                                <button
                                  onClick={() => applyItemEffect(item, true)}
                                  className="px-2.5 py-1.5 rounded-xl bg-[#6F8F72] text-[#FFFCF7] text-[11px] font-bold"
                                >
                                  Usar
                                </button>
                              )}
                              <button
                                disabled={!canAfford}
                                onClick={() => applyItemEffect(item, false)}
                                className="px-2.5 py-1.5 rounded-xl bg-[#C97D6E] disabled:bg-[#E6DDD0] disabled:text-[#9A8E82] text-[#FFFCF7] text-[11px] font-bold"
                              >
                                ${item.cost}
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-2 flex-wrap pt-0.5">
                            <div className="flex items-center gap-1 flex-wrap">
                              {deltas.map((d) => (
                                <span
                                  key={d.label}
                                  className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md border ${d.cls}`}
                                >
                                  {d.label}
                                </span>
                              ))}
                            </div>
                            <span
                              className={`text-[10px] font-mono font-semibold ${
                                canAfford ? 'text-[#4F6E52]' : 'text-[#8F4343]'
                              }`}
                            >
                              {canAfford ? 'Disponible' : `Falta $${missing}`}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </section>

                <section className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <h2 className="text-xs font-bold text-[#3E362E] flex items-center gap-1.5">
                      <Receipt size={13} /> Libro de movimientos
                    </h2>
                    <span className="text-[10px] font-mono text-[#7A6F63]">
                      +${homeTelemetry.totalIncome} / -${homeTelemetry.totalExpense}
                    </span>
                  </div>

                  {homeTelemetry.ledger.length === 0 ? (
                    <div className="p-3 rounded-2xl bg-[#FFFCF7] border border-[#E6DDD0] text-[11px] text-[#7A6F63]">
                      Sin movimientos registrados aún. Completa una lección o un trabajo.
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-[#FFFCF7] border border-[#E6DDD0] divide-y divide-[#EDE6DA] overflow-hidden">
                      {homeTelemetry.ledger.slice(0, 6).map((entry) => (
                        <div
                          key={entry.id}
                          className="px-3 py-2 flex items-center justify-between gap-2 text-[11px]"
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-[#3E362E] truncate">
                              {entry.label}
                            </div>
                            <div className="text-[10px] text-[#7A6F63] font-mono">{entry.at}</div>
                          </div>
                          <div className="text-right shrink-0 font-mono">
                            <div
                              className={`font-bold ${
                                entry.type === 'income'
                                  ? 'text-[#4F6E52]'
                                  : entry.type === 'expense'
                                  ? 'text-[#8F4343]'
                                  : 'text-[#6B6054]'
                              }`}
                            >
                              {entry.type === 'income'
                                ? `+$${entry.amount}`
                                : entry.type === 'expense'
                                ? `-$${entry.amount}`
                                : 'stock'}
                            </div>
                            <div className="text-[10px] text-[#7A6F63]">
                              saldo ${entry.balanceAfter}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="space-y-2 pt-2 border-t border-[#E6DDD0]">
                  <div className="text-[11px] font-bold text-[#7A6F63] px-1">
                    Respaldo de partida
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handleExportJson}
                      className="py-2.5 rounded-xl bg-[#FFFCF7] border border-[#E6DDD0] text-[#52483E] text-xs font-semibold flex items-center justify-center gap-1.5"
                    >
                      <Download size={14} /> Exportar JSON
                    </button>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="py-2.5 rounded-xl bg-[#FFFCF7] border border-[#E6DDD0] text-[#52483E] text-xs font-semibold flex items-center justify-center gap-1.5"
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
                    <div className="text-center text-[11px] text-[#4F6E52]">{importMsg}</div>
                  )}
                </section>
              </div>
            )}

            {tab === 'route' && (
              <>
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs text-[#7A6F63]">
                    {completedLessons.length} de {totalLessons} lecciones ({overallProgress}%)
                  </span>
                  <span className="text-[11px] text-[#9A6B2F] flex items-center gap-1 font-bold">
                    <Flame size={12} /> Racha {data.streak}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-[#FFFCF7] border border-[#E6DDD0] shadow-sm space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#EFE8DB] border border-[#DDD3C3] flex items-center justify-center text-lg shrink-0">
                        {MENTOR.emoji}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-[#3E362E] leading-none">
                          Potenciador de Mentor
                        </div>
                        <div className="text-[10px] text-[#7A6F63] mt-0.5 truncate">
                          {data.mentorBuffActive
                            ? 'Activo: +20% XP en la próxima lección'
                            : 'Actívalo antes de estudiar o abre prompts'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => setShowMentorModal(true)}
                        className="px-2.5 py-1.5 rounded-xl bg-[#EFE8DB] border border-[#DDD3C3] text-[10px] font-bold text-[#3E362E]"
                      >
                        Prompts
                      </button>
                      <button
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            mentorBuffActive: !prev.mentorBuffActive,
                          }))
                        }
                        className={`px-2.5 py-1.5 rounded-xl text-[10px] font-bold flex items-center gap-1 transition ${
                          data.mentorBuffActive
                            ? 'bg-[#6F8F72] text-[#FFFCF7]'
                            : 'bg-[#FAF2E6] text-[#9A6B2F] border border-[#EAD8BE]'
                        }`}
                      >
                        <Zap size={11} />
                        {data.mentorBuffActive ? 'Activo' : '+20% XP'}
                      </button>
                    </div>
                  </div>
                </div>

                {UNITS.map((unit) => {
                  const unitDoneCount = unit.lessons.filter((l) =>
                    completedLessons.includes(l.id)
                  ).length;
                  const unitPercent = Math.round((unitDoneCount / unit.lessons.length) * 100);

                  return (
                    <section key={unit.id} className="space-y-4">
                      <div className="p-3.5 rounded-2xl bg-[#6F8F72] shadow-sm flex items-center justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] font-black tracking-widest uppercase text-[#EBF2EC]">
                            {unit.number} · {unitPercent}%
                          </div>
                          <h2 className="text-base font-extrabold text-[#FFFCF7] leading-tight mt-0.5">
                            {unit.title}
                          </h2>
                          <div className="text-[11px] text-[#EBF2EC] mt-0.5 truncate">
                            {unit.subtitle}
                          </div>
                        </div>
                        <div className="w-10 h-10 rounded-2xl bg-[#FFFCF7]/20 flex items-center justify-center text-xl shrink-0">
                          {MENTOR.emoji}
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
                                onClick={() => startLesson(lesson)}
                                className={`relative w-14 h-14 rounded-full flex items-center justify-center border-b-4 transition active:translate-y-1 ${
                                  isDone
                                    ? 'bg-[#6F8F72] border-[#526D54] text-[#FFFCF7]'
                                    : isActive
                                    ? isChest
                                      ? 'bg-[#D9A760] border-[#B38340] text-[#FFFCF7] ring-4 ring-[#EAD8BE]'
                                      : 'bg-[#C97D6E] border-[#A35D50] text-[#FFFCF7] ring-4 ring-[#EED2CD]'
                                    : 'bg-[#E6DDD0] border-[#CFC4B4] text-[#9A8E82] cursor-not-allowed'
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
                                  unlocked ? 'text-[#4A4138]' : 'text-[#9A8E82]'
                                }`}
                              >
                                {lesson.objectiveCode && (
                                  <span className="text-[10px] text-[#6F8F72] font-mono mr-1">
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

            {tab === 'jobs' && (
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2 px-1">
                  <span className="text-xs text-[#7A6F63]">
                    {completedJobs.length} / {JOBS.length} encargos cobrados
                  </span>
                  <div className="flex items-center gap-1 bg-[#EFE8DB] p-0.5 rounded-xl border border-[#DDD3C3] overflow-x-auto">
                    {[
                      { id: 'all', label: 'Todos' },
                      { id: 'ready', label: 'Listos' },
                      { id: 'easy', label: 'Fácil' },
                      { id: 'medium', label: 'Med' },
                      { id: 'hard', label: 'Hard' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setJobFilter(f.id)}
                        className={`px-2 py-1 rounded-lg text-[10px] font-bold transition shrink-0 ${
                          jobFilter === f.id
                            ? 'bg-[#FFFCF7] text-[#3E362E] shadow-sm'
                            : 'text-[#7A6F63]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredJobs.map(({ job, eligibility, isDone }) => {
                  const diff = JOB_DIFFICULTY_META[job.difficulty] || JOB_DIFFICULTY_META.easy;
                  const payout = isDone ? job.repeatPay ?? Math.round(job.pay * 0.4) : job.pay;

                  return (
                    <div
                      key={job.id}
                      className="p-3.5 rounded-3xl bg-[#FFFCF7] border border-[#E6DDD0] space-y-2.5 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${diff.badgeClass}`}
                            >
                              {diff.label}
                            </span>
                            {isDone && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EFE8DB] text-[#6B6054] border border-[#DDD3C3]">
                                Entregado
                              </span>
                            )}
                          </div>
                          <h3 className="text-sm font-extrabold text-[#3E362E] mt-1">
                            {job.title}
                          </h3>
                          <div className="text-[11px] text-[#7A6F63]">Cliente: {job.client}</div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="text-sm font-black font-mono text-[#4F6E52]">
                            +${payout}
                          </div>
                          {isDone && (
                            <div className="text-[10px] text-[#7A6F63] font-mono">re-encargo</div>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-[#4A4138] leading-relaxed">{job.brief}</p>

                      <div className="space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#7A6F63]">
                          Conocimientos requeridos
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {eligibility.unitStatuses.map((u) => (
                            <span
                              key={u.unitId}
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                                u.isMet
                                  ? 'bg-[#EEF4EE] text-[#4F6E52] border-[#CFE0CF]'
                                  : 'bg-[#FAF2E6] text-[#9A6B2F] border-[#EAD8BE]'
                              }`}
                            >
                              {u.isMet ? '✓' : '!'} {u.title} ({u.doneCount}/{u.totalCount})
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        disabled={!eligibility.eligible}
                        onClick={() => startJob(job)}
                        className="w-full py-2.5 rounded-2xl bg-[#6F8F72] disabled:bg-[#E6DDD0] disabled:text-[#9A8E82] text-[#FFFCF7] text-xs font-bold transition"
                      >
                        {eligibility.eligible
                          ? isDone
                            ? `Tomar de nuevo (+$${payout})`
                            : `Aceptar encargo (+$${payout})`
                          : `Completa ${eligibility.missingUnits.length} unidad(es) en Academia`}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {tab === 'career' && (() => {
              const t = { ...createInitialTelemetry(), ...(data.telemetry || {}) };
              const firstTryRate =
                t.attempts > 0 ? Math.round((t.firstTryCorrect / t.attempts) * 100) : 0;
              const reworkRate =
                t.attempts > 0
                  ? Math.round(((t.attempts - t.firstTryCorrect) / t.attempts) * 100)
                  : 0;
              const totalJobEarnings = (t.jobPayouts || []).reduce((acc, j) => acc + j.pay, 0);
              const avgJobPay =
                (t.jobPayouts || []).length > 0
                  ? Math.round(totalJobEarnings / t.jobPayouts.length)
                  : 0;

              return (
                <div className="space-y-4">
                  <section className="p-4 rounded-3xl bg-[#FFFCF7] border border-[#E6DDD0] space-y-3 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#7A6F63]">
                          Telemetría operativa
                        </div>
                        <h2 className="text-base font-extrabold text-[#3E362E]">
                          Efectividad profesional
                        </h2>
                      </div>
                      <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-xl bg-[#EEF4EE] text-[#4F6E52] border border-[#CFE0CF]">
                        {data.xp} XP
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-2xl bg-[#F6F1E7] border border-[#E6DDD0]">
                        <div className="text-[10px] text-[#7A6F63]">Acierto 1.er intento</div>
                        <div className="text-lg font-black font-mono text-[#4F6E52]">
                          {firstTryRate}%
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#F6F1E7] border border-[#E6DDD0]">
                        <div className="text-[10px] text-[#7A6F63]">Tasa de retrabajo</div>
                        <div
                          className={`text-lg font-black font-mono ${
                            reworkRate <= 20 ? 'text-[#4F6E52]' : 'text-[#9A6B2F]'
                          }`}
                        >
                          {reworkRate}%
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#F6F1E7] border border-[#E6DDD0]">
                        <div className="text-[10px] text-[#7A6F63]">Encargos cobrados</div>
                        <div className="text-lg font-black font-mono text-[#3E362E]">
                          {completedJobs.length}/{JOBS.length}
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#F6F1E7] border border-[#E6DDD0]">
                        <div className="text-[10px] text-[#7A6F63]">Pago promedio</div>
                        <div className="text-lg font-black font-mono text-[#6F8F72]">
                          ${avgJobPay}
                        </div>
                      </div>
                    </div>

                    <div className="text-[11px] text-[#6B6054] flex items-center justify-between pt-1 border-t border-[#EDE6DA] font-mono">
                      <span>Intentos: {t.attempts}</span>
                      <span>Reintentos resueltos: {t.retriesResolved}</span>
                      <span>Autonomía: ~{homeTelemetry.runwayDays}d</span>
                    </div>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-xs font-bold text-[#3E362E] px-1">
                      Cobertura de Academia
                    </h3>
                    <div className="space-y-2">
                      {UNITS.map((u) => {
                        const total = u.lessons.length || 1;
                        const done = u.lessons.filter((l) => completedLessons.includes(l.id)).length;
                        const pct = Math.round((done / total) * 100);
                        return (
                          <div
                            key={u.id}
                            className="p-2.5 rounded-2xl bg-[#FFFCF7] border border-[#E6DDD0] space-y-1.5"
                          >
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-[#3E362E] truncate">
                                {u.number} · {u.title}
                              </span>
                              <span className="font-mono text-[#7A6F63] shrink-0">
                                {done}/{total} ({pct}%)
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-[#EFE8DB] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-[#6F8F72] transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-xs font-bold text-[#3E362E] px-1">
                      Historial de encargos cobrados
                    </h3>
                    {(t.jobPayouts || []).length === 0 ? (
                      <div className="p-3 rounded-2xl bg-[#FFFCF7] border border-[#E6DDD0] text-[11px] text-[#7A6F63]">
                        Aún no hay cobros registrados en esta sesión.
                      </div>
                    ) : (
                      <div className="rounded-2xl bg-[#FFFCF7] border border-[#E6DDD0] divide-y divide-[#EDE6DA] overflow-hidden">
                        {t.jobPayouts.slice(0, 8).map((jp, idx) => (
                          <div
                            key={`${jp.jobId}-${idx}`}
                            className="px-3 py-2 flex items-center justify-between gap-2 text-[11px]"
                          >
                            <div className="min-w-0">
                              <div className="font-semibold text-[#3E362E] truncate">
                                {jp.title}
                              </div>
                              <div className="text-[10px] text-[#7A6F63] font-mono">
                                {jp.at} · errores: {jp.mistakes}
                              </div>
                            </div>
                            <span className="font-mono font-bold text-[#4F6E52] shrink-0">
                              +${jp.pay}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                </div>
              );
            })()}
          </main>

          {showMentorModal && (
            <div className="absolute inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-3">
              <div className="w-full max-h-[82%] bg-[#F6F1E7] border border-[#DDD3C3] rounded-3xl overflow-hidden flex flex-col shadow-xl">
                <div className="px-4 py-3 bg-[#FFFCF7] border-b border-[#E6DDD0] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Brain size={15} className="text-[#6F8F72]" />
                    <span className="text-xs font-extrabold text-[#3E362E]">
                      Prompts Socráticos ({mentorFeedback.label})
                    </span>
                  </div>
                  <button
                    onClick={() => setShowMentorModal(false)}
                    className="p-1 rounded-lg text-[#7A6F63] hover:text-[#3E362E]"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="p-3.5 overflow-y-auto space-y-2.5">
                  {MENTOR.socraticPrompts.map((p) => {
                    const isCopied = copiedPromptId === p.id;
                    return (
                      <div
                        key={p.id}
                        className="p-3 rounded-2xl bg-[#FFFCF7] border border-[#E6DDD0] space-y-2"
                      >
                        <div className="text-xs font-bold flex items-center gap-1.5 text-[#3E362E]">
                          <Terminal size={13} className="text-[#6F8F72]" /> {p.title}
                        </div>
                        <p className="text-[11px] text-[#52483E] leading-relaxed bg-[#F6F1E7] p-2 rounded-xl border border-[#E6DDD0]">
                          {p.text}
                        </p>
                        <button
                          onClick={() => handleCopyPrompt(p)}
                          className={`w-full py-1.5 rounded-xl text-[11px] font-semibold border transition flex items-center justify-center gap-1.5 ${
                            isCopied
                              ? 'bg-[#EEF4EE] border-[#CFE0CF] text-[#4F6E52]'
                              : 'bg-[#EFE8DB] border-[#DDD3C3] text-[#3E362E]'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check size={13} /> Copiado
                            </>
                          ) : (
                            'Copiar prompt'
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeLesson && (
            <div className="absolute inset-0 bg-[#F6F1E7] z-30 flex flex-col p-3.5 overflow-hidden">
              <div className="flex items-center gap-2.5 mb-3 shrink-0">
                <button
                  onClick={() => setActiveLesson(null)}
                  className="p-1.5 rounded-xl bg-[#FFFCF7] border border-[#E6DDD0] text-[#7A6F63]"
                >
                  <XCircle size={19} />
                </button>
                <div className="flex-1 h-2 rounded-full bg-[#E6DDD0] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#6F8F72] transition-all duration-300"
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
                <span className="text-xs font-bold text-[#9A6B2F]">
                  +${activeLesson.payout ?? 25}
                </span>
              </div>

              {lessonPhase === 'learn' && activeLesson._slides[slideIdx] && (
                <div className="flex-1 flex flex-col min-h-0">
                  <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EEF4EE] text-[#4F6E52] border border-[#CFE0CF]">
                        <Lightbulb size={12} /> Fundamento {slideIdx + 1}/{activeLesson._slides.length}
                      </div>
                      {activeLesson.objectiveCode && (
                        <span className="text-[11px] font-mono text-[#7A6F63]">
                          Obj. {activeLesson.objectiveCode}
                        </span>
                      )}
                    </div>

                    <h2 className="text-lg font-extrabold leading-tight text-[#3E362E]">
                      {activeLesson._slides[slideIdx].heading}
                    </h2>

                    <p className="text-[13px] text-[#4A4138] leading-relaxed bg-[#FFFCF7] p-3 rounded-2xl border border-[#E6DDD0] whitespace-pre-line shadow-sm">
                      {activeLesson._slides[slideIdx].body}
                    </p>

                    {Array.isArray(activeLesson._slides[slideIdx].table) && (
                      <div className="overflow-x-auto rounded-2xl border border-[#E6DDD0] bg-[#FFFCF7]">
                        <table className="w-full text-left text-[11px]">
                          <thead>
                            <tr className="bg-[#EFE8DB] border-b border-[#DDD3C3] text-[#3E362E]">
                              {activeLesson._slides[slideIdx].table[0].map((head, hi) => (
                                <th key={hi} className="px-2.5 py-1.5 font-bold">
                                  {head}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EDE6DA]">
                            {activeLesson._slides[slideIdx].table.slice(1).map((row, ri) => (
                              <tr key={ri}>
                                {row.map((cell, ci) => (
                                  <td key={ci} className="px-2.5 py-1.5 text-[#52483E]">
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
                      <div className="p-3 rounded-2xl bg-[#EEF4EE] border border-[#CFE0CF] font-mono text-[11px] text-[#3C573F] whitespace-pre-line">
                        {activeLesson._slides[slideIdx].example}
                      </div>
                    )}
                  </div>

                  <div className="pt-2.5 flex gap-2 shrink-0">
                    {slideIdx > 0 && (
                      <button
                        onClick={() => setSlideIdx((s) => s - 1)}
                        className="px-3.5 py-3 rounded-2xl bg-[#FFFCF7] border border-[#DDD3C3] text-[#52483E] font-bold text-sm"
                      >
                        <ChevronLeft size={18} />
                      </button>
                    )}
                    {slideIdx < activeLesson._slides.length - 1 ? (
                      <button
                        onClick={() => setSlideIdx((s) => s + 1)}
                        className="flex-1 py-3 rounded-2xl bg-[#6F8F72] text-[#FFFCF7] font-bold text-sm flex items-center justify-center gap-1.5"
                      >
                        Siguiente tarjeta <ChevronRight size={17} />
                      </button>
                    ) : (
                      <button
                        onClick={() => setLessonPhase('quiz')}
                        className="flex-1 py-3 rounded-2xl bg-[#C97D6E] text-[#FFFCF7] font-bold text-sm flex items-center justify-center gap-1.5"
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
                            ? 'bg-[#F9EDED] text-[#A84E4E] border-[#EACCCC]'
                            : 'bg-[#FAF2E6] text-[#9A6B2F] border-[#EAD8BE]'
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
                      <span className="text-xs font-mono text-[#7A6F63]">
                        Restan: {queue.length}
                      </span>
                    </div>

                    <h2 className="text-sm font-bold leading-snug text-[#3E362E]">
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

                        let style = 'bg-[#FFFCF7] border-[#E6DDD0] text-[#4A4138]';
                        if (checked) {
                          if (isRightOption) {
                            style = 'bg-[#EEF4EE] border-[#6F8F72] text-[#3C573F]';
                          } else if (isSelected && !isRightOption) {
                            style = 'bg-[#F9EDED] border-[#C97D6E] text-[#8F4343]';
                          }
                        } else if (isSelected) {
                          style = 'bg-[#FAF4E8] border-[#C97D6E] text-[#3E362E]';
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
                            ? 'bg-[#EEF4EE] border-[#CFE0CF] text-[#3C573F]'
                            : 'bg-[#F9EDED] border-[#EACCCC] text-[#8F4343]'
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
                        className="w-full py-3 rounded-2xl bg-[#6F8F72] disabled:bg-[#DDD3C3] disabled:text-[#8C7F72] text-[#FFFCF7] font-bold text-sm"
                      >
                        Comprobar respuesta
                      </button>
                    ) : (
                      <button
                        onClick={handleNextExercise}
                        className={`w-full py-3 rounded-2xl font-bold text-sm text-[#FFFCF7] ${
                          lastWasCorrect ? 'bg-[#6F8F72]' : 'bg-[#C97D6E]'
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
                    <div className="w-16 h-16 mx-auto rounded-3xl bg-[#EEF4EE] border border-[#CFE0CF] flex items-center justify-center text-[#6F8F72]">
                      <Target size={34} />
                    </div>
                    <h2 className="text-xl font-extrabold text-[#3E362E]">
                      {lastLoot?.mode === 'job' ? 'Encargo entregado' : 'Lección completada'}
                    </h2>
                    <p className="text-xs text-[#7A6F63] max-w-xs mx-auto">
                      {lastLoot?.mode === 'job'
                        ? 'El pago ya quedó registrado en el libro del hogar.'
                        : 'Llevas algo de sustento a casa.'}
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <div className="p-3 rounded-2xl bg-[#FFFCF7] border border-[#E6DDD0]">
                        <div className="text-[11px] text-[#7A6F63]">Precisión</div>
                        <div
                          className={`text-lg font-black mt-0.5 ${
                            accuracy >= 85 ? 'text-[#4F6E52]' : 'text-[#9A6B2F]'
                          }`}
                        >
                          {accuracy}%
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#FFFCF7] border border-[#E6DDD0]">
                        <div className="text-[11px] text-[#7A6F63]">Ganancia</div>
                        <div className="text-lg font-black text-[#6F8F72] mt-0.5">
                          +${lastLoot?.cash ?? 25}
                        </div>
                      </div>
                    </div>
                    {lastLoot?.item && (
                      <div className="p-2.5 rounded-2xl bg-[#FAF2E6] border border-[#EAD8BE] text-xs text-[#7A5624]">
                        Objeto obtenido: <strong>{lastLoot.item.name}</strong>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => setActiveLesson(null)}
                    className="w-full py-3 rounded-2xl bg-[#6F8F72] text-[#FFFCF7] font-bold text-sm shrink-0"
                  >
                    Volver
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <nav
          className={
            isWifeTab
              ? 'fixed sm:absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-2 pt-3 grid grid-cols-5 gap-0.5 shrink-0 z-40'
              : 'fixed bottom-0 inset-x-0 sm:static bg-[#FFFCF7] border-t border-[#E6DDD0] px-1.5 pt-1.5 grid grid-cols-5 gap-0.5 shrink-0 z-40'
          }
          style={{ paddingBottom: 'max(0.45rem, env(safe-area-inset-bottom))' }}
        >
          {[
            { id: 'wife', label: 'Esposa', icon: Heart },
            { id: 'home', label: 'Hogar', icon: Home },
            { id: 'route', label: 'Academia', icon: MapIcon },
            { id: 'jobs', label: 'Trabajos', icon: Briefcase },
            { id: 'career', label: 'Carrera', icon: BarChart3 },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            const showBadge = item.id === 'wife' && pendingReactions.length > 0 && !active;
            const tabClass = isWifeTab
              ? active
                ? 'text-[#B5D1B6] drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]'
                : 'text-[#F6F1E7]/80 hover:text-[#FFFCF7] drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]'
              : active
              ? 'text-[#6F8F72]'
              : 'text-[#9A8E82] hover:text-[#52483E]';

            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`relative flex flex-col items-center gap-0.5 py-1 rounded-xl transition ${tabClass}`}
              >
                <span className="relative inline-flex">
                  <Icon size={17} />
                  {showBadge && (
                    <span
                      className="absolute -top-1 -right-2 min-w-[14px] h-[14px] px-1 rounded-full bg-[#C97D6E] text-[#FFFCF7] text-[9px] font-black leading-[14px] text-center shadow-sm animate-pulse"
                      aria-label={`${pendingReactions.length} reacciones pendientes`}
                    >
                      {pendingReactions.length}
                    </span>
                  )}
                </span>
                <span className="text-[10px] font-semibold">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
