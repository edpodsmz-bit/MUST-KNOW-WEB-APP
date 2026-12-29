import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Home,
  PlayCircle,
  Layers,
  Repeat,
  CheckSquare,
  User,
  Search,
  CheckCircle2,
  Flame,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Shuffle,
  Award,
  BookOpen,
  AlertCircle,
  X,
  Plus,
  Flag,
  Sparkles,
  Download,
  Trash2,
  Bookmark,
  Target,
  TrendingUp,
  Edit3,
  Check,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import {
  SUBJECTS,
  EXAMS,
  SAMPLE_VIDEOS,
  SAMPLE_FLASHCARDS,
  SAMPLE_MCQS,
  REVISION_STAGES,
  STAGE_DAYS,
  DEFAULT_REVISIONS,
} from './data/medicalContent';
import { daysFromNow, getRelativeDayLabel, isDueOrOverdue } from './utils/dates';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import { loadUserProgress, saveUserProgress } from './utils/cloudSync';
import { loadPersistedState, savePersistedState } from './utils/storage';
import { LoginGate } from './components/LoginGate';
import {
  ProgressRing,
  SubjectBadge,
  ExamTag,
  VideoThumbnail,
  VideoPlayerModal,
} from './components/UI';


function syncFlashcardsIntoRevisions(existingRevisions) {
  const cardMap = new Map(SAMPLE_FLASHCARDS.map((c) => [c.id, c]));
  const videoIds = new Set(SAMPLE_VIDEOS.map((v) => v.id));
  const list = (Array.isArray(existingRevisions) ? existingRevisions : [])
    .filter((r) => {
      if (r.flashcardId && !cardMap.has(r.flashcardId)) return false;
      if (r.videoId && !videoIds.has(r.videoId)) return false;
      return true;
    })
    .map((r) => {
      if (!r.flashcardId || !cardMap.has(r.flashcardId)) return r;
      const card = cardMap.get(r.flashcardId);
      return {
        ...r,
        topicTitle: card.topic || card.question || card.id,
        subject: card.subject,
        pearl: card.pearl || card.answer || 'Tap "Open Card" to review this flashcard.',
      };
    });
  const existingCardIds = new Set(list.map((r) => r.flashcardId).filter(Boolean));
  const newCardRevisions = SAMPLE_FLASHCARDS.filter((card) => !existingCardIds.has(card.id)).map(
    (card) => ({
      id: `rev-fc-${card.id}`,
      topicTitle: card.topic || card.question || card.id,
      subject: card.subject,
      stageIndex: 0,
      nextDueDate: daysFromNow(0),
      completedStages: [],
      pearl: card.pearl || card.answer || 'Tap "Open Card" to review this flashcard.',
      flashcardId: card.id,
    })
  );
  return [...newCardRevisions, ...list];
}

const INITIAL_STATE = {
  profile: {
    name: 'Dr. Aspirant',
    targetExam: 'NEET PG',
    dailyGoal: 3,
  },
  completedVideos: [],
reviewedFlashcards: [],
masteredFlashcards: [],
  mcqAnswers: {}, // { [mcqId]: selectedOptionIndex }
  mcqFlagged: [],
  mcqBestScore: 0,
  revisions: DEFAULT_REVISIONS,
};

/* ============================================================================
 * REUSABLE STORAGE HOOK (Wrapped in try/catch for sandbox & private browsing)
 * ============================================================================ */

export default function App() {
  const [state, setState] = useState(() => {
    const loaded = loadPersistedState(INITIAL_STATE);
    return { ...loaded, revisions: syncFlashcardsIntoRevisions(loaded.revisions) };
  });
  const [authUser, setAuthUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [cloudReady, setCloudReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'saving' | 'saved' | 'error'
  const [activeTab, setActiveTab] = useState('home');
  const [toast, setToast] = useState(null);

  // Video Library state
  const [videoSubject, setVideoSubject] = useState('All');
  const [videoSeries, setVideoSeries] = useState('All');
  const [videoSearch, setVideoSearch] = useState('');
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Flashcards state
  const [fcTopic, setFcTopic] = useState('All');
  const [fcIndex, setFcIndex] = useState(0);
  const [fcRevealed, setFcRevealed] = useState(false);
  const [fcOrder, setFcOrder] = useState(() => SAMPLE_FLASHCARDS.map((c) => c.id));

  // Spaced Repetition state
  const [revFilter, setRevFilter] = useState('pending'); // 'pending' | 'completed' | 'all'
  const [showAddRevModal, setShowAddRevModal] = useState(false);
  const [newRevTitle, setNewRevTitle] = useState('');
  const [newRevSubject, setNewRevSubject] = useState('General Medicine');
  const [newRevPearl, setNewRevPearl] = useState('');
  const [quickPearlItem, setQuickPearlItem] = useState(null);

  // MCQ state
  const [mcqSubject, setMcqSubject] = useState('All');
  const [mcqVideoId, setMcqVideoId] = useState('All');
  const [mcqIndex, setMcqIndex] = useState(0);
  const [showMcqPalette, setShowMcqPalette] = useState(false);

  // Profile state
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(state.profile.name);
  const [showResetModal, setShowResetModal] = useState(false);

  // Listen for Firebase subscriber login/logout
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setAuthUser(user);
      setAuthReady(true);
      if (!user) {
        setCloudReady(false);
        setSyncStatus('idle');
        return;
      }
      try {
        const cloudData = await loadUserProgress(user.uid, INITIAL_STATE);
        setState({
          ...cloudData,
          profile: {
            ...cloudData.profile,
            name:
              cloudData.profile?.name && cloudData.profile.name !== 'Dr. Aspirant'
                ? cloudData.profile.name
                : user.email?.split('@')[0] || 'Dr. Aspirant',
          },
          revisions: syncFlashcardsIntoRevisions(cloudData.revisions),
        });
        setNameInput(cloudData.profile?.name || user.email?.split('@')[0] || 'Dr. Aspirant');
        setSyncStatus('saved');
      } catch {
        setSyncStatus('error');
      } finally {
        setCloudReady(true);
      }
    });
    return () => unsub();
  }, []);

  // Save locally immediately + sync to Cloud Firestore (debounced) when signed in
  useEffect(() => {
    savePersistedState(state);
    if (!authUser || !cloudReady) return;
    setSyncStatus('saving');
    const timer = window.setTimeout(() => {
      saveUserProgress(authUser.uid, state)
        .then(() => setSyncStatus('saved'))
        .catch(() => setSyncStatus('error'));
    }, 800);
    return () => window.clearTimeout(timer);
  }, [state, authUser, cloudReady]);

  const showToast = useCallback((message, type = 'cyan') => {
    setToast({ message, type });
    window.clearTimeout(window.__edPodsToastTimer);
    window.__edPodsToastTimer = window.setTimeout(() => setToast(null), 2600);
  }, []);

  /* -------------------- Derived Metrics -------------------- */
  const completedLessonsCount = SAMPLE_VIDEOS.filter((v) =>
  state.completedVideos.includes(v.id)
).length;
const totalLessonsCount = SAMPLE_VIDEOS.length;
const lessonPct = totalLessonsCount ? (completedLessonsCount / totalLessonsCount) * 100 : 0;

const reviewedCardsCount = SAMPLE_FLASHCARDS.filter((c) =>
  state.reviewedFlashcards.includes(c.id)
).length;
const totalCardsCount = SAMPLE_FLASHCARDS.length;

