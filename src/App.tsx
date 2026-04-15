/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import html2canvas from 'html2canvas';

import { 
  IconSettings, IconPlay, IconMonitor, IconGift, IconSkull, 
  IconList, IconHelp, IconX, IconLightbulb, IconChevronRight, IconChevronLeft, IconRefresh, IconPrint 
} from './components/Icons';
import { MathText } from './components/MathText';
import { LaurelWreath } from './components/LaurelWreath';
import { SpinEngine } from './components/wheel/SpinEngine';
import { SpinStudentEngine } from './components/wheel/SpinStudentEngine';
import { GiftModal } from './components/wheel/GiftModal';
import { Summary } from './components/wheel/Summary';
import { Settings } from './components/wheel/Settings';
import { ExamSettings } from './components/wheel/ExamSettings';
import { Help } from './components/wheel/Help';
import { PrintPreview } from './components/wheel/PrintPreview';
import { ExamPreview } from './components/wheel/ExamPreview';

import { 
  DEFAULT_REWARDS, DEFAULT_PENALTIES, MODES, 
  MOTIVATIONAL_QUOTES, BACKGROUND_IMAGES, REWARD_BOXES, PENALTY_BOXES 
} from './constants';
import { 
  AppSettings, AppState, SpinResult, SessionResult, 
  GiftModalState, SavedSheet, Question, RewardPenaltyItem,
  ExamPart1Question, ExamPart2Question, ExamPart3Question, ExamData, PrintSettings,
  LessonItem, LessonItemType
} from './types';
import { sleep, randomInt, getWeightedRandom, parseCSV, shuffleArray } from './lib/utils';