const mcqAnsweredIds = SAMPLE_MCQS
  .filter((q) => state.mcqAnswers[q.id] !== undefined)
  .map((q) => q.id);
  const mcqCorrectCount = useMemo(() => {
    return SAMPLE_MCQS.filter((q) => state.mcqAnswers[q.id] === q.correctIndex).length;
  }, [state.mcqAnswers]);
  const mcqAccuracy = mcqAnsweredIds.length
    ? Math.round((mcqCorrectCount / mcqAnsweredIds.length) * 100)
    : 0;

  const pendingRevisions = useMemo(
    () => state.revisions.filter((r) => r.stageIndex < 4),
    [state.revisions]
  );
  const dueTodayRevisions = useMemo(
    () => pendingRevisions.filter((r) => isDueOrOverdue(r.nextDueDate)),
    [pendingRevisions]
  );
  const completedRevisions = useMemo(
    () => state.revisions.filter((r) => r.stageIndex >= 4),
    [state.revisions]
  );

  const overallProgressPct = useMemo(() => {
    const lessonWeight = totalLessonsCount ? (completedLessonsCount / totalLessonsCount) * 35 : 0;
    const cardWeight = totalCardsCount ? (reviewedCardsCount / totalCardsCount) * 25 : 0;
    const mcqWeight = SAMPLE_MCQS.length ? (mcqAnsweredIds.length / SAMPLE_MCQS.length) * 20 : 0;
    const revWeight = state.revisions.length
      ? (completedRevisions.length / state.revisions.length) * 20
      : 0;
    return Math.round(lessonWeight + cardWeight + mcqWeight + revWeight);
  }, [
    completedLessonsCount,
    totalLessonsCount,
    reviewedCardsCount,
    totalCardsCount,
    mcqAnsweredIds.length,
    completedRevisions.length,
    state.revisions.length,
  ]);

  const subjectChartData = useMemo(() => {
    return SUBJECTS.filter((s) => s !== 'All').map((subj) => {
      const vids = SAMPLE_VIDEOS.filter((v) => v.subject === subj);
      const vidsDone = vids.filter((v) => state.completedVideos.includes(v.id)).length;
      const cards = SAMPLE_FLASHCARDS.filter((c) => c.subject === subj);
      const cardsDone = cards.filter((c) => state.reviewedFlashcards.includes(c.id)).length;
      const mcqs = SAMPLE_MCQS.filter((q) => q.subject === subj);
      const mcqsRight = mcqs.filter((q) => state.mcqAnswers[q.id] === q.correctIndex).length;
      const total = vids.length + cards.length + mcqs.length;
      const done = vidsDone + cardsDone + mcqsRight;
      return {
        subject: subj.length > 6 ? subj.slice(0, 6) + '.' : subj,
        fullSubject: subj,
        mastery: total ? Math.round((done / total) * 100) : 0,
      };
    });
  }, [state.completedVideos, state.reviewedFlashcards, state.mcqAnswers]);

  /* -------------------- Filtered Lists -------------------- */
  const filteredVideos = useMemo(() => {
    return SAMPLE_VIDEOS.filter((v) => {
      const matchSubj = videoSubject === 'All' || v.subject === videoSubject;
      const matchSeries = videoSeries === 'All' || v.series === videoSeries;
      const q = videoSearch.trim().toLowerCase();
      const matchQuery =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.topic.toLowerCase().includes(q) ||
        v.subject.toLowerCase().includes(q) ||
        (v.series || '').toLowerCase().includes(q);
      return matchSubj && matchSeries && matchQuery;
    });
  }, [videoSubject, videoSeries, videoSearch]);

  const flashcardTopics = useMemo(() => {
    return ['All', ...Array.from(new Set(SAMPLE_FLASHCARDS.map((c) => c.subject)))];
  }, []);

  const orderedFlashcards = useMemo(() => {
    const map = new Map(SAMPLE_FLASHCARDS.map((c) => [c.id, c]));
    return fcOrder
      .map((id) => map.get(id))
      .filter(Boolean)
      .filter((c) => fcTopic === 'All' || c.subject === fcTopic);
  }, [fcOrder, fcTopic]);

  const currentFlashcard = orderedFlashcards[fcIndex] || orderedFlashcards[0];

  const openCardFromRevision = (flashcardId) => {
    const allOrderedIds = fcOrder.filter((id) =>
      SAMPLE_FLASHCARDS.some((c) => c.id === id)
    );
    const targetIdx = allOrderedIds.indexOf(flashcardId);
    setFcTopic('All');
    setFcIndex(targetIdx >= 0 ? targetIdx : 0);
    setFcRevealed(false);
    setActiveTab('flashcards');
  };

  const openFlashcardForVideo = (video) => {
    const allOrderedIds = fcOrder.filter((id) =>
      SAMPLE_FLASHCARDS.some((c) => c.id === id)
    );
    const match =
      SAMPLE_FLASHCARDS.find((c) => c.videoId === video.id) ||
      SAMPLE_FLASHCARDS.find((c) => c.topic === video.topic) ||
      SAMPLE_FLASHCARDS.find((c) => c.subject === video.subject);

    if (!match) {
      showToast('Flashcard for this video is coming soon!', 'slate');
      return;
    }

    const targetIdx = allOrderedIds.indexOf(match.id);
    setFcTopic('All');
    setFcIndex(targetIdx >= 0 ? targetIdx : 0);
    setFcRevealed(false);
    setSelectedVideo(null);
    setActiveTab('flashcards');
  };

  const openMcqsForVideo = (video) => {
    const hasMcqs = SAMPLE_MCQS.some(
      (q) => q.videoId === video.id || q.topic === video.topic
    );
    if (!hasMcqs) {
      showToast('MCQs for this video are coming soon!', 'slate');
      return;
    }

    setMcqSubject(video.subject);
    setMcqVideoId(video.id);
    setMcqIndex(0);
    setSelectedVideo(null);
    setActiveTab('mcq');
  };

  // Keyboard support for flashcards
  useEffect(() => {
    if (activeTab !== 'flashcards') return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'ArrowRight') {
        setFcIndex((i) => (i + 1) % Math.max(1, orderedFlashcards.length));
        setFcRevealed(false);
      } else if (e.code === 'ArrowLeft') {
        setFcIndex((i) => (i - 1 + orderedFlashcards.length) % Math.max(1, orderedFlashcards.length));
        setFcRevealed(false);
      } else if (e.code === 'Space') {
        e.preventDefault();
        setFcRevealed((r) => !r);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, orderedFlashcards.length]);

  const mcqVideoTopics = useMemo(() => {
    return SAMPLE_VIDEOS.filter(
      (v) => mcqSubject === 'All' || v.subject === mcqSubject
    );
  }, [mcqSubject]);

  const filteredMcqs = useMemo(() => {
    return SAMPLE_MCQS.filter((q) => {
      const matchSubject = mcqSubject === 'All' || q.subject === mcqSubject;
      const matchVideo = mcqVideoId === 'All' || q.videoId === mcqVideoId;
      return matchSubject && matchVideo;
    });
  }, [mcqSubject, mcqVideoId]);

  const currentMcq = filteredMcqs[mcqIndex] || filteredMcqs[0];

  useEffect(() => {
    setMcqIndex(0);
  }, [mcqSubject, mcqVideoId]);

  const filteredRevisions = useMemo(() => {
    if (revFilter === 'pending') return pendingRevisions;
    if (revFilter === 'completed') return completedRevisions;
    return state.revisions;
  }, [revFilter, pendingRevisions, completedRevisions, state.revisions]);

  /* -------------------- Actions -------------------- */
  const toggleVideoComplete = (videoId) => {
    setState((prev) => {
      const alreadyDone = prev.completedVideos.includes(videoId);
      const completedVideos = alreadyDone
        ? prev.completedVideos.filter((id) => id !== videoId)
        : [...prev.completedVideos, videoId];

      let revisions = prev.revisions;
      if (!alreadyDone) {
        const video = SAMPLE_VIDEOS.find((v) => v.id === videoId);
        const alreadyInRev = prev.revisions.some((r) => r.videoId === videoId);
        if (video && !alreadyInRev) {
          revisions = [
            {
              id: `rev-${Date.now()}`,
              topicTitle: video.title,
              subject: video.subject,
              stageIndex: 1, // Completed Day 0 Learn -> Scheduled for Day 3
              nextDueDate: daysFromNow(3),
              completedStages: [0],
              pearl: video.pearls[0] || video.summary,
              videoId: video.id,
            },
            ...prev.revisions,
          ];
        }
      }
      return { ...prev, completedVideos, revisions };
    });

    const willComplete = !state.completedVideos.includes(videoId);
    showToast(
      willComplete
        ? 'Lesson completed & added to 3–7–21 Day 3 queue!'
        : 'Lesson marked as incomplete.',
      willComplete ? 'emerald' : 'slate'
    );
  };

  const addVideoToRevision = (video) => {
    setState((prev) => {
      if (prev.revisions.some((r) => r.videoId === video.id)) return prev;
      return {
        ...prev,
        revisions: [
          {
            id: `rev-${Date.now()}`,
            topicTitle: video.title,
            subject: video.subject,
            stageIndex: 0,
            nextDueDate: daysFromNow(0),
            completedStages: [],
            pearl: video.pearls[0] || video.summary,
            videoId: video.id,
          },
          ...prev.revisions,
        ],
      };
    });
    showToast('Added to ED PODS 3–7–21 programme!', 'cyan');
  };

  const handleFlashcardRate = (cardId, mastered) => {
    setState((prev) => {
      const reviewedFlashcards = prev.reviewedFlashcards.includes(cardId)
        ? prev.reviewedFlashcards
        : [...prev.reviewedFlashcards, cardId];
      const masteredFlashcards = mastered
        ? prev.masteredFlashcards.includes(cardId)
          ? prev.masteredFlashcards
          : [...prev.masteredFlashcards, cardId]
        : prev.masteredFlashcards.filter((id) => id !== cardId);
      return { ...prev, reviewedFlashcards, masteredFlashcards };
    });
    showToast(mastered ? 'Marked as Got It!' : 'Queued for more practice.', mastered ? 'cyan' : 'red');
    if (orderedFlashcards.length > 1) {
      setFcIndex((i) => (i + 1) % orderedFlashcards.length);
      setFcRevealed(false);
    }
  };

  const shuffleFlashcards = () => {
    const arr = [...fcOrder];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setFcOrder(arr);
    setFcIndex(0);
    setFcRevealed(false);
    showToast('Flashcard deck shuffled!', 'cyan');
  };

  const advanceRevisionStage = (revId) => {
    setState((prev) => {
      const revisions = prev.revisions.map((r) => {
        if (r.id !== revId || r.stageIndex >= 4 || !isDueOrOverdue(r.nextDueDate)) return r;
        const doneStage = r.stageIndex;
        const nextStage = doneStage + 1;
        const completedStages = Array.from(new Set([...r.completedStages, doneStage]));
        let nextDueDate = null;
        if (nextStage < 4) {
          const intervalDays =
            nextStage === 1 ? 3 : nextStage === 2 ? 4 : nextStage === 3 ? 14 : 0;
          nextDueDate = daysFromNow(intervalDays);
        }
        return {
          ...r,
          stageIndex: nextStage,
          completedStages,
          nextDueDate,
        };
      });
      return { ...prev, revisions };
    });
    showToast('Revision stage completed!', 'emerald');
  };

  const undoRevisionItem = (revId) => {
    setState((prev) => {
      const revisions = prev.revisions.map((r) => {
        if (r.id !== revId || r.stageIndex === 0) return r;
        const prevStage = r.stageIndex - 1;
        return {
          ...r,
          stageIndex: prevStage,
          completedStages: r.completedStages.filter((s) => s < prevStage),
          nextDueDate: daysFromNow(0),
        };
      });
      return { ...prev, revisions };
    });
    showToast('Revision moved back one stage.', 'slate');
  };

  const addCustomRevision = (e) => {
    e.preventDefault();
    if (!newRevTitle.trim()) return;
    setState((prev) => ({
      ...prev,
      revisions: [
        {
          id: `rev-${Date.now()}`,
          topicTitle: newRevTitle.trim(),
          subject: newRevSubject,
          stageIndex: 0,
          nextDueDate: daysFromNow(0),
          completedStages: [],
          pearl: newRevPearl.trim() || 'Active recall: summarize 3 key exam facts without notes.',
          videoId: null,
        },
        ...prev.revisions,
      ],
    }));
    setNewRevTitle('');
    setNewRevPearl('');
    setShowAddRevModal(false);
    setRevFilter('pending');
    showToast('New topic enrolled in 3–7–21 programme!', 'cyan');
  };

  const handleSelectMcqOption = (mcq, optIdx) => {
    if (state.mcqAnswers[mcq.id] !== undefined) return;
    setState((prev) => {
      const mcqAnswers = { ...prev.mcqAnswers, [mcq.id]: optIdx };
      const scoreNow = SAMPLE_MCQS.filter((q) => mcqAnswers[q.id] === q.correctIndex).length;
      return {
        ...prev,
        mcqAnswers,
        mcqBestScore: Math.max(prev.mcqBestScore, scoreNow),
      };
    });
  };

  const toggleFlagMcq = (mcqId) => {
    setState((prev) => {
      const flagged = prev.mcqFlagged.includes(mcqId)
        ? prev.mcqFlagged.filter((id) => id !== mcqId)
        : [...prev.mcqFlagged, mcqId];
      return { ...prev, mcqFlagged: flagged };
    });
  };

  const retryMcqQuiz = () => {
    setState((prev) => ({ ...prev, mcqAnswers: {}, mcqFlagged: [] }));
    setMcqIndex(0);
    showToast('Quiz reset — fresh attempt ready!', 'cyan');
  };

const retryCurrentTopicMcqs = () => {
  const idsToClear = new Set(filteredMcqs.map((q) => q.id));
  setState((prev) => {
    const nextAnswers = { ...prev.mcqAnswers };
    idsToClear.forEach((id) => delete nextAnswers[id]);
    const nextFlagged = prev.mcqFlagged.filter((id) => !idsToClear.has(id));
    return { ...prev, mcqAnswers: nextAnswers, mcqFlagged: nextFlagged };
  });
  setMcqIndex(0);
  showToast('Topic reset — ready to practice again!', 'cyan');
};

  const saveProfileName = () => {
    const cleaned = nameInput.trim() || 'Dr. Aspirant';
    setState((prev) => ({ ...prev, profile: { ...prev.profile, name: cleaned } }));
    setEditingName(false);
    showToast('Profile name updated.', 'cyan');
  };

  const exportProgressJson = () => {
    try {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ed-pods-progress-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Progress exported as JSON!', 'emerald');
    } catch {
      showToast('Export not supported in this preview.', 'red');
    }
  };

  const resetAllData = () => {
    setState({ ...INITIAL_STATE, revisions: syncFlashcardsIntoRevisions(INITIAL_STATE.revisions) });
    setNameInput(INITIAL_STATE.profile.name);
    setShowResetModal(false);
    showToast('Prototype progress reset.', 'cyan');
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'videos', label: 'Videos', icon: PlayCircle },
    { id: 'flashcards', label: 'Cards', icon: Layers },
    { id: 'revision', label: '3–7–21', icon: Repeat, badge: dueTodayRevisions.length },
    { id: 'mcq', label: 'MCQs', icon: CheckSquare },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  /* ==========================================================================
   * VIEW RENDERERS
   * ========================================================================== */

  const renderHome = () => (
    <div className="space-y-5">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F2444] via-[#0B1930] to-[#1A1328] border border-[#1E3354] p-5">
        <div
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20 blur-2xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-12 -left-8 w-40 h-40 rounded-full opacity-20 blur-2xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #EF4444 0%, transparent 70%)' }}
        />

        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-[10px] font-bold uppercase tracking-wider text-red-400 mb-2">
              <Flame className="w-3 h-3" /> {state.profile.targetExam} Prep
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white leading-tight truncate">
              Hi, {state.profile.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              High-yield clinical pods ready for rapid mastery today.
            </p>
          </div>
          <div className="shrink-0">
            <ProgressRing percentage={overallProgressPct} size={82} strokeWidth={8} label="Mastery" />
          </div>
        </div>

        {/* Target Exam Switcher */}
        <div className="relative z-10 flex items-center gap-2 mt-4 flex-wrap">
          {EXAMS.map((exam) => {
            const active = state.profile.targetExam === exam;
            return (
              <button
                key={exam}
                type="button"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, targetExam: exam },
                  }))
                }
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  active
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'bg-slate-800/70 text-slate-300 border border-slate-700 hover:border-cyan-400/50'
                }`}
              >
                {exam}
              </button>
            );
          })}
        </div>
      </section>

      {/* Daily Revision Callout (3-7-21) */}
      <section className="rounded-2xl bg-[#0F1E36] border border-red-500/35 p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-red-400">
              Daily Revision • 3–7–21
            </span>
          </div>
          <p className="text-base font-bold text-white mt-1">
            {dueTodayRevisions.length > 0
              ? `${dueTodayRevisions.length} topic${dueTodayRevisions.length > 1 ? 's' : ''} due for recall today`
              : 'All caught up for today!'}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">
            {pendingRevisions.length} active • {completedRevisions.length} mastered
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setRevFilter('pending');
            setActiveTab('revision');
          }}
          className="shrink-0 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-white font-bold text-xs sm:text-sm flex items-center gap-1 transition-all active:scale-95"
        >
          Revise <ChevronRight className="w-4 h-4" />
        </button>
      </section>

      {/* Learning Progress Mini-Grid */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => setActiveTab('videos')}
          className="text-left rounded-2xl bg-[#0F1E36] border border-[#1E3354] hover:border-cyan-400/50 p-3.5 transition-colors"
        >
          <PlayCircle className="w-5 h-5 text-cyan-400 mb-2" />
          <div className="text-xl font-bold text-white">
            {completedLessonsCount}/{totalLessonsCount}
          </div>
          <div className="text-[11px] text-slate-400">Lessons Done</div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${lessonPct}%` }} />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('flashcards')}
          className="text-left rounded-2xl bg-[#0F1E36] border border-[#1E3354] hover:border-cyan-400/50 p-3.5 transition-colors"
        >
          <Layers className="w-5 h-5 text-cyan-300 mb-2" />
          <div className="text-xl font-bold text-white">
            {reviewedCardsCount}/{totalCardsCount}
          </div>
          <div className="text-[11px] text-slate-400">Cards Reviewed</div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-cyan-300 rounded-full"
              style={{ width: `${(reviewedCardsCount / Math.max(1, totalCardsCount)) * 100}%` }}
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('mcq')}
          className="text-left rounded-2xl bg-[#0F1E36] border border-[#1E3354] hover:border-red-400/50 p-3.5 transition-colors"
        >
          <CheckSquare className="w-5 h-5 text-red-400 mb-2" />
          <div className="text-xl font-bold text-white">{mcqAccuracy}%</div>
          <div className="text-[11px] text-slate-400">
            MCQ Accuracy ({mcqAnsweredIds.length}/{SAMPLE_MCQS.length})
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-red-400 rounded-full" style={{ width: `${mcqAccuracy}%` }} />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('revision')}
          className="text-left rounded-2xl bg-[#0F1E36] border border-[#1E3354] hover:border-emerald-400/50 p-3.5 transition-colors"
        >
          <Repeat className="w-5 h-5 text-emerald-400 mb-2" />
          <div className="text-xl font-bold text-white">
            {completedRevisions.length}/{state.revisions.length}
          </div>
          <div className="text-[11px] text-slate-400">3–7–21 Mastered</div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-emerald-400 rounded-full"
              style={{
                width: `${(completedRevisions.length / Math.max(1, state.revisions.length)) * 100}%`,
              }}
            />
          </div>
        </button>
      </section>

      {/* Recently Uploaded Lessons */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-white">Recently Uploaded Lessons</h2>
          <button
            type="button"
            onClick={() => setActiveTab('videos')}
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-0.5"
          >
            View All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {SAMPLE_VIDEOS.filter((v) => v.isRecent).map((video) => (
            <VideoThumbnail
              key={video.id}
              video={video}
              compact
              completed={state.completedVideos.includes(video.id)}
              onClick={() => setSelectedVideo(video)}
            />
          ))}
        </div>
      </section>

      {/* Quick Subject Jump */}
      <section>
        <h2 className="text-sm font-bold text-white mb-2.5">Browse by Subject</h2>
        <div className="flex flex-wrap gap-2">
          {SUBJECTS.filter((s) => s !== 'All').map((subj) => (
            <button
              key={subj}
              type="button"
              onClick={() => {
                setVideoSubject(subj);
                setVideoSeries('All');
                setActiveTab('videos');
              }}
              className="px-3.5 py-2 rounded-xl bg-[#0F1E36] border border-[#1E3354] hover:border-cyan-400/60 hover:text-cyan-300 text-xs font-semibold text-slate-200 transition-all"
            >
              {subj}
            </button>
          ))}
        </div>
      </section>
    </div>
  );

  const renderVideos = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-white">Video Library</h1>
          <p className="text-xs text-slate-400">
            {completedLessonsCount} of {totalLessonsCount} must-know pods completed
          </p>
        </div>
      </div>

      {/* Concept Videos Folder Box */}
      {(() => {
        const conceptCount = SAMPLE_VIDEOS.filter(
          (v) => v.subject === 'Concept Videos'
        ).length;
        const isActive = videoSubject === 'Concept Videos';
        return (
          <button
            type="button"
            onClick={() => {
              setVideoSubject(isActive ? 'All' : 'Concept Videos');
              setVideoSeries('All');
              setVideoSearch('');
            }}
            className={`w-full rounded-2xl border p-4 flex items-center justify-between gap-3 text-left transition-all active:scale-[0.99] ${
              isActive
                ? 'bg-gradient-to-r from-cyan-500/20 to-red-500/15 border-cyan-400 shadow-lg'
                : 'bg-gradient-to-r from-[#0F2444] to-[#0F1E36] border-[#1E3354] hover:border-cyan-400/60'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center shrink-0">
                <PlayCircle className="w-5 h-5 text-cyan-300" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-white truncate">
                  Concept Videos
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {conceptCount > 0
                    ? `${conceptCount} ${conceptCount === 1 ? 'video' : 'videos'} • Core fundamentals`
                    : 'Coming soon • Core fundamentals'}
                </div>
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-cyan-300">
              {isActive ? 'Show All' : 'Open'}
              <ChevronRight className="w-4 h-4" />
            </span>
          </button>
        );
      })()}

      {/* ECG Series Sub-Folder (shown when Concept Videos is open) */}
      {videoSubject === 'Concept Videos' && (() => {
        const ecgCount = SAMPLE_VIDEOS.filter(
          (v) => v.subject === 'Concept Videos' && v.series === 'ECG Series'
        ).length;
        const isEcgActive = videoSeries === 'ECG Series';
        return (
          <div className="pl-3">
            <button
              type="button"
              onClick={() => {
                setVideoSeries(isEcgActive ? 'All' : 'ECG Series');
                setVideoSearch('');
              }}
              className={`w-full rounded-2xl border p-3.5 flex items-center justify-between gap-3 text-left transition-all active:scale-[0.99] ${
                isEcgActive
                  ? 'bg-gradient-to-r from-red-500/20 to-cyan-500/15 border-red-400 shadow-md'
                  : 'bg-[#0F1E36] border-[#1E3354] hover:border-red-400/60'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-400/40 flex items-center justify-center shrink-0">
                  <PlayCircle className="w-5 h-5 text-red-300" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white truncate">
                    ECG Series
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {ecgCount > 0
                      ? `${ecgCount} ${ecgCount === 1 ? 'video' : 'videos'} • ECG fundamentals`
                      : 'Coming soon • ECG fundamentals'}
                  </div>
                </div>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-red-300">
                {isEcgActive ? 'Back' : 'Open'}
                <ChevronRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        );
      })()}

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={videoSearch}
          onChange={(e) => setVideoSearch(e.target.value)}
          placeholder="Search topics, syndromes, or subjects..."
          className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-[#0F1E36] border border-[#1E3354] focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-500"
        />
        {videoSearch && (
          <button
            type="button"
            onClick={() => setVideoSearch('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Subject Chips */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {SUBJECTS.map((subj) => {
          const active = videoSubject === subj;
          return (
            <button
              key={subj}
              type="button"
              onClick={() => {
                setVideoSubject(subj);
                setVideoSeries('All');
              }}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                active
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-[#0F1E36] text-slate-300 border border-[#1E3354] hover:border-cyan-400/50'
              }`}
            >
              {subj}
            </button>
          );
        })}
      </div>

      {/* Video Cards Grid */}
      {filteredVideos.length === 0 ? (
        <div className="rounded-2xl bg-[#0F1E36] border border-[#1E3354] p-8 text-center">
          <BookOpen className="w-8 h-8 text-slate-500 mx-auto mb-2" />
          <h3 className="text-base font-bold text-cyan-300">Coming Soon!</h3>
          <p className="text-sm text-slate-200 mt-1.5">
            This subject has been selected and is currently under preparation.
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Stay tuned! We’re working on bringing you the content soon.
          </p>
          <button
            type="button"
            onClick={() => {
              setVideoSubject('All');
              setVideoSeries('All');
              setVideoSearch('');
            }}
            className="mt-3 px-4 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVideos.map((video) => (
            <VideoThumbnail
              key={video.id}
              video={video}
              completed={state.completedVideos.includes(video.id)}
              onClick={() => setSelectedVideo(video)}
            />
          ))}
        </div>
      )}
    </div>
  );

  const renderFlashcards = () => {
    const isReviewed = currentFlashcard && state.reviewedFlashcards.includes(currentFlashcard.id);
    const isMastered = currentFlashcard && state.masteredFlashcards.includes(currentFlashcard.id);

    return (
      <div className="space-y-4 max-w-2xl mx-auto">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-xl font-bold text-white">Active Recall Flashcards</h1>
            <p className="text-xs text-slate-400">
              {reviewedCardsCount}/{totalCardsCount} reviewed • Tap card to reveal answer
            </p>
          </div>
          <button
            type="button"
            onClick={shuffleFlashcards}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0F1E36] border border-[#1E3354] hover:border-cyan-400 text-xs font-semibold text-cyan-300 transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5" /> Shuffle
          </button>
        </div>

        {/* Topic Filter Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {flashcardTopics.map((topic) => {
            const active = fcTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => {
                  setFcTopic(topic);
                  setFcIndex(0);
                  setFcRevealed(false);
                }}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  active
                    ? 'bg-red-500 text-white'
                    : 'bg-[#0F1E36] text-slate-300 border border-[#1E3354] hover:border-red-400/50'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        {/* Deck Progress Bar */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-red-400 transition-all duration-300"
              style={{
                width: `${((fcIndex + 1) / Math.max(1, orderedFlashcards.length)) * 100}%`,
              }}
            />
          </div>
          <span className="text-xs font-mono font-semibold text-slate-300 shrink-0">
            {orderedFlashcards.length ? fcIndex + 1 : 0} / {orderedFlashcards.length}
          </span>
        </div>

        {/* Flashcard */}
        {currentFlashcard && (
          <div
            role="button"
            tabIndex={0}
            onClick={() => setFcRevealed((r) => !r)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setFcRevealed((r) => !r);
            }}
            className={`cursor-pointer select-none min-h-[290px] sm:min-h-[320px] rounded-2xl p-2 sm:p-4 border transition-all duration-300 flex flex-col justify-between shadow-xl active:scale-[0.99] ${
              fcRevealed
                ? 'bg-gradient-to-br from-[#0F2440] to-[#0A1628] border-cyan-400/60'
                : 'bg-gradient-to-br from-[#0F1E36] to-[#0A1628] border-[#1E3354] hover:border-cyan-500/40'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <SubjectBadge subject={currentFlashcard.subject} />
                <ExamTag exam={currentFlashcard.exam} />
              </div>
              {isMastered ? (
                <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                </span>
              ) : isReviewed ? (
                <span className="text-[11px] font-semibold text-amber-400">Reviewed</span>
              ) : (
                <span className="text-[11px] text-slate-500">New</span>
              )}
            </div>

            <div className="my-2">
              <p className="text-[11px] uppercase tracking-widest font-bold text-slate-400 mb-2">
                {fcRevealed ? 'Answer & Clinical Pearl' : `Question • ${currentFlashcard.topic}`}
              </p>

              {!fcRevealed ? (
                <div className="space-y-3">
                  {currentFlashcard.frontImage && (
                    <img
                      src={currentFlashcard.frontImage}
                      alt={currentFlashcard.question || 'Flashcard front'}
                      className="w-full h-auto rounded-xl"
                    />
                  )}
                  {currentFlashcard.question && (
                    <h2 className="text-lg sm:text-xl font-bold text-white leading-relaxed">
                      {currentFlashcard.question}
                    </h2>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {currentFlashcard.backImage && (
                    <img
                      src={currentFlashcard.backImage}
                      alt={currentFlashcard.answer || 'Flashcard back'}
                      className="w-full h-auto rounded-xl"
                    />
                  )}
                  {currentFlashcard.answer && (
                    <p className="text-base sm:text-lg font-bold text-cyan-300 leading-relaxed">
                      {currentFlashcard.answer}
                    </p>
                  )}
                  {currentFlashcard.pearl && (
                    <div className="rounded-2xl bg-red-500/10 border border-red-500/30 p-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-red-400 mb-1 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Must-Know Pearl
                      </p>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {currentFlashcard.pearl}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-center text-xs font-medium text-cyan-400/90">
              {fcRevealed ? 'Tap card to hide answer' : 'Tap anywhere on card to reveal answer'}
            </div>
          </div>
        )}

        {/* Rating Controls (shown once revealed) */}
        {fcRevealed && currentFlashcard && (
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleFlashcardRate(currentFlashcard.id, false)}
              className="py-3 rounded-2xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/40 text-red-300 font-bold text-sm transition-all active:scale-95"
            >
              Still Learning
            </button>
            <button
              type="button"
              onClick={() => handleFlashcardRate(currentFlashcard.id, true)}
              className="py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all active:scale-95"
            >
              Got It! ✓
            </button>
          </div>
        )}

        {/* Prev / Next Navigation */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              setFcIndex((i) => (i - 1 + orderedFlashcards.length) % orderedFlashcards.length);
              setFcRevealed(false);
            }}
            className="flex-1 py-3 rounded-2xl bg-[#0F1E36] border border-[#1E3354] hover:border-cyan-400/50 text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-all active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          <button
            type="button"
            onClick={() => {
              setFcIndex((i) => (i + 1) % orderedFlashcards.length);
              setFcRevealed(false);
            }}
            className="flex-1 py-3 rounded-2xl bg-[#0F1E36] border border-[#1E3354] hover:border-cyan-400/50 text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-all active:scale-95"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        {/* Watch Linked Video Button */}
        {currentFlashcard && (() => {
          const linkedVideo = SAMPLE_VIDEOS.find(
            (v) => v.id === currentFlashcard.videoId
          );
          if (!linkedVideo) return null;
          return (
            <button
              type="button"
              onClick={() => setSelectedVideo(linkedVideo)}
              className="w-full py-3 rounded-2xl bg-[#0F1E36] border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <PlayCircle className="w-4 h-4" />
              Watch Video Lesson
            </button>
          );
        })()}
      </div>
    );
  };

        
  const renderSpacedRepetition = () => (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-white">ED PODS 3–7–21 Programme</h1>
          <p className="text-xs text-slate-400">
            Scientifically timed active recall for permanent exam retention.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddRevModal(true)}
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" /> Add Topic
        </button>
      </div>

      {/* 3-7-21 Stage Timeline Banner */}
      <div className="grid grid-cols-4 gap-2">
        {REVISION_STAGES.map((st, idx) => (
          <div
            key={st.day}
            className="rounded-2xl bg-[#0F1E36] border border-[#1E3354] p-2.5 text-center"
          >
            <div
              className={`text-xs font-extrabold ${
                idx === 3 ? 'text-red-400' : 'text-cyan-400'
              }`}
            >
              {st.label}
            </div>
            <div className="text-[11px] font-semibold text-white mt-0.5 truncate">{st.name}</div>
            <div className="text-[9px] text-slate-400 mt-0.5 hidden sm:block">{st.short}</div>
          </div>
        ))}
      </div>

      {/* Pending / Completed Filter */}
      <div className="flex gap-2 p-1 rounded-2xl bg-[#0F1E36] border border-[#1E3354]">
        {[
          { id: 'pending', label: `Pending (${pendingRevisions.length})` },
          { id: 'completed', label: `Completed (${completedRevisions.length})` },
          { id: 'all', label: `All (${state.revisions.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setRevFilter(tab.id)}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              revFilter === tab.id
                ? 'bg-cyan-500 text-slate-950 shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Revision Cards */}
      {filteredRevisions.length === 0 ? (
        <div className="rounded-2xl bg-[#0F1E36] border border-[#1E3354] p-8 text-center">
          <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-white">No items in this list.</p>
          <p className="text-xs text-slate-400 mt-1">
            Complete a video lesson or tap “Add Topic” to schedule a 3–7–21 cycle.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredRevisions.map((item) => {
            const isMastered = item.stageIndex >= 4;
            const due = !isMastered && isDueOrOverdue(item.nextDueDate);
            const currentStageObj = !isMastered ? REVISION_STAGES[item.stageIndex] : null;

            return (
              <div
                key={item.id}
                className={`rounded-2xl bg-[#0F1E36] border p-4 transition-all ${
                  isMastered
                    ? 'border-emerald-500/35'
                    : due
                    ? 'border-red-500/45'
                    : 'border-[#1E3354]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <SubjectBadge subject={item.subject} />
                      {isMastered ? (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/35">
                          Mastered ✓
                        </span>
                      ) : (
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            due
                              ? 'bg-red-500/20 text-red-300 border border-red-500/35'
                              : 'bg-slate-800 text-slate-300 border border-slate-700'
                          }`}
                        >
                          {getRelativeDayLabel(item.nextDueDate)}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                      {item.topicTitle}
                    </h3>
                  </div>

                  {item.flashcardId ? (
                    <button
                      type="button"
                      onClick={() => openCardFromRevision(item.flashcardId)}
                      className="shrink-0 px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-[11px] font-bold text-slate-950 transition-colors active:scale-95"
                    >
                      Open Card →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setQuickPearlItem(item)}
                      className="shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-cyan-300 transition-colors"
                    >
                      Recall Pearl
                    </button>
                  )}
                </div>

                {/* 3-7-21 Progress Dots */}
                <div className="mt-4 flex items-center gap-1.5">
                  {STAGE_DAYS.map((d, idx) => {
                    const done = item.completedStages.includes(idx) || isMastered;
                    const active = !isMastered && item.stageIndex === idx && due;
                    return (
                      <div key={d} className="flex-1">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            done
                              ? 'bg-emerald-400'
                              : active
                              ? 'bg-gradient-to-r from-cyan-400 to-red-400'
                              : 'bg-slate-800'
                          }`}
                        />
                        <div
                          className={`text-[10px] font-bold mt-1 text-center ${
                            done
                              ? 'text-emerald-400'
                              : active
                              ? 'text-white'
                              : 'text-slate-500'
                          }`}
                        >
                          D{d}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Stage Action Row */}
                <div className="mt-3 pt-3 border-t border-[#1E3354] flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-300">
                    {isMastered
                      ? 'All 3–7–21 recalls completed!'
                      : `Next: ${currentStageObj.label} — ${currentStageObj.name}`}
                  </span>
                  <div className="flex items-center gap-2">
                    {item.stageIndex > 0 && (
                      <button
                        type="button"
                        onClick={() => undoRevisionItem(item.id)}
                        title="Step back one stage"
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {!isMastered && (
  <button
    type="button"
    onClick={() => advanceRevisionStage(item.id)}
    disabled={!due}
    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
      due
        ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 active:scale-95'
        : 'bg-slate-800/60 text-slate-500 border border-slate-700 cursor-not-allowed'
    }`}
  >
    {due ? `Complete ${currentStageObj.label}` : getRelativeDayLabel(item.nextDueDate)}
  </button>
)}

                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const renderMcqs = () => {
    const selectedOpt = currentMcq ? state.mcqAnswers[currentMcq.id] : undefined;
    const isAnswered = selectedOpt !== undefined;
    const isFlagged = currentMcq && state.mcqFlagged.includes(currentMcq.id);
    const subjectScoreRight = filteredMcqs.filter(
      (q) => state.mcqAnswers[q.id] === q.correctIndex
    ).length;
    const subjectAnswered = filteredMcqs.filter(
      (q) => state.mcqAnswers[q.id] !== undefined
    ).length;

    return (
      <div className="space-y-4 max-w-2xl mx-auto">
        {/* Header & Score Pill */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <h1 className="text-xl font-bold text-white">High-Yield MCQs</h1>
            <p className="text-xs text-slate-400">
              Score: <span className="text-cyan-300 font-bold">{mcqCorrectCount}</span> /{' '}
              {mcqAnsweredIds.length} ({mcqAccuracy}% accuracy) • Best: {state.mcqBestScore}/
              {SAMPLE_MCQS.length}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowMcqPalette((p) => !p)}
              className="px-3 py-2 rounded-xl bg-[#0F1E36] border border-[#1E3354] text-xs font-semibold text-slate-200 hover:border-cyan-400/50"
            >
              Grid ({subjectAnswered}/{filteredMcqs.length})
            </button>
            <button
              type="button"
              onClick={retryMcqQuiz}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-red-500/15 border border-red-500/35 text-xs font-semibold text-red-300 hover:bg-red-500/25"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Subject Filter */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {['All', ...Array.from(new Set(SAMPLE_VIDEOS.map((v) => v.subject)))].map((subj) => (
            <button
              key={subj}
              type="button"
              onClick={() => {
                setMcqSubject(subj);
                setMcqVideoId('All');
              }}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                mcqSubject === subj
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-[#0F1E36] text-slate-300 border border-[#1E3354]'
              }`}
            >
              {subj}
            </button>
          ))}
        </div>

        {/* Video Topic Layer */}
      {/* Video Topic Layer (only shown before a topic is picked) */}
{mcqSubject !== 'All' && mcqVideoId === 'All' && (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
    {mcqVideoTopics.map((video) => {
      const topicMcqs = SAMPLE_MCQS.filter((q) => q.videoId === video.id);
      const answered = topicMcqs.filter(
        (q) => state.mcqAnswers[q.id] !== undefined
      ).length;

      return (
        <button
          key={video.id}
          type="button"
          onClick={() => {
            setMcqVideoId(video.id);
            setMcqIndex(0);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-left p-3.5 rounded-2xl border transition-all bg-[#0F1E36] border-[#1E3354] text-slate-200 hover:border-cyan-400/50"
        >
          <div className="text-xs font-bold leading-snug">{video.topic}</div>
          <div className="text-[11px] text-slate-400 mt-1">
            {topicMcqs.length > 0
              ? `${answered}/${topicMcqs.length} answered`
              : 'Coming soon (0/10)'}
          </div>
        </button>
      );
    })}
  </div>
)}

{/* Back to Topics button (shown while inside a topic) */}
{mcqSubject !== 'All' && mcqVideoId !== 'All' && (
  <button
    type="button"
    onClick={() => {
      setMcqVideoId('All');
      setShowMcqPalette(false);
    }}
    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0F1E36] border border-[#1E3354] hover:border-cyan-400/50 text-xs font-semibold text-cyan-300"
  >
    <ChevronLeft className="w-4 h-4" /> Back to Topics
  </button>
)}

        {/* Jump Palette */}
        {showMcqPalette && (
          <div className="rounded-2xl bg-[#0F1E36] border border-[#1E3354] p-3.5">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>Jump to Question</span>
              <span>
                {subjectScoreRight}/{subjectAnswered} correct in filter
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {filteredMcqs.map((q, idx) => {
                const ans = state.mcqAnswers[q.id];
                const right = ans === q.correctIndex;
                const flg = state.mcqFlagged.includes(q.id);
                let cls = 'bg-slate-800 text-slate-300 border-slate-700';
                if (ans !== undefined) {
                  cls = right
                    ? 'bg-emerald-500/25 text-emerald-300 border-emerald-500/50'
                    : 'bg-red-500/25 text-red-300 border-red-500/50';
                }
                if (idx === mcqIndex) cls += ' ring-2 ring-cyan-400';
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setMcqIndex(idx);
                      setShowMcqPalette(false);
                    }}
                    className={`relative w-9 h-9 rounded-xl border text-xs font-bold transition-all ${cls}`}
                  >
                    {idx + 1}
                    {flg && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
{/* Topic Completion Summary */}
{mcqVideoId !== 'All' &&
  filteredMcqs.length > 0 &&
  subjectAnswered === filteredMcqs.length && (() => {
    const wrongCount = filteredMcqs.length - subjectScoreRight;
    const topicPct = Math.round((subjectScoreRight / filteredMcqs.length) * 100);
    return (
      <div className="rounded-3xl bg-gradient-to-br from-[#0F2444] to-[#0A1628] border border-cyan-500/40 p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
              Topic Complete
            </p>
            <h2 className="text-base font-bold text-white mt-0.5">
              {subjectScoreRight}/{filteredMcqs.length} Correct ({topicPct}%)
            </h2>
          </div>
          <button
            type="button"
            onClick={retryCurrentTopicMcqs}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Practice Again
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-center">
            <div className="text-xl font-extrabold text-emerald-400">{subjectScoreRight}</div>
            <div className="text-[11px] text-slate-300">Correct</div>
          </div>
          <div className="rounded-2xl bg-red-500/10 border border-red-500/30 p-3 text-center">
            <div className="text-xl font-extrabold text-red-400">{wrongCount}</div>
            <div className="text-[11px] text-slate-300">Wrong</div>
          </div>
        </div>
      </div>
    );
  })()}
  
        {/* Active MCQ Card */}
        {!currentMcq && (
          <div className="rounded-3xl bg-[#0F1E36] border border-[#1E3354] p-8 text-center text-sm text-slate-400">
            Questions for this video topic are coming soon.
          </div>
        )}
        {currentMcq && (
          <div className="rounded-3xl bg-[#0F1E36] border border-[#1E3354] p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold text-cyan-400">
                  Q{mcqIndex + 1}/{filteredMcqs.length}
                </span>
                <SubjectBadge subject={currentMcq.subject} />
                {currentMcq.topic && (
                  <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-[10px] font-semibold text-slate-300">
                    {currentMcq.topic}
                  </span>
                )}
                <ExamTag exam={currentMcq.exam} />
              </div>
              <button
                type="button"
                onClick={() => toggleFlagMcq(currentMcq.id)}
                className={`p-2 rounded-xl border transition-colors ${
                  isFlagged
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                    : 'bg-slate-800/70 border-slate-700 text-slate-400 hover:text-white'
                }`}
                aria-label="Flag question"
              >
                <Flag className="w-4 h-4" />
              </button>
            </div>

            <h2 className="text-sm sm:text-base font-semibold text-white leading-relaxed">
              {currentMcq.question}
            </h2>

            {/* Options */}
            <div className="space-y-2.5">
              {currentMcq.options.map((opt, idx) => {
                const letter = ['A', 'B', 'C', 'D'][idx];
                const isSelected = selectedOpt === idx;
                const isCorrectOpt = currentMcq.correctIndex === idx;

                let style =
                  'bg-[#0A1628] border-[#1E3354] text-slate-200 hover:border-cyan-400/60';
                if (isAnswered) {
                  if (isCorrectOpt) {
                    style = 'bg-emerald-500/15 border-emerald-400 text-emerald-200';
                  } else if (isSelected && !isCorrectOpt) {
                    style = 'bg-red-500/15 border-red-400 text-red-200';
                  } else {
                    style = 'bg-[#0A1628]/60 border-[#1E3354]/60 text-slate-400';
                  }
                }

                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => handleSelectMcqOption(currentMcq, idx)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 ${style} ${
                      !isAnswered ? 'cursor-pointer active:scale-[0.99]' : 'cursor-default'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold ${
                        isAnswered && isCorrectOpt
                          ? 'bg-emerald-500 text-slate-950'
                          : isAnswered && isSelected && !isCorrectOpt
                          ? 'bg-red-500 text-white'
                          : 'bg-slate-800 text-cyan-300'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-xs sm:text-sm font-medium leading-snug pt-0.5 flex-1">
                      {opt}
                    </span>
                    {isAnswered && isCorrectOpt && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    )}
                    {isAnswered && isSelected && !isCorrectOpt && (
                      <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation Box */}
            {isAnswered && (
              <div
                className={`rounded-2xl p-4 border space-y-2 ${
                  selectedOpt === currentMcq.correctIndex
                    ? 'bg-emerald-950/30 border-emerald-500/35'
                    : 'bg-red-950/25 border-red-500/35'
                }`}
              >
                <p
                  className={`text-xs font-bold uppercase tracking-wider ${
                    selectedOpt === currentMcq.correctIndex ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {selectedOpt === currentMcq.correctIndex
                    ? 'Correct Answer!'
                    : `Incorrect • Correct: Option ${['A', 'B', 'C', 'D'][currentMcq.correctIndex]}`}
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {currentMcq.explanation}
                </p>
                <div className="pt-2 border-t border-white/10 text-xs text-cyan-300 flex items-start gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Pearl:</strong> {currentMcq.pearl}
                  </span>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  setMcqIndex((i) => (i - 1 + filteredMcqs.length) % filteredMcqs.length)
                }
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <button
                type="button"
                onClick={() => setMcqIndex((i) => (i + 1) % filteredMcqs.length)}
                className="flex-1 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs sm:text-sm font-bold flex items-center justify-center gap-1"
              >
                Next Question <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderProfile = () => (
    <div className="space-y-5 max-w-2xl mx-auto">
      {/* User Card */}
      <section className="rounded-3xl bg-gradient-to-br from-[#0F2444] to-[#0A1628] border border-[#1E3354] p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-red-500 flex items-center justify-center text-white font-extrabold text-xl shrink-0 shadow-lg">
            {(state.profile.name || 'E').charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            {editingName ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="bg-[#060E1E] border border-cyan-400 rounded-lg px-2.5 py-1 text-sm text-white w-36 focus:outline-none"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={saveProfileName}
                  className="p-1.5 rounded-lg bg-cyan-500 text-slate-950"
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-white truncate">{state.profile.name}</h1>
                <button
                  type="button"
                  onClick={() => {
                    setNameInput(state.profile.name);
                    setEditingName(true);
                  }}
                  aria-label="Edit display name"
                  className="text-slate-400 hover:text-cyan-300"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <p className="text-xs text-cyan-300 font-medium mt-0.5 flex items-center gap-1">
              <Target className="w-3.5 h-3.5" /> Target: {state.profile.targetExam}
            </p>
          </div>
        </div>
        <ProgressRing percentage={overallProgressPct} size={68} strokeWidth={7} />
      </section>

      {/* Core Metrics */}
      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-[#0F1E36] border border-[#1E3354] p-4">
          <div className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
            <PlayCircle className="w-4 h-4 text-cyan-400" /> Completed Lessons
          </div>
          <div className="text-2xl font-bold text-white">
            {completedLessonsCount}
            <span className="text-sm font-normal text-slate-400"> / {totalLessonsCount}</span>
          </div>
        </div>
        <div className="rounded-2xl bg-[#0F1E36] border border-[#1E3354] p-4">
          <div className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
            <Layers className="w-4 h-4 text-cyan-300" /> Flashcards Reviewed
          </div>
          <div className="text-2xl font-bold text-white">
            {reviewedCardsCount}
            <span className="text-sm font-normal text-slate-400"> / {totalCardsCount}</span>
          </div>
        </div>
        <div className="rounded-2xl bg-[#0F1E36] border border-[#1E3354] p-4">
          <div className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
            <Award className="w-4 h-4 text-red-400" /> MCQ Score
          </div>
          <div className="text-2xl font-bold text-white">
            {mcqAccuracy}%
            <span className="text-sm font-normal text-slate-400">
              {' '}
              ({mcqCorrectCount}/{mcqAnsweredIds.length})
            </span>
          </div>
        </div>
        <div className="rounded-2xl bg-[#0F1E36] border border-[#1E3354] p-4">
          <div className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
            <Repeat className="w-4 h-4 text-emerald-400" /> 3–7–21 Mastered
          </div>
          <div className="text-2xl font-bold text-white">
            {completedRevisions.length}
            <span className="text-sm font-normal text-slate-400"> / {state.revisions.length}</span>
          </div>
        </div>
      </section>

      {/* Subject Mastery Bar Chart */}
      <section className="rounded-2xl bg-[#0F1E36] border border-[#1E3354] p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-cyan-400" /> Subject Mastery (%)
          </h2>
          <span className="text-[11px] text-slate-400">Live local progress</span>
        </div>
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={subjectChartData} margin={{ top: 8, right: 6, left: -22, bottom: 0 }}>
              <XAxis dataKey="subject" tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: 'rgba(34,211,238,0.08)' }}
                contentStyle={{
                  backgroundColor: '#0A1628',
                  borderColor: '#1E3354',
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: '#F8FAFC',
                }}
                formatter={(val) => [`${val}%`, 'Mastery']}
                labelFormatter={(_, payload) => payload?.[0]?.payload?.fullSubject || ''}
              />
              <Bar dataKey="mastery" radius={[6, 6, 0, 0]}>
                {subjectChartData.map((entry, idx) => (
                  <Cell
                    key={entry.fullSubject}
                    fill={idx % 2 === 0 ? '#06B6D4' : '#EF4444'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>


      {/* Cloud Account & Sign Out */}
      <section className="rounded-2xl bg-[#0F1E36] border border-[#1E3354] p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-white truncate">{authUser?.email}</p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {syncStatus === 'saving'
              ? 'Syncing progress to cloud...'
              : syncStatus === 'error'
              ? 'Cloud sync paused (check Firestore rules)'
              : 'Synced to cloud across all devices ✓'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => signOut(auth)}
          className="shrink-0 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-red-500/20 border border-slate-700 hover:border-red-500/40 text-xs font-bold text-slate-200 hover:text-red-300 transition-colors"
        >
          Sign Out
        </button>
      </section>

      {/* Data Controls */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={exportProgressJson}
          className="py-3 px-4 rounded-2xl bg-[#0F1E36] border border-cyan-500/40 hover:bg-cyan-500/15 text-cyan-300 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <Download className="w-4 h-4" /> Export Progress (JSON)
        </button>
        <button
          type="button"
          onClick={() => setShowResetModal(true)}
          className="py-3 px-4 rounded-2xl bg-red-500/10 border border-red-500/35 hover:bg-red-500/20 text-red-300 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <Trash2 className="w-4 h-4" /> Reset Prototype Data
        </button>
      </section>
    </div>
  );

  /* ==========================================================================
   * AUTH GUARD (Firebase Subscriber Login)
   * ========================================================================== */
  if (!authReady || (authUser && !cloudReady)) {
    return (
      <div className="min-h-screen bg-[#060E1E] text-white flex flex-col items-center justify-center p-4 gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" />
        <p className="text-xs font-semibold text-slate-300">
          {authUser ? 'Syncing your study progress...' : 'Loading ED PODS...'}
        </p>
      </div>
    );
  }

  if (!authUser) return <LoginGate />;

  /* ==========================================================================
   * MAIN SHELL (Mobile-First Bottom Navigation + Desktop Top Navigation)
   * ========================================================================== */
  return (
    <div className="min-h-screen bg-[#060E1E] text-white font-sans flex flex-col selection:bg-cyan-500/30 selection:text-white">
      {/* Top App Bar */}
      <header className="sticky top-0 z-30 bg-[#060E1E]/90 backdrop-blur-md border-b border-[#1E3354]">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-red-500 flex items-center justify-center shadow-md shrink-0">
              <span className="text-xs font-black tracking-tighter text-white">EP</span>
            </div>
            <div className="leading-none">
              <div className="text-sm sm:text-base font-black tracking-wide text-white flex items-center gap-1.5">
                ED PODS
                <span className="px-1.5 py-0.5 rounded bg-red-500 text-[9px] font-extrabold uppercase tracking-wider text-white">
                  MUST KNOW
                </span>
              </div>
              <div className="text-[10px] font-medium text-cyan-400 tracking-wider mt-0.5">
                NEET PG • INI-CET • FMGE
              </div>
            </div>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    active
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/35'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-red-500 text-[10px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Due Badge on Mobile */}
          <button
            type="button"
            onClick={() => {
              setRevFilter('pending');
              setActiveTab('revision');
            }}
            className="md:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-red-500/15 border border-red-500/35 text-[11px] font-bold text-red-300"
          >
            <Flame className="w-3.5 h-3.5 text-red-400" />
            {dueTodayRevisions.length} Due
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 pt-5 pb-24 md:pb-10">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'videos' && renderVideos()}
        {activeTab === 'flashcards' && renderFlashcards()}
        {activeTab === 'revision' && renderSpacedRepetition()}
        {activeTab === 'mcq' && renderMcqs()}
        {activeTab === 'profile' && renderProfile()}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#081224]/95 backdrop-blur-md border-t border-[#1E3354] px-1 py-1.5">
        <div className="grid grid-cols-6 gap-0.5 max-w-lg mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl transition-all ${
                  active ? 'text-cyan-400 bg-cyan-500/10' : 'text-slate-400'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : ''}`} />
                <span className="text-[10px] font-semibold mt-0.5 truncate max-w-full">
                  {item.label}
                </span>
                {item.badge > 0 && (
                  <span className="absolute top-1 right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-[9px] font-bold text-white flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Video Player Modal */}
      {selectedVideo && (
        <VideoPlayerModal
          video={selectedVideo}
          isCompleted={state.completedVideos.includes(selectedVideo.id)}
          inRevision={state.revisions.some((r) => r.videoId === selectedVideo.id)}
          hasFlashcard={SAMPLE_FLASHCARDS.some(
            (c) =>
              c.videoId === selectedVideo.id ||
              c.topic === selectedVideo.topic ||
              c.subject === selectedVideo.subject
          )}
          mcqCount={SAMPLE_MCQS.filter((q) => q.videoId === selectedVideo.id).length}
          onClose={() => setSelectedVideo(null)}
          onToggleComplete={toggleVideoComplete}
          onAddToRevision={addVideoToRevision}
          onOpenFlashcard={openFlashcardForVideo}
          onOpenMcqs={openMcqsForVideo}
        />
      )}

      {/* Add Custom Revision Topic Modal */}
      {showAddRevModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={addCustomRevision}
            className="w-full max-w-md bg-[#0A1628] border border-[#1E3354] rounded-3xl p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Add Topic to 3–7–21</h2>
              <button
                type="button"
                onClick={() => setShowAddRevModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Topic Title
              </label>
              <input
                type="text"
                required
                value={newRevTitle}
                onChange={(e) => setNewRevTitle(e.target.value)}
                placeholder="e.g. Nephritic vs Nephrotic Syndrome"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F1E36] border border-[#1E3354] focus:border-cyan-400 text-sm text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Subject</label>
              <select
                value={newRevSubject}
                onChange={(e) => setNewRevSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F1E36] border border-[#1E3354] focus:border-cyan-400 text-sm text-white focus:outline-none"
              >
                {SUBJECTS.filter((s) => s !== 'All').map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Quick Recall Pearl (optional)
              </label>
              <textarea
                rows={2}
                value={newRevPearl}
                onChange={(e) => setNewRevPearl(e.target.value)}
                placeholder="Key mnemonic or exam trap to recall on Days 3, 7 & 21..."
                className="w-full px-3.5 py-2 rounded-xl bg-[#0F1E36] border border-[#1E3354] focus:border-cyan-400 text-sm text-white focus:outline-none resize-none"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddRevModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-bold"
              >
                Start Day 0
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Quick Pearl Modal for Spaced Repetition */}
      {quickPearlItem && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0A1628] border border-cyan-500/40 rounded-3xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <div>
                <SubjectBadge subject={quickPearlItem.subject} />
                <h2 className="text-base font-bold text-white mt-2">{quickPearlItem.topicTitle}</h2>
              </div>
              <button
                type="button"
                onClick={() => setQuickPearlItem(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl bg-red-500/10 border border-red-500/30 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-red-400 mb-1 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Active Recall Pearl
              </p>
              <p className="text-sm text-slate-100 leading-relaxed">{quickPearlItem.pearl}</p>
            </div>
            <button
              type="button"
              onClick={() => setQuickPearlItem(null)}
              className="w-full py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm"
            >
              Got It — Back to Schedule
            </button>
          </div>
        </div>
      )}

      {/* Confirm Reset Modal (No window.confirm) */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#0A1628] border border-red-500/40 rounded-3xl p-5 space-y-4 shadow-2xl">
            <h2 className="text-base font-bold text-white">Reset Prototype Progress?</h2>
            <p className="text-xs sm:text-sm text-slate-300">
              This clears completed lessons, flashcard reviews, MCQ scores, and custom 3–7–21
              revisions saved in your browser.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={resetAllData}
                className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-white text-sm font-bold"
              >
                Reset Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* In-Page Toast Notification */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full shadow-xl border text-xs font-bold flex items-center gap-2 whitespace-nowrap bg-[#0F1E36] border-cyan-400/50 text-white">
          <span
            className={`w-2 h-2 rounded-full ${
              toast.type === 'red'
                ? 'bg-red-400'
                : toast.type === 'emerald'
                ? 'bg-emerald-400'
                : toast.type === 'slate'
                ? 'bg-slate-400'
                : 'bg-cyan-400'
            }`}
          />
          {toast.message}
        </div>
      )}
    </div>
  );
}