export default function App() {
  const [settings, setSettings] = useState<AppSettings>({ 
    students: 48, 
    questions: 20, 
    sheetId: '',
    lessons: [],
    rewards: DEFAULT_REWARDS,
    penalties: DEFAULT_PENALTIES,
    exam: {
      part1Url: '',
      part2Url: '',
      part3Url: '',
      title: 'KỲ THI TỐT NGHIỆP TRUNG HỌC PHỔ THÔNG',
      subtitle: 'Năm học: 2025 - 2026',
      examType: 'ĐỀ THI CHÍNH THỨC',
      school: 'SỞ GIÁO DỤC VÀ ĐÀO TẠO',
      subject: 'TOÁN',
      time: '90 phút',
      template: 'hs_exam',
      style: 'default',
      columns: 1,
      font: 'font-times',
      fontSize: 12,
      lineSpacing: 1.5,
      writingLines: false,
      part1Limit: 0,
      part2Limit: 0,
      part3Limit: 0,
      mixMode: 'random',
      numVersions: 1,
      startCode: 101,
      showDocCode: false
    },
    quizMode: false,
    printSettings: {
      font: 'font-roboto',
      fontSize: 12,
      lineSpacing: 1.0,
      columns: 2,
      showSolutions: false,
      headerInfo: '',
      title: 'Phiếu Học Tập',
      linesPerQuestion: 2,
      margins: 15,
      showKeyKnowledge: false,
      showQuickAnswerKey: false,
      fillInBlanks: false,
      template: 'standard',
      style: 'default',
      showQRCode: true,
      showFooter: true,
      showDocCode: false
    }
  });
  
  // State Modal
  const [showSettings, setShowSettings] = useState(false);
  const [showExamSettings, setShowExamSettings] = useState(false);
  const [settingsTab, setSettingsTab] = useState('general');
  const [localSettings, setLocalSettings] = useState<AppSettings>(settings);
  const [showHelp, setShowHelp] = useState(false);
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [showExamPreview, setShowExamPreview] = useState(false);
  
  // Print States
  const [printSettings, setPrintSettings] = useState<PrintSettings>(settings.printSettings);

  const updatePrintSetting = (field: keyof PrintSettings, value: any) => {
    setPrintSettings(prev => ({ ...prev, [field]: value }));
  };

  // State Thư viện & Câu hỏi đầy đủ cho In ấn
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [previewQuestions, setPreviewQuestions] = useState<Question[] | null>(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [isExamLoading, setIsExamLoading] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [examData, setExamData] = useState<ExamData>({ part1: [], part2: [], part3: [] });

  const [savedSheets, setSavedSheets] = useState<SavedSheet[]>(() => {
    const saved = localStorage.getItem('vtl_saved_sheets');
    return saved ? JSON.parse(saved) : [];
  });
  const [saveForm, setSaveForm] = useState({ name: '', grade: '6' });
  const [expandedGrades, setExpandedGrades] = useState<Record<string, boolean>>({ '6': true });

  // State hiển thị
  const [poolStudents, setPoolStudents] = useState<number[]>([]);
  const [poolQuestions, setPoolQuestions] = useState<Question[]>([]);
  const [selectedMode, setSelectedMode] = useState('random');
  const [appState, setAppState] = useState<AppState>('idle');
  const [currentResult, setCurrentResult] = useState<SpinResult>({ student: null, question: null, questionData: null });
  const [showAnswer, setShowAnswer] = useState(false);
  const [isAnswerFocused, setIsAnswerFocused] = useState(false);
  const [isQuestionMinimized, setIsQuestionMinimized] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [questionFontSize, setQuestionFontSize] = useState(72);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [history, setHistory] = useState<SpinResult[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  // State Hộp Quà / Tổng kết
  const [giftModal, setGiftModal] = useState<GiftModalState>({ 
    show: false, 
    type: 'reward', 
    status: 'menu', 
    activeIndex: -1, 
    revealedBoxIndex: -1, 
    finalGift: null,
    selectedBoxes: []
  });
  const [sessionResults, setSessionResults] = useState<SessionResult[]>([]);
  const [showSummary, setShowSummary] = useState(false);

  const applauseAudioRef = useRef<HTMLAudioElement | null>(null);
  const giftOpenAudioRef = useRef<HTMLAudioElement | null>(null);
  const giftSpinAudioRef = useRef<HTMLAudioElement | null>(null);
  
  // New Audio Refs
  const audioQuestionAppearRef = useRef<HTMLAudioElement | null>(null);
  const audioStudentSelectedRef = useRef<HTMLAudioElement | null>(null);
  const audioGiftOpenRef = useRef<HTMLAudioElement | null>(null);
  const audioMenuBgmRef = useRef<HTMLAudioElement | null>(null);
  const audioThinkingRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const boostedRefs = useRef<Set<HTMLAudioElement>>(new Set());

  const playWithBoost = (audio: HTMLAudioElement | null, boost: number = 2) => {
    if (!audio) return;
    
    if (!boostedRefs.current.has(audio)) {
      try {
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        const source = audioContextRef.current.createMediaElementSource(audio);
        const gainNode = audioContextRef.current.createGain();
        gainNode.gain.value = boost;
        source.connect(gainNode);
        gainNode.connect(audioContextRef.current.destination);
        boostedRefs.current.add(audio);
      } catch (e) {
        console.warn("Volume boost failed:", e);
      }
    }

    if (audioContextRef.current?.state === 'suspended') {
      audioContextRef.current.resume();
    }

    audio.currentTime = 0;
    audio.play().catch(e => console.log('Playback error:', e));
  };

  const [idleQuote, setIdleQuote] = useState(MOTIVATIONAL_QUOTES[0]);
  const [idleBg, setIdleBg] = useState(BACKGROUND_IMAGES[0]);

  const fireRealisticFireworks = useCallback(() => {
    const duration = 10 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };
    function randomInRange(min: number, max: number) { return Math.random() * (max - min) + min; }
    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 60 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  }, []);

  const fetchQuestionsFromSheet = async (sheetId: string, quizMode: boolean, lessonName?: string, chapter?: string) => {
    let url = '';
    const trimmedId = sheetId.trim();

    if (trimmedId.includes('/d/e/')) {
      url = trimmedId;
      if (!url.includes('output=csv')) {
        url += (url.includes('?') ? '&' : '?') + 'output=csv';
      }
    } else if (trimmedId.includes('/d/')) {
      const idMatch = trimmedId.match(/\/d\/([a-zA-Z0-9-_]+)/);
      const gidMatch = trimmedId.match(/[#&]gid=([0-9]+)/);
      const id = idMatch ? idMatch[1] : trimmedId;
      const gid = gidMatch ? gidMatch[1] : '0';
      url = `https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${gid}`;
    } else {
      url = `https://docs.google.com/spreadsheets/d/${trimmedId}/export?format=csv`;
    }

    console.log("Fetching questions from:", url);
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      console.error("Fetch failed with status:", res.status);
      if (res.status === 404) throw new Error(`Không tìm thấy file (404). Vui lòng kiểm tra lại ID hoặc Link Google Sheet.`);
      throw new Error(`Lỗi tải file (${res.status}). Vui lòng kiểm tra lại link/ID.`);
    }

    const text = await res.text();
    if (text.trim().startsWith('<') && text.toLowerCase().includes('html')) {
      throw new Error("Google Sheet chưa được cấp quyền! Vui lòng chọn 'Bất kỳ ai có liên kết' (Anyone with the link) ở mục Chia sẻ.");
    }

    const data = parseCSV(text);
    if (!data || data.length === 0) throw new Error("Sheet không có dữ liệu.");

    let startIndex = (data[0] && data[0][0] && data[0][0].toLowerCase().includes('câu')) ? 1 : 0;
    const qs: Question[] = [];
    const items: LessonItem[] = [];
    
    // Check if we are in quiz mode
    const isQuiz = quizMode;

    for (let i = startIndex; i < data.length; i++) {
      if (data[i] && data[i][0] && data[i][0].toString().trim() !== '') {
        const firstCol = data[i][0].toString().trim().toUpperCase();
        
        // Structured Lesson Mode Detection
        if (['ND', 'VD', 'SA', 'TF', 'TLN', 'TL'].includes(firstCol)) {
          const type = firstCol as LessonItemType;
          const content = data[i][1] || '';
          const solution = data[i][2] || '';
          let options: string[] = [];
          let mainContent = content;

          if (type === 'SA' || type === 'TF') {
            const parts = content.split('\\\\');
            mainContent = parts[0];
            options = parts.slice(1);
          }

          items.push({
            type,
            content: mainContent,
            solution,
            options: options.length > 0 ? options : undefined
          });

          // Add to questions for the wheel if it's a question type
          if (type !== 'ND') {
            qs.push({
              id: qs.length + 1,
              q: mainContent,
              a: solution,
              options: options.length > 0 ? options : undefined,
              shuffledOptions: options.length > 0 ? shuffleArray([...options]) : undefined,
              type: type === 'SA' ? 'quiz' : 'normal',
              lessonName,
              chapter
            });
          }
          continue;
        }

        if (isQuiz) {
          // Quiz Mode: A:Q, B:Correct, C,D,E:Wrong, F,G:Img1,2, H:Explanation
          const correctAns = data[i][1] || '';
          const wrong1 = data[i][2] || '';
          const wrong2 = data[i][3] || '';
          const wrong3 = data[i][4] || '';
          const options = [correctAns, wrong1, wrong2, wrong3].filter(o => o !== '');
          
          qs.push({
            id: i + 1 - startIndex,
            q: data[i][0],
            a: correctAns,
            options: options,
            shuffledOptions: shuffleArray([...options]),
            img: data[i][5] || '',
            img2: data[i][6] || '',
            h: data[i][7] || '', // Explanation
            type: 'quiz',
            lessonName,
            chapter
          });
        } else {
          // Normal Mode: A:Q, B:A, C:Img, D:Hint, E:Sub
          qs.push({
            id: i + 1 - startIndex,
            q: data[i][0],
            a: data[i][1] || '(Không có đáp án)',
            img: data[i][2] || '',
            h: data[i][3] || '',
            sub: data[i][4] || '',
            type: 'normal',
            lessonName,
            chapter
          });
        }
      }
    }
    return { questions: qs, items };
  };

  const initPools = useCallback(async (studentCount: number, questionCount: number, sheetId: string, lessons?: any[], quizMode?: boolean) => {
    setPoolStudents(Array.from({ length: studentCount }, (_, i) => i + 1));
    
    const activeLessons = lessons && lessons.length > 0 ? lessons : (sheetId ? [{ url: sheetId }] : []);
    const isQuiz = quizMode !== undefined ? quizMode : settings.quizMode;

    if (activeLessons.length > 0) {
      try {
        let allQs: Question[] = [];
        const updatedLessons = [...activeLessons];

        for (let i = 0; i < updatedLessons.length; i++) {
          const lesson = updatedLessons[i];
          if (lesson.url) {
            const { questions, items } = await fetchQuestionsFromSheet(lesson.url, isQuiz, lesson.name, lesson.chapter);
            allQs = [...allQs, ...questions];
            updatedLessons[i] = { ...lesson, items };
          }
        }
        
        // Update lessons in settings with fetched items
        setSettings(prev => ({ ...prev, lessons: updatedLessons }));
        
        // Re-index questions if multiple lessons are merged
        const indexedQs = allQs.map((q, idx) => ({ ...q, id: idx + 1 }));

        if (indexedQs.length === 0) throw new Error("Không tìm thấy câu hỏi nào hợp lệ trong các bài học.");
        setPoolQuestions(indexedQs);
        setAllQuestions(indexedQs);
      } catch(e: any) {
        console.error("Lỗi Google Sheet:", e);
        alert(`⚠️ LỖI TẢI BÀI HỌC:\n${e.message}\n\nĐang sử dụng bộ câu hỏi mặc định.`);
        const fallbackQs = Array.from({ length: questionCount }, (_, i) => ({ id: i + 1, q: `Câu hỏi mặc định số ${i + 1}`, a: `Đáp án ${i + 1}`, h: '' }));
        setPoolQuestions(fallbackQs);
        setAllQuestions(fallbackQs);
      }
    } else {
      const defaultQs = Array.from({ length: questionCount }, (_, i) => ({ id: i + 1, q: `Câu hỏi mặc định số ${i + 1}`, a: `Đáp án của câu hỏi ${i + 1}`, h: '' }));
      setPoolQuestions(defaultQs);
      setAllQuestions(defaultQs);
    }

    setAppState('idle');
    setCurrentResult({ student: null, question: null, questionData: null });
    setShowAnswer(false);
    setShowHint(false);
  }, []);

  const handlePreviewSheet = async (sheetId: string) => {
    if (!sheetId) {
      setPreviewQuestions(null);
      return;
    }
    setIsPreviewLoading(true);
    setPreviewQuestions(null);
    try {
      const { questions } = await fetchQuestionsFromSheet(sheetId, localSettings.quizMode);
      setPreviewQuestions(questions);
    } catch (e: any) {
      alert(`⚠️ LỖI XEM TRƯỚC:\n${e.message}`);
    } finally {
      setIsPreviewLoading(false);
    }
  };

  const handlePrintCurrentLesson = async () => {
    if (!localSettings.sheetId) return alert('Vui lòng chọn bài học hoặc nhập ID Google Sheet!');
    setIsPreviewLoading(true);
    try {
      const { questions } = await fetchQuestionsFromSheet(localSettings.sheetId, localSettings.quizMode);
      setPreviewQuestions(questions);
      setShowSettings(false);
      setShowPrintPreview(true);
    } catch (e: any) {
      alert(`⚠️ LỖI TẢI BÀI ĐỂ IN:\n${e.message}`);
    } finally {
      setIsPreviewLoading(false);
    }
  };

  // Initialize audios once
  useEffect(() => {
    applauseAudioRef.current = new Audio('https://actions.google.com/sounds/v1/crowds/light_applause.ogg');
    giftOpenAudioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2017/2017-preview.mp3');
    giftSpinAudioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2004/2004-preview.mp3');
    
    audioQuestionAppearRef.current = new Audio('https://www.dropbox.com/scl/fi/kd3lnsdz9363f4kkj9jtj/Playing-a-Game_8.mp3?rlkey=t3woy7wlbrecrtrtprglq4skb&st=hskzoj7s&dl=1');
    audioStudentSelectedRef.current = new Audio('https://www.dropbox.com/scl/fi/uqd9n7i34jzmv5qvhgk6s/Playing-a-Game_9.mp3?rlkey=e8kldtuceymh4i1hf5cno9fet&st=apzsemxq&dl=1');
    audioGiftOpenRef.current = new Audio('https://www.dropbox.com/scl/fi/z4jmemblukwlb27az2hj4/Playing-a-Game_7.mp3?rlkey=6upxulr42tpt0vlw65e1kc83a&st=93kbeqpy&dl=1');
    audioMenuBgmRef.current = new Audio('https://www.dropbox.com/scl/fi/75sr6ezmbgt1aic34eu7y/Playing-a-Game_6.mp3?rlkey=8btigt6vp60g3yhsfogmlf2cm&st=xjpajgt7&dl=1');
    audioThinkingRef.current = new Audio('https://www.dropbox.com/scl/fi/z2djfltw6d2sg832wfz5w/cauhoi.mp3?rlkey=wdooe22m88r1ln40ks04thdu2&st=hcj2g91l&dl=1');
    
    if (audioMenuBgmRef.current) audioMenuBgmRef.current.loop = true;
    if (audioThinkingRef.current) audioThinkingRef.current.loop = true;

    return () => {
      [applauseAudioRef, giftOpenAudioRef, giftSpinAudioRef, audioQuestionAppearRef, audioStudentSelectedRef, audioGiftOpenRef, audioMenuBgmRef, audioThinkingRef].forEach(ref => {
        if (ref.current) {
          ref.current.pause();
          ref.current.src = "";
        }
      });
    };
  }, []);

  useEffect(() => {
    initPools(settings.students, settings.questions, settings.sheetId, settings.lessons, settings.quizMode);
  }, [settings.students, settings.questions, settings.sheetId, settings.lessons, settings.quizMode, initPools]);

  // Handle state-based audio (BGM and Thinking)
  useEffect(() => {
    const playAudio = (audio: HTMLAudioElement | null) => {
      if (audio && !isMusicMuted) {
        audio.play().catch(e => console.log('Autoplay blocked or error:', e));
      }
    };
    
    const stopAudio = (audio: HTMLAudioElement | null) => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };

    if (appState === 'idle') {
      playAudio(audioMenuBgmRef.current);
      stopAudio(audioThinkingRef.current);
    } else if (appState === 'presentation' || appState === 'presentation_question_only') {
      stopAudio(audioMenuBgmRef.current);
      playAudio(audioThinkingRef.current);
      
      // Question appear sound after 3s in presentation mode
      if (appState === 'presentation') {
        const timer = setTimeout(() => {
          if (audioQuestionAppearRef.current) {
            audioQuestionAppearRef.current.currentTime = 0;
            audioQuestionAppearRef.current.play().catch(e => console.log(e));
          }
        }, 3000);
        return () => clearTimeout(timer);
      }
    } else {
      stopAudio(audioMenuBgmRef.current);
      stopAudio(audioThinkingRef.current);
    }
  }, [appState]);

  useEffect(() => {
    if (appState === 'idle') {
      setIdleQuote(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
      setIdleBg(BACKGROUND_IMAGES[Math.floor(Math.random() * BACKGROUND_IMAGES.length)]);
    }
  }, [appState]);

  useEffect(() => {
    localStorage.setItem('vtl_saved_sheets', JSON.stringify(savedSheets));
  }, [savedSheets]);

  useEffect(() => {
    if (showSettings) {
      setLocalSettings(settings);
    } else if (!showPrintPreview) {
      setPreviewQuestions(null);
    }
  }, [showSettings, showPrintPreview, settings]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      
      const key = e.key.toLowerCase();
      
      if (key === 'f') {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(err => console.log(err));
        } else if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }

      // Shortcuts for Presentation Mode & General
      if (key === '1') {
        if (appState === 'presentation' || appState === 'presentation_question_only' || appState === 'result' || appState === 'result_student_only') {
          handleSpinStudentOnly();
        } else if (appState === 'idle' || appState === 'completed') {
          handleSpin();
        }
      }
      if (key === '2') openGiftModal('reward');
      if (key === '3') openGiftModal('penalty');
      if (key === '4') {
        if (window.MathJax && window.MathJax.typesetPromise) {
          window.MathJax.typesetPromise().catch((err: any) => console.log(err));
        }
      }
      if (key === '5') handleNextQuestion();
      if (key === '6') setIsMusicMuted(prev => !prev);
      if (key === 's') {
        if (appState === 'presentation' || appState === 'presentation_question_only') {
          setShowAnswer(true);
        }
      }
      if (key === 'arrowright') {
        if (appState === 'presentation' || appState === 'presentation_question_only' || appState === 'result') {
          handleNextQuestion();
        }
      }
      if (key === 'arrowleft') {
        if (appState === 'presentation' || appState === 'presentation_question_only' || appState === 'result') {
          handlePrevQuestion();
        }
      }
      if (key === ' ') {
        if (appState === 'presentation' || appState === 'presentation_question_only') {
          e.preventDefault();
          setShowAnswer(true);
        }
      }
      if (key === '+' || key === '=') setQuestionFontSize(prev => Math.min(prev + 2, 120));
      if (key === '-' || key === '_') setQuestionFontSize(prev => Math.max(prev - 2, 12));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [appState, historyIndex, history, poolQuestions, poolStudents, settings, localSettings, showAnswer, showHint, questionFontSize, isMusicMuted, isQuestionMinimized]);

  const playApplause = () => {
    playWithBoost(applauseAudioRef.current, 4);
  };

  const playGiftOpen = () => {
    if (audioGiftOpenRef.current) {
      playWithBoost(audioGiftOpenRef.current, 4);
    } else if (giftOpenAudioRef.current) {
      playWithBoost(giftOpenAudioRef.current, 4);
    }
  };

  const playGiftSpin = () => {
    if (giftSpinAudioRef.current) {
      playWithBoost(giftSpinAudioRef.current, 3);
    }
  };

  const handlePreviewExam = async () => {
    setIsExamLoading(true);
    try {
      const { part1Url, part2Url, part3Url, numVersions = 1, startCode = 101 } = localSettings.exam;
      
      const fetchCSV = async (url: string) => {
        if (!url) return [];
        let finalUrl = url.trim();
        if (finalUrl.includes('/d/') && !finalUrl.includes('/d/e/')) {
          const match = finalUrl.match(/\/d\/([a-zA-Z0-9-_]+)/);
          if (match) finalUrl = `https://docs.google.com/spreadsheets/d/${match[1]}/gviz/tq?tqx=out:csv`;
        } else if (!finalUrl.startsWith('http')) {
          finalUrl = `https://docs.google.com/spreadsheets/d/${finalUrl}/gviz/tq?tqx=out:csv`;
        }
        const res = await fetch(finalUrl);
        const text = await res.text();
        return parseCSV(text).slice(1).filter(row => row[0]);
      };

      const rawP1 = await fetchCSV(part1Url || '');
      const rawP2 = await fetchCSV(part2Url || '');
      const rawP3 = await fetchCSV(part3Url || '');

      const versions: ExamData[] = [];

      for (let v = 0; v < numVersions; v++) {
        const currentCode = (startCode + v).toString();
        const p1Data: ExamPart1Question[] = [];
        const p2Data: ExamPart2Question[] = [];
        const p3Data: ExamPart3Question[] = [];

        // Process Part 1
        let p1Questions = [...rawP1];
        const p1Limit = localSettings.exam.part1Limit || 0;
        const mixMode = localSettings.exam.mixMode || 'random';

        if (mixMode === 'random') {
          p1Questions = shuffleArray(p1Questions);
          if (p1Limit > 0 && p1Limit < p1Questions.length) {
            p1Questions = p1Questions.slice(0, p1Limit);
          }
        } else {
          if (p1Limit > 0 && p1Limit < p1Questions.length) {
            p1Questions = p1Questions.slice(0, p1Limit);
          }
          p1Questions = shuffleArray(p1Questions);
        }

        p1Questions.forEach((row, idx) => {
          const options = [row[1] || '', row[2] || '', row[3] || '', row[4] || ''];
          // Randomize all 4 options for Part 1
          const shuffled = shuffleArray([...options]);
          
          const correctText = options[0]; // A is always correct in raw data
          const correctIdx = shuffled.indexOf(correctText);
          const labels = ['A', 'B', 'C', 'D'];
          
          p1Data.push({ 
            id: idx + 1, 
            q: row[0], 
            options: options,
            shuffledOptions: shuffled,
            a: labels[correctIdx],
            img: row[5] || '',
            img2: row[6] || '',
            explanation: row[7] || ''
          });
        });

        // Process Part 2
        let p2Questions = [...rawP2];
        const p2Limit = localSettings.exam.part2Limit || 0;
        if (mixMode === 'random') {
          p2Questions = shuffleArray(p2Questions);
          if (p2Limit > 0 && p2Limit < p2Questions.length) {
            p2Questions = p2Questions.slice(0, p2Limit);
          }
        } else {
          if (p2Limit > 0 && p2Limit < p2Questions.length) {
            p2Questions = p2Questions.slice(0, p2Limit);
          }
          p2Questions = shuffleArray(p2Questions);
        }

        p2Questions.forEach((row, idx) => {
          const originalOptions = [row[1] || '', row[2] || '', row[3] || '', row[4] || ''];
          const ansStr = (row[5] || '').trim().toUpperCase();
          // Extract only D and S characters from the string
          const ansChars = ansStr.replace(/[^DS]/g, '').split('');
          const originalAnswers = ansChars.map(char => char === 'D' ? 'Đ' : 'S');
          
          // Options a, b, c (indices 0, 1, 2) from columns B, C, D are shuffled
          const firstThree = [0, 1, 2].map(i => ({
            text: originalOptions[i],
            ans: originalAnswers[i] || 'S'
          }));
          
          const shuffledThree = shuffleArray(firstThree);
          
          // Option d (index 3) from column E is fixed at position 'd'
          const finalOptions = [
            ...shuffledThree.map(item => item.text),
            originalOptions[3]
          ];
          
          const finalAnswers = [
            ...shuffledThree.map(item => item.ans),
            originalAnswers[3] || 'S'
          ];

          // Format: a:đúng, b:sai, c:đúng, d:sai
          const labels = ['a', 'b', 'c', 'd'];
          const formattedAns = finalAnswers.map((ans, i) => `${labels[i]}:${ans === 'Đ' ? 'đúng' : 'sai'}`).join(', ');
          const ansRaw = finalAnswers.map(ans => ans === 'Đ' ? 'D' : 'S').join('');

          p2Data.push({ 
            id: idx + 1, 
            q: row[0], 
            options: finalOptions,
            a: formattedAns,
            ansRaw: ansRaw,
            img: row[6] || '',
            explanation: row[7] || ''
          });
        });

        // Process Part 3
        let p3Questions = [...rawP3];
        const p3Limit = localSettings.exam.part3Limit || 0;
        if (mixMode === 'random') {
          p3Questions = shuffleArray(p3Questions);
          if (p3Limit > 0 && p3Limit < p3Questions.length) {
            p3Questions = p3Questions.slice(0, p3Limit);
          }
        } else {
          if (p3Limit > 0 && p3Limit < p3Questions.length) {
            p3Questions = p3Questions.slice(0, p3Limit);
          }
          p3Questions = shuffleArray(p3Questions);
        }

        p3Questions.forEach((row, idx) => {
          p3Data.push({ 
            id: idx + 1, 
            q: row[0], 
            a: row[1] || '',
            img: row[2] || '',
            explanation: row[3] || ''
          });
        });

        versions.push({
          part1: p1Data,
          part2: p2Data,
          part3: p3Data,
          code: currentCode
        });
      }

      if (versions.length > 0) {
        setExamData({
          ...versions[0],
          versions: versions
        });
        setShowExamPreview(true);
        setShowSettings(false);
      }
    } catch (error) {
      console.error("Lỗi khi tải đề thi:", error);
      alert("Không thể tải dữ liệu đề thi. Vui lòng kiểm tra lại link Google Sheet.");
    } finally {
      setIsExamLoading(false);
    }
  };

  const handleApplySettings = () => {
    const s = parseInt(localSettings.students.toString());
    const q = parseInt(localSettings.questions?.toString() || '20');
    
    // Process lessons
    const processedLessons = (localSettings.lessons || []).map(lesson => {
      let url = lesson.url.trim();
      if (url.includes('/d/') && !url.includes('/d/e/')) {
        const match = url.match(/\/d\/([a-zA-Z0-9-_]+)/);
        if (match) url = match[1];
      }
      return { ...lesson, url };
    });

    let sId = (localSettings.sheetId || '').trim();
    if (sId.includes('/d/') && !sId.includes('/d/e/')) {
        const match = sId.match(/\/d\/([a-zA-Z0-9-_]+)/);
        if (match) sId = match[1];
    }

    if (s > 0 && q > 0) {
      setSettings({ ...localSettings, students: s, questions: q, sheetId: sId, lessons: processedLessons });
      setLocalSettings({ ...localSettings, sheetId: sId, lessons: processedLessons }); 
      
      // Force immediate reload if sheetId or lessons are present
      initPools(s, q, sId, processedLessons, localSettings.quizMode);
      
      setShowSettings(false);
    }
  };

  const handleUpdateItem = (type: 'rewards' | 'penalties', index: number, field: keyof RewardPenaltyItem, value: any) => {
     const newItems = [...localSettings[type]];
     newItems[index] = { ...newItems[index], [field]: value };
     setLocalSettings({ ...localSettings, [type]: newItems });
  };

  const handleAddItem = (type: 'rewards' | 'penalties') => {
     const newItem: RewardPenaltyItem = { id: Date.now().toString(), text: "Mục mới", icon: "✨", color: "from-blue-500 to-purple-500", weight: 10 };
     setLocalSettings({ ...localSettings, [type]: [...localSettings[type], newItem] });
  };

  const handleRemoveItem = (type: 'rewards' | 'penalties', index: number) => {
     const newItems = localSettings[type].filter((_, i) => i !== index);
     setLocalSettings({ ...localSettings, [type]: newItems });
  };

  const handleAddSuggestedReward = (sug: any) => {
     const newItem: RewardPenaltyItem = { 
       id: (Date.now() + Math.random()).toString(), 
       text: sug.text, 
       icon: sug.icon, 
       color: "from-blue-500 to-purple-500", 
       weight: sug.weight 
     };
     setLocalSettings({ ...localSettings, rewards: [...localSettings.rewards, newItem] });
  };

  const handleAddLesson = () => {
    const newLesson = { id: Date.now().toString(), name: `Bài học ${localSettings.lessons.length + 1}`, url: '' };
    setLocalSettings(prev => ({ ...prev, lessons: [...prev.lessons, newLesson] }));
  };

  const handleRemoveLesson = (index: number) => {
    const newLessons = localSettings.lessons.filter((_, i) => i !== index);
    setLocalSettings(prev => ({ ...prev, lessons: newLessons }));
  };

  const handleCombineAndPrint = async () => {
    const selectedLessons = localSettings.lessons.filter(l => l.selectedForPrint);
    if (selectedLessons.length === 0) return alert("Vui lòng chọn ít nhất một bài học để in!");
    
    setIsPreviewLoading(true);
    try {
      let combinedQs: Question[] = [];
      for (const lesson of selectedLessons) {
        const { questions } = await fetchQuestionsFromSheet(lesson.url, localSettings.quizMode, lesson.name, lesson.chapter);
        combinedQs = [...combinedQs, ...questions];
      }
      
      if (combinedQs.length === 0) throw new Error("Không tìm thấy câu hỏi nào trong các bài đã chọn.");
      
      // Re-index to ensure unique IDs and keys
      const indexedQs = combinedQs.map((q, idx) => ({ ...q, id: idx + 1 }));
      
      const uniqueChapters = Array.from(new Set(selectedLessons.map(l => l.chapter).filter(Boolean)));
      const combinedTitle = uniqueChapters.length === 1
        ? uniqueChapters[0]
        : selectedLessons.length > 1 
          ? `KẾT HỢP: ${selectedLessons.map(l => l.name).join(' - ')}`
          : selectedLessons[0].name;

      setLocalSettings(prev => ({
        ...prev,
        printSettings: {
          ...prev.printSettings,
          title: combinedTitle
        }
      }));
      
      setPreviewQuestions(indexedQs);
      setAllQuestions(indexedQs);
      setShowPrintPreview(true);
      setShowSettings(false);
    } catch (e: any) {
      alert(`⚠️ LỖI KẾT HỢP IN:\n${e.message}`);
    } finally {
      setIsPreviewLoading(false);
    }
  };

  const handleUpdateLesson = (index: number, field: string, value: any) => {
    const newLessons = [...localSettings.lessons];
    newLessons[index] = { ...newLessons[index], [field]: value };
    setLocalSettings(prev => ({ ...prev, lessons: newLessons }));
  };

  const handleSaveToLibrary = () => {
    let currentId = (localSettings.sheetId || '').trim();
    if (currentId.includes('/d/') && !currentId.includes('/d/e/')) {
        const match = currentId.match(/\/d\/([a-zA-Z0-9-_]+)/);
        if (match) currentId = match[1];
    }
    if (!currentId) return alert('Vui lòng nhập ID Google Sheet trước khi lưu!');
    if (!saveForm.name.trim()) return alert('Vui lòng nhập Tên bài học!');
    
    const newSheet: SavedSheet = { 
       id: currentId, 
       name: saveForm.name.trim(), 
       grade: saveForm.grade, 
       timestamp: Date.now(),
       rewards: localSettings.rewards,
       penalties: localSettings.penalties
    };
    setSavedSheets(prev => [...prev.filter(s => s.id !== currentId), newSheet]);
    setSaveForm(prev => ({ ...prev, name: '' }));
    setExpandedGrades(prev => ({...prev, [saveForm.grade]: true}));
    setLocalSettings(prev => ({ ...prev, sheetId: currentId }));
  };

  const handleDeleteSavedSheet = (id: string) => {
    if(window.confirm('Bạn có chắc chắn muốn xoá bài học này khỏi thư viện?')) {
      setSavedSheets(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleLoadSavedSheet = (id: string) => {
    const sheet = savedSheets.find(s => s.id === id);
    if (sheet) {
       setLocalSettings(prev => ({ 
          ...prev, 
          sheetId: id,
          rewards: sheet.rewards || DEFAULT_REWARDS,
          penalties: sheet.penalties || DEFAULT_PENALTIES
       }));
    }
  };

  const toggleGradeTree = (grade: string) => {
    setExpandedGrades(prev => ({...prev, [grade]: !prev[grade]}));
  };

  const addToHistory = (result: SpinResult) => {
    const newHistory = [...history.slice(0, historyIndex + 1), result];
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const handlePrevQuestion = () => {
    if (historyIndex > 0) {
      const prevIndex = historyIndex - 1;
      setHistoryIndex(prevIndex);
      setCurrentResult(history[prevIndex]);
      setAppState('presentation');
      setShowAnswer(false);
      setSelectedAnswer(null);
      setIsAnswerFocused(false);
      setIsQuestionMinimized(false);
      setShowHint(false);
    }
  };

  // --- QUAY SỐ THƯỜNG ---
  const handleSpin = async () => {
    if (appState === 'spinning') return;
    if (poolQuestions.length === 0) return;

    let currentStudentsPool = [...poolStudents];
    const sIdx = Math.floor(Math.random() * currentStudentsPool.length);
    const qIdx = Math.floor(Math.random() * poolQuestions.length);
    
    const targetStudent = currentStudentsPool[sIdx];
    const targetQuestion = poolQuestions[qIdx];

    const newPoolQuestions = poolQuestions.filter((_, i) => i !== qIdx);
    setPoolQuestions(newPoolQuestions);
    const result = { student: targetStudent, question: targetQuestion.id, questionData: targetQuestion };
    setCurrentResult(result);
    addToHistory(result);
    
    setAppState('spinning');
    await sleep(4000); 
    
    setAppState('result');
    if (audioStudentSelectedRef.current) {
      audioStudentSelectedRef.current.currentTime = 0;
      audioStudentSelectedRef.current.play().catch(e => console.log(e));
    }
    playApplause();
    confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
    
    setTimeout(() => {
      setAppState('presentation');
      setShowAnswer(false);
      setSelectedAnswer(null);
      setIsAnswerFocused(false);
      setIsQuestionMinimized(false);
      setShowHint(false);
    }, 2500);
  };

  // --- TRÌNH CHIẾU CÂU HỎI TRƯỚC ---
  const handlePresentQuestionFirst = () => {
     if (poolQuestions.length === 0) return;
     
     const qIdx = Math.floor(Math.random() * poolQuestions.length);
     const targetQuestion = poolQuestions[qIdx];
     const newPoolQuestions = poolQuestions.filter((_, i) => i !== qIdx);
     
     setPoolQuestions(newPoolQuestions);
     const result = { student: null, question: targetQuestion.id, questionData: targetQuestion };
     setCurrentResult(result);
     addToHistory(result);
     
     setAppState('presentation_question_only');
     setShowAnswer(false);
     setSelectedAnswer(null);
     setIsAnswerFocused(false);
     setIsQuestionMinimized(false);
     setShowHint(false);
  };

  // --- QUAY TÌM NGƯỜI TRẢ LỜI CHO CHẾ ĐỘ TRÌNH CHIẾU ---
  const handleSpinStudentOnly = async () => {
     if (appState === 'spinning_student_only' || appState === 'spinning') return;
     if (poolStudents.length === 0) return;
     
     let currentStudentsPool = [...poolStudents];
     const sIdx = Math.floor(Math.random() * currentStudentsPool.length);
     const targetStudent = currentStudentsPool[sIdx];
     
     const updatedResult = { ...currentResult, student: targetStudent };
     setCurrentResult(updatedResult);
     // Update current history entry with student
     if (historyIndex >= 0) {
       const newHistory = [...history];
       newHistory[historyIndex] = updatedResult;
       setHistory(newHistory);
     }

     setAppState('spinning_student_only');
     
     await sleep(3800);
     
     setAppState('result_student_only');
     if (audioStudentSelectedRef.current) {
        audioStudentSelectedRef.current.currentTime = 0;
        audioStudentSelectedRef.current.play().catch(e => console.log(e));
     }
     playApplause();
     confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
     
     setTimeout(() => {
        setAppState('presentation');
     }, 2500);
  };

  // --- TIẾN TỚI CÂU HỎI TIẾP THEO (BỎ QUA QUAY) ---
  const handleNextQuestion = () => {
    if (historyIndex < history.length - 1) {
      const nextIndex = historyIndex + 1;
      setHistoryIndex(nextIndex);
      setCurrentResult(history[nextIndex]);
      setAppState('presentation');
      setShowAnswer(false);
      setSelectedAnswer(null);
      setIsAnswerFocused(false);
      setIsQuestionMinimized(false);
      setShowHint(false);
      return;
    }

    if (poolQuestions.length === 0) {
      setAppState('completed');
      fireRealisticFireworks();
      playApplause();
      return;
    }

    const qIdx = Math.floor(Math.random() * poolQuestions.length);
    const targetQuestion = poolQuestions[qIdx];
    const newPoolQuestions = poolQuestions.filter((_, i) => i !== qIdx);
    
    // Chọn ngẫu nhiên học sinh luôn
    const sIdx = Math.floor(Math.random() * poolStudents.length);
    const targetStudent = poolStudents[sIdx];

    setPoolQuestions(newPoolQuestions);
    const result = { student: targetStudent, question: targetQuestion.id, questionData: targetQuestion };
    setCurrentResult(result);
    addToHistory(result);
    
    setAppState('presentation');
    setShowAnswer(false);
    setSelectedAnswer(null);
    setIsAnswerFocused(false);
    setIsQuestionMinimized(false);
    setShowHint(false);
  };

  const handleContinue = () => {
    setIsAnswerFocused(false);
    setIsQuestionMinimized(false);
    if (poolQuestions.length === 0) {
      setAppState('completed');
      fireRealisticFireworks();
      playApplause();
    } else {
      setAppState('idle');
    }
  };

  const openGiftModal = (type: 'reward' | 'penalty') => {
    const fullList = type === 'reward' ? REWARD_BOXES : PENALTY_BOXES;
    // Shuffle and pick 4 random boxes from the 12 available
    const shuffled = [...fullList].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 4);
    
    setGiftModal({ 
      show: true, 
      type, 
      status: 'menu', 
      activeIndex: -1, 
      revealedBoxIndex: -1, 
      finalGift: null,
      selectedBoxes: selected
    });
  };
  const handleOpenSpecificGift = async (boxIndex: number) => {
    if (giftModal.status !== 'menu') return;

    setGiftModal(prev => ({ ...prev, status: 'opening', revealedBoxIndex: boxIndex, activeIndex: boxIndex }));
    playGiftOpen();
    await sleep(2000);

    const currentPool = giftModal.type === 'reward' ? settings.rewards : settings.penalties;
    const selectedGift = getWeightedRandom(currentPool) as RewardPenaltyItem;

    setGiftModal(prev => ({ 
      ...prev, 
      status: 'revealed', 
      finalGift: selectedGift 
    }));
    
    setSessionResults(prev => [...prev, {
      id: (Date.now() + Math.random()).toString(),
      student: currentResult.student || 'Khách',
      type: giftModal.type,
      gift: selectedGift.text,
      icon: selectedGift.icon
    }]);

    confetti({ particleCount: 250, spread: 150, origin: { y: 0.5 } });
    if (selectedGift.text.includes("ĐIỂM CỘNG") || selectedGift.text.includes("VỖ TAY")) {
      playApplause();
    }
  };

  const handleSpinGift = async () => {
    if (giftModal.status !== 'menu' && giftModal.status !== 'revealed') return;

    setGiftModal(prev => ({ ...prev, status: 'spinning', activeIndex: -1, revealedBoxIndex: -1, finalGift: null }));
    
    const spinDuration = 4000; 
    const startTime = Date.now();
    let delay = 50;
    let currentIndex = 0;
    
    const BOXES_LIST = giftModal.selectedBoxes;
    const winnerBoxIndex = Math.floor(Math.random() * BOXES_LIST.length);
    
    const currentPool = giftModal.type === 'reward' ? settings.rewards : settings.penalties;
    const selectedGift = getWeightedRandom(currentPool) as RewardPenaltyItem;

    while (Date.now() - startTime < spinDuration) {
      currentIndex = (currentIndex + 1) % BOXES_LIST.length;
      setGiftModal(prev => ({ ...prev, activeIndex: currentIndex }));
      playGiftSpin();
      await sleep(delay);
      
      const elapsed = Date.now() - startTime;
      if (elapsed > 1500) delay += 10; 
      if (elapsed > 2500) delay += 30; 
    }

    while (currentIndex !== winnerBoxIndex) {
       currentIndex = (currentIndex + 1) % BOXES_LIST.length;
       setGiftModal(prev => ({ ...prev, activeIndex: currentIndex }));
       playGiftSpin();
       await sleep(delay);
       delay += 60; 
    }

    setGiftModal(prev => ({ 
      ...prev, 
      status: 'revealed', 
      activeIndex: winnerBoxIndex, 
      revealedBoxIndex: winnerBoxIndex, 
      finalGift: selectedGift 
    }));
    playGiftOpen();
    
    setSessionResults(prev => [...prev, {
      id: (Date.now() + Math.random()).toString(),
      student: currentResult.student || 'Khách',
      type: giftModal.type,
      gift: selectedGift.text,
      icon: selectedGift.icon
    }]);

    confetti({ particleCount: 250, spread: 150, origin: { y: 0.5 } });
    if (selectedGift.text.includes("ĐIỂM CỘNG") || selectedGift.text.includes("VỖ TAY")) {
      playApplause();
    }
  };

  const handleExportImage = () => {
     const captureEl = document.getElementById('summary-capture');
     const scroller = document.getElementById('summary-scroll');
     if (!captureEl || !scroller) return;
     
     const oldAspect = captureEl.style.aspectRatio;
     const oldOverflow = scroller.style.overflowY;
     
     captureEl.style.aspectRatio = 'auto';
     scroller.style.overflowY = 'visible';
     
     html2canvas(captureEl, { backgroundColor: '#0f172a', scale: 2 }).then(canvas => {
       const link = document.createElement('a');
       link.download = `TongKet_HocTap_ThayLuc_${Date.now()}.png`;
       link.href = canvas.toDataURL('image/png');
       link.click();
       
       captureEl.style.aspectRatio = oldAspect;
       scroller.style.overflowY = oldOverflow;
     });
  };

  return (
    <>
      <div className={`min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col relative overflow-hidden ${showPrintPreview ? 'hidden print:hidden' : 'hide-on-print'}`}>
        
        {/* Background Decor */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[100px]"></div>
        </div>

        {/* Màn Hình Hoàn Thành */}
        {appState === 'completed' && (
          <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-slate-950/95 backdrop-blur-xl animate-in fade-in duration-1000 p-4">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 mb-12 text-center drop-shadow-[0_0_20px_rgba(236,72,153,0.5)] animate-bounce leading-tight">
              🎉 Chúc mừng các em đã hoàn thành <br/> bài học tuyệt vời này! 🎉
            </h1>
            <div className="text-[150px] md:text-[250px] sunflower-bloom drop-shadow-[0_0_80px_rgba(250,204,21,0.5)] relative">
              🌻
              <div className="absolute inset-0 bg-yellow-400/20 blur-3xl rounded-full"></div>
            </div>
            <div className="flex gap-4 mt-16">
              <button onClick={() => setShowSummary(true)} className="px-8 py-4 bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 rounded-full text-indigo-300 font-bold text-xl backdrop-blur-sm transition-all hover:scale-105 flex items-center gap-2">
                <IconList /> Xem Tổng Kết
              </button>
              <button onClick={() => setShowSettings(true)} className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 rounded-full text-white font-bold text-xl backdrop-blur-sm transition-all hover:scale-105 flex items-center gap-2">
                <IconSettings /> Cài đặt bài mới
              </button>
            </div>
          </div>
        )}

        {/* Header (Redesigned Toolbar) */}
        <header className="relative z-10 flex items-center justify-between p-4 md:px-8 border-b border-slate-800 bg-slate-950/60 backdrop-blur-lg">
          <div className="flex items-center gap-3">
            <div className="vtl-logo w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-blue-600 rounded-full border border-white text-white font-black text-sm md:text-base tracking-tighter shadow-lg">VTL</div>
            <h1 className="text-xl md:text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 hidden sm:block">
              Vòng quay học tập tích cực
            </h1>
          </div>
          
          <div className="flex items-center gap-2 md:gap-3">
            <button 
              onClick={() => openGiftModal('reward')} 
              className="group flex items-center gap-0 px-3 py-2 bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 border border-pink-500/30 rounded-full transition-all text-sm font-semibold backdrop-blur-md hover:scale-105"
              title="Phần thưởng (Phím 2)"
            >
              <IconGift /> 
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out whitespace-nowrap">
                Thưởng
              </span>
            </button>
            <button 
              onClick={() => openGiftModal('penalty')} 
              className="group flex items-center gap-0 px-3 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-full transition-all text-sm font-semibold backdrop-blur-md hover:scale-105"
              title="Hình phạt (Phím 3)"
            >
              <IconSkull /> 
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out whitespace-nowrap">
                Phạt
              </span>
            </button>
            <button 
              onClick={() => {
                if (window.MathJax && window.MathJax.typesetPromise) {
                  window.MathJax.typesetPromise().catch((err: any) => console.log(err));
                }
              }}
              className="group flex items-center gap-0 px-3 py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full transition-all text-sm font-semibold backdrop-blur-md hover:scale-105"
              title="Làm mới tất cả công thức toán (Phím 4)"
            >
              <IconRefresh /> 
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out whitespace-nowrap">
                Làm mới Math
              </span>
            </button>
            <button 
              onClick={() => setIsMusicMuted(prev => !prev)} 
              className={`flex items-center justify-center w-10 h-10 rounded-full transition-all border ${isMusicMuted ? 'bg-slate-800 text-slate-500 border-slate-700' : 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20'}`}
              title={isMusicMuted ? "Bật nhạc (Phím 6)" : "Tắt nhạc (Phím 6)"}
            >
              {isMusicMuted ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v10H5v-4"/><path d="M15 15v4h-4v-4"/><path d="M18 17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10Z"/><path d="M17 9l3-3"/><path d="M21 9l-3-3"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
              )}
            </button>
            <button onClick={() => setShowSummary(true)} className="group flex items-center gap-0 px-3 py-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-full transition-all text-sm font-semibold backdrop-blur-md hover:scale-105">
              <IconList /> 
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out whitespace-nowrap">
                Tổng kết
              </span>
            </button>
            <button onClick={() => setShowExamSettings(true)} className="group flex items-center gap-0 px-3 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full transition-all text-sm font-semibold backdrop-blur-md hover:scale-105">
              <IconPrint /> 
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out whitespace-nowrap">
                Thi THPT
              </span>
            </button>
            <button onClick={() => setShowSettings(true)} className="group flex items-center gap-0 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-full transition-all text-sm font-semibold backdrop-blur-md hover:scale-105">
              <IconSettings /> 
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out whitespace-nowrap">
                Cài đặt
              </span>
            </button>
            <button onClick={() => setShowHelp(true)} className="group flex items-center gap-0 px-3 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full transition-all text-sm font-semibold backdrop-blur-md hover:scale-105 ml-1 md:ml-2">
              <IconHelp /> 
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out whitespace-nowrap">
                Hướng dẫn
              </span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className={`flex-1 relative z-10 flex flex-col items-center justify-center ${(appState === 'presentation' || appState === 'presentation_question_only') ? 'p-2 md:p-4 w-full max-w-full' : 'p-4 md:p-6 lg:p-8'}`}>
          
          {(appState === 'presentation' || appState === 'presentation_question_only') ? (
              <div className="w-full min-h-[85vh] bg-slate-900 border-2 border-blue-500/50 rounded-[2rem] md:rounded-[3rem] shadow-[0_0_50px_rgba(59,130,246,0.15)] flex flex-col items-center justify-center p-4 md:p-8 lg:p-10 relative pt-12 animate-in fade-in zoom-in-95 duration-500">
                
                <button onClick={handleContinue} className="absolute top-6 right-6 p-3 bg-slate-800/50 hover:bg-red-500/80 rounded-full text-slate-300 hover:text-white transition-colors z-40" title="Đóng và Về Trạng Thái Chờ">
                   <IconX />
                </button>

                {currentResult.questionData?.h && !showAnswer && (
                  <div className="absolute top-8 left-8 z-30 flex flex-col items-start">
                    <button onClick={() => setShowHint(!showHint)} className={`p-4 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(250,204,21,0.6)] ${showHint ? 'bg-yellow-500 text-slate-900 scale-110 shadow-[0_0_30px_rgba(250,204,21,0.8)]' : 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/40 hover:scale-110 animate-pulse'}`} title="Xem Gợi Ý"><IconLightbulb /></button>
                    {showHint && (
                      <div className="mt-4 max-w-2xl md:max-w-4xl lg:max-w-5xl w-[85vw] max-h-[50vh] overflow-y-auto custom-scroll bg-slate-800/95 border-2 border-yellow-500/50 p-6 md:p-8 rounded-3xl shadow-[0_0_40px_rgba(250,204,21,0.2)] animate-in fade-in slide-in-from-top-4 text-left backdrop-blur-md z-50">
                        <div className="sticky top-0 bg-slate-800/95 z-10 text-yellow-400 font-bold mb-4 uppercase tracking-widest text-lg border-b border-yellow-500/30 pb-3 flex items-center gap-2"><IconLightbulb /> Gợi ý giải</div>
                        <div className="text-white text-2xl md:text-3xl lg:text-4xl leading-relaxed"><MathText text={currentResult.questionData.h} watch={showHint} /></div>
                      </div>
                    )}
                  </div>
                )}

                {appState === 'presentation' && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex justify-center items-center">
                    <LaurelWreath />
                    <div className="relative z-10 w-36 h-36 md:w-40 md:h-40 bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-600 rounded-full flex items-center justify-center border-4 border-slate-900 shadow-2xl">
                      <span className="text-6xl md:text-7xl font-black text-slate-900 drop-shadow-md">{currentResult.student}</span>
                    </div>
                  </div>
                )}

                <div className={`flex-1 w-full flex flex-col items-center text-center overflow-y-auto custom-scroll justify-start pt-0`}>
                  {/* Menu tối giản & Reload */}
                  <div className="absolute top-4 left-4 z-40 flex gap-2">
                    <button 
                      onClick={() => setQuestionFontSize(prev => Math.min(prev + 2, 120))}
                      className="p-3 rounded-xl bg-slate-800/50 text-slate-400 hover:bg-slate-700 transition-all"
                      title="Tăng cỡ chữ (+)"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </button>
                    <button 
                      onClick={() => setQuestionFontSize(prev => Math.max(prev - 2, 12))}
                      className="p-3 rounded-xl bg-slate-800/50 text-slate-400 hover:bg-slate-700 transition-all"
                      title="Giảm cỡ chữ (-)"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </button>
                    <button 
                      onClick={() => setIsQuestionMinimized(!isQuestionMinimized)}
                      className={`p-3 rounded-xl transition-all duration-300 ${isQuestionMinimized ? 'bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]' : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700'}`}
                      title="Chế độ tối giản"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/></svg>
                    </button>
                    <div className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-widest border flex items-center justify-center h-[48px] ${settings.quizMode ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' : 'bg-blue-500/20 text-blue-400 border-blue-500/30'}`}>
                      {settings.quizMode ? '🎯 Quiz' : '📝 Tự luận'}
                    </div>
                  </div>

                  {/* Top Half: Question & Images */}
                  <div className={`flex flex-col items-center justify-start w-full transition-all duration-700 ease-in-out ${isAnswerFocused || isQuestionMinimized ? 'flex-none h-auto min-h-[15vh] max-h-[30vh] opacity-100 scale-100 bg-slate-800/30 border-b border-slate-700/50 px-4 py-4' : 'flex-none min-h-[45vh] px-2 pt-4'} gap-4`}>
                    <div 
                      className={`${isAnswerFocused || isQuestionMinimized ? 'text-xl md:text-2xl lg:text-3xl text-left w-full max-w-[98%] mx-auto' : ''} font-semibold leading-normal text-white transition-all duration-700`}
                      style={!(isAnswerFocused || isQuestionMinimized) ? { fontSize: `${questionFontSize}px` } : {}}
                    >
                      <MathText text={currentResult.questionData?.q || ''} watch={[isAnswerFocused, isQuestionMinimized, showAnswer, questionFontSize]} />
                    </div>
                    
                    {currentResult.questionData?.img && !isQuestionMinimized && (
                      <div className={`mt-6 mb-4 flex justify-center gap-4 animate-in fade-in zoom-in duration-700 ${isAnswerFocused ? 'max-h-[20vh]' : 'max-h-[40vh]'}`}>
                        <img 
                          src={currentResult.questionData.img} 
                          alt="Hình minh họa 1" 
                          className="max-w-full max-h-full object-contain rounded-2xl border-4 border-white/10 shadow-2xl"
                          referrerPolicy="no-referrer"
                        />
                        {currentResult.questionData.img2 && (
                          <img 
                            src={currentResult.questionData.img2} 
                            alt="Hình minh họa 2" 
                            className="max-w-full max-h-full object-contain rounded-2xl border-4 border-white/10 shadow-2xl"
                            referrerPolicy="no-referrer"
                          />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Bottom Half: Options or Answer */}
                  <div className={`flex-1 w-full flex flex-col items-center justify-center px-4 py-6 ${isAnswerFocused || isQuestionMinimized ? 'pt-8' : ''}`}>
                    {/* Quiz Options */}
                    {currentResult.questionData?.type === 'quiz' && currentResult.questionData.shuffledOptions && !isQuestionMinimized && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full px-2 md:px-4">
                        {currentResult.questionData.shuffledOptions.map((opt, idx) => {
                          const label = String.fromCharCode(65 + idx); // A, B, C, D
                          const isCorrect = opt === currentResult.questionData?.a;
                          const isSelected = selectedAnswer === opt;
                          
                          let cardStyle = 'bg-slate-800/60 border-slate-700 hover:border-blue-500 hover:bg-slate-800 shadow-xl cursor-pointer';
                          let labelStyle = 'bg-slate-700 text-slate-300';

                          if (showAnswer) {
                            if (isCorrect) {
                              cardStyle = 'bg-emerald-500/20 border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.4)]';
                              labelStyle = 'bg-emerald-500 text-white';
                            } else if (isSelected) {
                              cardStyle = 'bg-red-500/20 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)]';
                              labelStyle = 'bg-red-500 text-white';
                            } else {
                              cardStyle = 'bg-slate-800/40 border-slate-700 opacity-30';
                              labelStyle = 'bg-slate-700 text-slate-500';
                            }
                          } else if (isSelected) {
                            if (isCorrect) {
                              cardStyle = 'bg-emerald-500/20 border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.4)]';
                              labelStyle = 'bg-emerald-500 text-white';
                            } else {
                              cardStyle = 'bg-red-500/20 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)]';
                              labelStyle = 'bg-red-500 text-white';
                            }
                          }

                          return (
                            <div 
                              key={idx} 
                              onClick={() => {
                                if (!showAnswer) {
                                  setSelectedAnswer(opt);
                                  if (opt === currentResult.questionData?.a) {
                                    setShowAnswer(true);
                                    playApplause();
                                    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
                                  }
                                }
                              }}
                              className={`p-6 md:p-8 rounded-3xl border-4 transition-all text-left flex items-center gap-6 ${cardStyle}`}
                            >
                              <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center font-black shrink-0 text-xl md:text-2xl ${labelStyle}`}>
                                {label}
                              </div>
                              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight flex-1">
                                <MathText text={opt} watch={[showAnswer]} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {!showAnswer && !isQuestionMinimized && currentResult.questionData?.sub && (
                      <div className="text-2xl md:text-4xl lg:text-5xl text-slate-400 italic font-light animate-in fade-in duration-500 w-full px-2 max-w-none mt-4">
                        <MathText text={currentResult.questionData.sub} watch={[isAnswerFocused, isQuestionMinimized, showAnswer]} />
                      </div>
                    )}
                  
                    {showAnswer && (
                      <div className={`w-full max-w-5xl mx-auto transition-all duration-700 ${isAnswerFocused ? 'fixed inset-0 z-[200] bg-slate-950 p-6 md:p-12 flex flex-col' : 'mt-4 max-h-[50vh] flex flex-col'}`}>
                        <div className={`bg-slate-800/40 backdrop-blur-md border-2 border-green-500/30 rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative flex flex-col overflow-hidden ${isAnswerFocused ? 'flex-1' : 'min-h-[250px]'}`}>
                          <div className="absolute top-6 right-8 flex items-center gap-4 z-10">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setIsAnswerFocused(!isAnswerFocused);
                              }}
                              className="p-3 rounded-xl bg-slate-700/50 text-slate-300 hover:bg-slate-600 transition-all flex items-center gap-2 text-sm font-bold"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                              {isAnswerFocused ? 'Thu nhỏ' : 'Phóng to'}
                            </button>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                if (window.MathJax && window.MathJax.typesetPromise) {
                                  window.MathJax.typesetPromise().catch((err: any) => console.log(err));
                                }
                              }}
                              className="p-3 rounded-xl bg-slate-700/50 text-slate-300 hover:bg-slate-600 transition-all flex items-center gap-2 text-sm font-bold"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
                              Làm mới
                            </button>
                          </div>
                          
                          <div className="flex-1 overflow-y-auto custom-scroll pr-4">
                            <span className={`text-slate-500 uppercase tracking-widest font-black block transition-all duration-700 ${isAnswerFocused ? 'text-2xl md:text-3xl mb-6' : 'text-xl md:text-2xl mb-4'}`}>Đáp Án</span>
                            <div className={`font-bold text-green-400 animate-in slide-in-from-bottom-8 fade-in duration-500 transition-all duration-700 flex items-start justify-center text-left ${isAnswerFocused ? 'text-[32px] md:text-4xl lg:text-5xl leading-relaxed' : 'text-4xl md:text-6xl lg:text-7xl'}`}>
                              <div className="w-full break-words py-4 pl-8 border-l-4 border-green-500/30 ml-2">
                                <MathText text={currentResult.questionData?.a || ''} watch={[isAnswerFocused, showAnswer]} />
                              </div>
                            </div>

                            {currentResult.questionData?.h && (
                              <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                                <span className="text-yellow-500/70 uppercase tracking-widest font-black block text-lg md:text-xl mb-4 flex items-center gap-2">
                                  <IconLightbulb /> Lời giải chi tiết
                                </span>
                                <div className="text-white/90 text-xl md:text-2xl lg:text-3xl leading-relaxed pl-8 border-l-4 border-yellow-500/20">
                                  <MathText text={currentResult.questionData.h} watch={[showAnswer, isAnswerFocused]} />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                  {/* Floating Action & Shortcut Menu */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-slate-900/90 backdrop-blur-xl px-6 py-2.5 rounded-full border border-white/20 shadow-[0_0_30px_rgba(0,0,0,0.5)] z-50 whitespace-nowrap animate-in slide-in-from-bottom-4 duration-700">
                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 mr-2 border-r border-white/10 pr-4">
                      {appState === 'presentation_question_only' ? (
                         <button onClick={handleSpinStudentOnly} className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full text-sm font-bold transition-all flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95">
                            <IconPlay /> Quay Chọn HS
                         </button>
                      ) : (
                         <div className="flex items-center gap-3">
                           <button 
                             onClick={handlePrevQuestion} 
                             disabled={historyIndex <= 0}
                             className="w-8 h-8 flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-full transition-all disabled:opacity-30"
                             title="Câu trước (←)"
                           >
                             <IconChevronLeft />
                           </button>

                           {!showAnswer && (
                             <button onClick={() => setShowAnswer(true)} className="px-6 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-sm font-bold transition-all shadow-lg hover:scale-105 active:scale-95">
                               Xem Đáp Án
                             </button>
                           )}
                           
                           {showAnswer && (
                             <button onClick={handleContinue} className="px-4 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-full text-sm font-bold transition-all shadow-lg hover:scale-105 active:scale-95">
                               Tiếp Tục Quay
                             </button>
                           )}

                           <button 
                             onClick={handleNextQuestion} 
                             className="w-8 h-8 flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-full transition-all"
                             title="Câu sau (→)"
                           >
                             <IconChevronRight />
                           </button>
                         </div>
                      )}
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-slate-400">
                        <span className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-white">1</span> Quay HS
                      </div>
                      <div className="w-px h-3 bg-slate-700"></div>
                      <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-slate-400">
                        <span className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-white">2</span> Thưởng
                      </div>
                      <div className="w-px h-3 bg-slate-700"></div>
                      <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-slate-400">
                        <span className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-white">3</span> Phạt
                      </div>
                      <div className="w-px h-3 bg-slate-700"></div>
                      <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-slate-400">
                        <span className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-white">5</span> Tiếp
                      </div>
                      <div className="w-px h-3 bg-slate-700"></div>
                      <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-slate-400">
                        <span className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-white">S</span> Đáp án
                      </div>
                      <div className="w-px h-3 bg-slate-700"></div>
                      <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-slate-400">
                        <span className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-white">←/→</span> Chuyển câu
                      </div>
                      <div className="w-px h-3 bg-slate-700"></div>
                      <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-slate-400">
                        <span className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-white">+/-</span> Size chữ
                      </div>
                    </div>
                  </div>
                </div>
          ) : appState === 'spinning_student_only' ? (
             <div className="w-full max-w-[98%] xl:max-w-[95%] 2xl:max-w-[90%] flex-1 min-h-[65vh] lg:min-h-[70vh] bg-slate-900 border-2 border-slate-800 rounded-[3rem] shadow-2xl overflow-hidden relative flex flex-col items-center justify-center mb-6 ring-1 ring-white/10">
                <SpinStudentEngine targetStudent={currentResult.student} totalStudents={settings.students} />
             </div>
          ) : appState === 'result_student_only' ? (
             <div className="w-full max-w-[98%] xl:max-w-[95%] 2xl:max-w-[90%] flex-1 min-h-[65vh] lg:min-h-[70vh] bg-slate-900 border-2 border-slate-800 rounded-[3rem] shadow-2xl overflow-hidden relative flex flex-col items-center justify-center mb-6 ring-1 ring-white/10 animate-in zoom-in duration-500">
                <div className="inline-block px-8 py-3 mb-8 rounded-full bg-emerald-500/20 text-emerald-300 text-xl md:text-2xl font-semibold border border-emerald-500/30 uppercase tracking-widest">
                  Người Trả Lời
                </div>
                <h2 className="text-[120px] md:text-[200px] lg:text-[250px] font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 drop-shadow-xl mb-8 leading-none">
                  Học sinh {currentResult.student}
                </h2>
             </div>
          ) : appState !== 'completed' && (
            <>
              <div className="w-full max-w-[98%] xl:max-w-[95%] 2xl:max-w-[90%] flex-1 min-h-[65vh] lg:min-h-[70vh] bg-slate-900 border-2 border-slate-800 rounded-[3rem] shadow-2xl overflow-hidden relative flex flex-col items-center justify-center mb-6 ring-1 ring-white/10">
                {appState === 'idle' && (
                  <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center">
                    <div className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[30s] hover:scale-110" style={{ backgroundImage: `url('${idleBg}')` }}></div>
                    <div className="absolute inset-0 z-10 bg-black/40 backdrop-blur-[1px]"></div>
                    <div className="relative z-20 text-center px-10 w-full flex flex-col items-center justify-center h-full">
                      <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-yellow-400 mb-10 leading-snug tracking-wide max-w-7xl mx-auto" style={{ textShadow: '4px 4px 0 #000, -4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 0px 15px 30px rgba(0,0,0,0.9)' }}>
                        "{idleQuote}"
                      </h2>
                      <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-slate-900/40 border border-white/10 backdrop-blur-md shadow-2xl animate-pulse">
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
                        <p className="text-sm md:text-base text-slate-200 font-bold tracking-[0.2em] uppercase">Sẵn Sàng Quay Số</p>
                      </div>
                    </div>
                  </div>
                )}

                {appState === 'spinning' && (
                  <SpinEngine target={currentResult} mode={selectedMode} totalStudents={settings.students} totalQuestions={settings.questions} />
                )}

                {appState === 'result' && (
                  <div className="text-center animate-in zoom-in duration-500">
                    <div className="inline-block px-8 py-3 mb-8 rounded-full bg-blue-500/20 text-blue-300 text-xl md:text-2xl font-semibold border border-blue-500/30 uppercase tracking-widest">Người Được Chọn</div>
                    <h2 className="text-[100px] md:text-[180px] lg:text-[220px] font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 drop-shadow-xl mb-8 leading-none">Học sinh {currentResult.student}</h2>
                    <div className="text-5xl md:text-7xl lg:text-8xl font-bold text-slate-300 flex items-center justify-center gap-6 md:gap-8">
                      <span className="text-slate-500">→</span>
                      <span>Câu hỏi <span className="text-yellow-400">{currentResult.question}</span></span>
                      <span className="text-slate-500">←</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="w-full max-w-[98%] xl:max-w-[95%] 2xl:max-w-[90%] bg-slate-900/80 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center gap-4 justify-between">
                <div className="flex gap-8 text-center md:text-left">
                  <div><div className="text-base md:text-lg text-slate-400 mb-1">Tổng học sinh</div><div className="text-3xl md:text-4xl font-bold text-blue-400">{settings.students} <span className="text-lg text-slate-600 font-normal">HS</span></div></div>
                  <div className="w-px bg-slate-700 hidden md:block"></div>
                  <div><div className="text-base md:text-lg text-slate-400 mb-1">Câu hỏi còn lại</div><div className="text-3xl md:text-4xl font-bold text-yellow-400">{poolQuestions.length} <span className="text-lg text-slate-600 font-normal">Câu</span></div></div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                  <div className="relative w-full sm:w-48 lg:w-56">
                    <select value={selectedMode} onChange={(e) => setSelectedMode(e.target.value)} disabled={appState === 'spinning'} className="w-full appearance-none bg-slate-800 border border-slate-700 text-slate-200 py-3 pl-4 pr-10 text-lg rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:opacity-50 cursor-pointer">
                      {MODES.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
                  </div>

                  <button onClick={handlePresentQuestionFirst} disabled={appState === 'spinning' || poolQuestions.length === 0} className={`w-full sm:w-auto px-6 py-3 md:py-4 rounded-xl font-bold text-lg md:text-xl uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${appState === 'spinning' ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : poolQuestions.length === 0 ? 'bg-red-900/50 text-red-500 cursor-not-allowed' : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] hover:-translate-y-1'}`}>
                     {appState === 'spinning' ? 'Đang quay...' : poolQuestions.length === 0 ? 'Hết câu hỏi' : <><IconMonitor /> Trình Chiếu</>}
                  </button>

                  <button onClick={handleSpin} disabled={appState === 'spinning' || poolQuestions.length === 0} className={`w-full sm:w-auto px-6 py-3 md:py-4 rounded-xl font-bold text-lg md:text-xl uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${appState === 'spinning' ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : poolQuestions.length === 0 ? 'bg-red-900/50 text-red-500 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:-translate-y-1'}`}>
                    {appState === 'spinning' ? 'Đang quay...' : poolQuestions.length === 0 ? 'Hết câu hỏi' : <><IconPlay /> Quay Số</>}
                  </button>

                  <button onClick={handleNextQuestion} disabled={appState === 'spinning' || poolQuestions.length === 0} className={`w-full sm:w-auto px-6 py-3 md:py-4 rounded-xl font-bold text-lg md:text-xl uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${appState === 'spinning' ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : poolQuestions.length === 0 ? 'bg-red-900/50 text-red-500 cursor-not-allowed' : 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white shadow-[0_0_20px_rgba(217,119,6,0.4)] hover:shadow-[0_0_30px_rgba(217,119,6,0.6)] hover:-translate-y-1'}`}>
                    {poolQuestions.length === 0 ? 'Hết câu' : <><IconChevronRight /> Tiếp Theo</>}
                  </button>
                </div>
              </div>
            </>
          )}
        </main>

        <GiftModal 
          state={giftModal} 
          settings={settings} 
          onClose={() => setGiftModal(prev => ({ ...prev, show: false }))} 
          onOpenSpecific={handleOpenSpecificGift} 
          onSpin={handleSpinGift} 
        />

        <Summary 
          show={showSummary} 
          results={sessionResults} 
          onClose={() => setShowSummary(false)} 
          onExport={handleExportImage} 
          onClear={() => { if (window.confirm("Bạn có chắc chắn muốn xóa toàn bộ danh sách kết quả này?")) setSessionResults([]); }} 
        />

        <Settings 
          show={showSettings} 
          localSettings={localSettings} 
          settingsTab={settingsTab} 
          saveForm={saveForm} 
          savedSheets={savedSheets} 
          expandedGrades={expandedGrades} 
          onClose={() => setShowSettings(false)} 
          onTabChange={setSettingsTab} 
          onUpdateSetting={(field, value) => setLocalSettings(prev => ({ ...prev, [field]: value }))} 
          onUpdateItem={handleUpdateItem} 
          onAddItem={handleAddItem} 
          onRemoveItem={handleRemoveItem} 
          onAddLesson={handleAddLesson}
          onRemoveLesson={handleRemoveLesson}
          onUpdateLesson={handleUpdateLesson}
          onAddSuggestedReward={handleAddSuggestedReward} 
          onApply={handleApplySettings} 
          onSaveToLibrary={handleSaveToLibrary} 
          onDeleteSavedSheet={handleDeleteSavedSheet} 
          onLoadSavedSheet={handleLoadSavedSheet} 
          onPreviewSheet={handlePreviewSheet}
          onPrintLesson={async (url) => {
            setIsPreviewLoading(true);
            try {
              const { questions } = await fetchQuestionsFromSheet(url, localSettings.quizMode);
              setPreviewQuestions(questions);
              setShowSettings(false);
              setShowPrintPreview(true);
            } catch (e: any) {
              alert(`⚠️ LỖI TẢI BÀI ĐỂ IN:\n${e.message}`);
            } finally {
              setIsPreviewLoading(false);
            }
          }}
          previewQuestions={previewQuestions}
          isPreviewLoading={isPreviewLoading}
          onToggleGrade={toggleGradeTree} 
          onUpdateSaveForm={(field, value) => setSaveForm(prev => ({ ...prev, [field]: value }))} 
          onOpenPrint={handlePrintCurrentLesson} 
          onCombineAndPrint={handleCombineAndPrint}
        />

        <ExamSettings 
          show={showExamSettings}
          localSettings={localSettings}
          onClose={() => setShowExamSettings(false)}
          onUpdateSetting={(field, value) => setLocalSettings(prev => ({ ...prev, [field]: value }))}
          onPreviewExam={handlePreviewExam}
          isExamLoading={isExamLoading}
        />

        <Help show={showHelp} onClose={() => setShowHelp(false)} />
      </div>

        <PrintPreview 
          show={showPrintPreview} 
          onClose={() => setShowPrintPreview(false)} 
          allQuestions={previewQuestions || allQuestions} 
          lessons={settings.lessons}
          settings={printSettings}
          onUpdateSetting={updatePrintSetting}
        />

        <ExamPreview 
          show={showExamPreview}
          onClose={() => setShowExamPreview(false)}
          examData={examData}
          examSettings={localSettings.exam}
          printFont={localSettings.exam.font || 'font-roboto'}
          setPrintFont={(font) => setLocalSettings(prev => ({ ...prev, exam: { ...prev.exam, font } }))}
          printStyle={localSettings.exam.style || 'default'}
          setPrintStyle={(style) => setLocalSettings(prev => ({ ...prev, exam: { ...prev.exam, style } }))}
          printShowSolutions={localSettings.exam.showSolutions || false}
          setPrintShowSolutions={(showSolutions) => setLocalSettings(prev => ({ ...prev, exam: { ...prev.exam, showSolutions } }))}
          printTemplate={localSettings.exam.template || 'standard'}
          setPrintTemplate={(template) => setLocalSettings(prev => ({ ...prev, exam: { ...prev.exam, template } }))}
          printColumns={localSettings.exam.columns || 1}
          setPrintColumns={(columns) => setLocalSettings(prev => ({ ...prev, exam: { ...prev.exam, columns } }))}
          printWritingLines={localSettings.exam.writingLines || false}
          setPrintWritingLines={(writingLines) => setLocalSettings(prev => ({ ...prev, exam: { ...prev.exam, writingLines } }))}
          printLines={localSettings.exam.linesPerQuestion || 0}
          onUpdateSettings={(newSettings) => setLocalSettings(prev => ({ ...prev, exam: { ...prev.exam, ...newSettings } }))}
          onMix={handlePreviewExam}
        />
    </>
  );
}
