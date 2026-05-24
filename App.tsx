
import React, { useState, useRef, useEffect } from 'react';
import { Subject, LearningContent, Language, ClassLevel, Stream, AppSection, CompetitiveExam, TechCareerTech, UserStats } from './types';
import { generateLesson } from './services/geminiService';
import ClassSelector from './components/ClassSelector';
import StreamSelector from './components/StreamSelector';
import SubjectSelector from './components/SubjectSelector';
import GKSelector from './components/GKSelector';
import ExamDashboard from './components/ExamDashboard';
import TechnicalDashboard from './components/TechnicalDashboard';
import ResultDisplay from './components/ResultDisplay';
import Logo from './components/Logo';
import InfoModal from './components/InfoModal';
import ProfileModal from './components/ProfileModal';
import FeedbackModal from './components/FeedbackModal';
import ThemeSelector from './components/ThemeSelector';
import { useTheme } from './contexts/ThemeContext';
import { Sparkles, Loader2, Search, BookOpen, Trophy, Cpu, RotateCcw, Info, ArrowUp, User, MessageSquare, Bot, Send } from 'lucide-react';

const App: React.FC = () => {
  const { themeColor } = useTheme();

  // App Section State
  const [appSection, setAppSection] = useState<AppSection>('School');

  // School Flow State
  const [selectedClass, setSelectedClass] = useState<ClassLevel | null>(null);
  const [stream, setStream] = useState<Stream | null>(null);
  const [subject, setSubject] = useState<Subject | null>(null);
  const [questionCount, setQuestionCount] = useState<number>(10);
  
  // Exam Flow State
  const [selectedExam, setSelectedExam] = useState<CompetitiveExam | null>(null);

  // Common State
  const [topic, setTopic] = useState('');
  const [language, setLanguage] = useState<Language>(Language.English);
  
  // Technical State
  const [techStack, setTechStack] = useState<string>('Python');
  
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState<LearningContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // UI State
  const [showInfo, setShowInfo] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // User Stats State
  const [userStats, setUserStats] = useState<UserStats>({
      name: "Student",
      xp: 0,
      lessonsCompleted: 0,
      quizzesTaken: 0,
      totalQuizPoints: 0,
      totalQuestionsAttempted: 0,
      studyMinutes: 0,
      isPublicProfile: false
  });
  
  const resultRef = useRef<HTMLDivElement>(null);

  // Load stats from local storage
  useEffect(() => {
    const savedStats = localStorage.getItem('genlearn_user_stats');
    if (savedStats) {
        try {
            setUserStats(JSON.parse(savedStats));
        } catch (e) {
            console.error("Failed to parse user stats", e);
        }
    }
  }, []);

  // Save stats to local storage whenever they change
  useEffect(() => {
      localStorage.setItem('genlearn_user_stats', JSON.stringify(userStats));
  }, [userStats]);

  // Update Stats Helpers
  const trackLessonCompletion = () => {
      setUserStats(prev => ({
          ...prev,
          lessonsCompleted: prev.lessonsCompleted + 1,
          xp: prev.xp + 100, // 100 XP per lesson
          studyMinutes: prev.studyMinutes + 15 // Assume 15 mins per lesson
      }));
  };

  const trackQuizCompletion = (score: number, totalQuestions: number) => {
      setUserStats(prev => ({
          ...prev,
          quizzesTaken: prev.quizzesTaken + 1,
          totalQuizPoints: prev.totalQuizPoints + score,
          totalQuestionsAttempted: prev.totalQuestionsAttempted + totalQuestions,
          xp: prev.xp + (score * 10), // 10 XP per correct answer
          studyMinutes: prev.studyMinutes + 5 // Assume 5 mins per quiz
      }));
  };

  const handleUpdateName = (name: string) => {
      setUserStats(prev => ({ ...prev, name }));
  };
  
  const handleUpdateProfile = (newStats: Partial<UserStats>) => {
      setUserStats(prev => ({ ...prev, ...newStats }));
  };

  // --- Handlers ---

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionChange = (section: AppSection) => {
    setAppSection(section);
    setContent(null);
    setTopic('');
    setSelectedExam(null);
    setSelectedClass(null);
    setSubject(null);
  };

  const handleClear = () => {
    setSelectedClass(null);
    setStream(null);
    setSubject(null);
    setQuestionCount(10);
    setSelectedExam(null);
    setTopic('');
    setLanguage(Language.English);
    setTechStack('Python');
    setContent(null);
    setError(null);
    setLoading(false);
  };

  const handleClassChange = (c: ClassLevel) => {
    setSelectedClass(c);
    setStream(null);
    setSubject(null);
    setTopic('');
  };

  const handleStreamChange = (s: Stream) => {
    setStream(s);
    setSubject(null);
    setTopic('');
  };

  const handleSubjectChange = (s: Subject) => {
    setSubject(s);
    setTopic(''); 
  };

  const handleExamChange = (e: CompetitiveExam) => {
    setSelectedExam(e);
    setTopic('');
  };

  const handleGKTopicSelect = (t: string) => {
    setTopic(t);
  };

  const handleExamQuickAction = (action: string) => {
    setTopic(action);
  };

  const handleTechSelect = (tech: string) => {
      setTechStack(tech);
  };

  const handleExplain = async () => {
    // Validation
    let currentSubject = subject;
    let apiTopic = topic;
    let apiProgrammingLanguage: string | undefined = techStack;
    
    if (appSection === 'School') {
        if (!selectedClass) { setError("Please select a class."); return; }
        if ((selectedClass === 'Class 11' || selectedClass === 'Class 12') && !stream) {
           setError("Please select a stream (Science, Commerce, or Arts)."); return;
        }
        if (!subject) { setError("Please select a subject."); return; }
    } else if (appSection === 'Exams') {
        if (!selectedExam) { setError("Please select an exam."); return; }
    } else if (appSection === 'Technical') {
        const isCareer = Object.values(TechCareerTech).includes(techStack as TechCareerTech);
        if (isCareer) {
            currentSubject = Subject.Career;
            apiTopic = `${techStack}: ${topic}`;
            apiProgrammingLanguage = undefined;
        } else {
            currentSubject = Subject.Coding;
        }
    }
    
    if (!topic.trim()) {
      setError("Please enter or select a topic.");
      return;
    }

    setLoading(true);
    setError(null);
    setContent(null);

    try {
      const data = await generateLesson(
        currentSubject, 
        apiTopic, 
        language, 
        selectedClass, 
        stream, 
        apiProgrammingLanguage, 
        selectedExam,
        questionCount
      );
      setContent(data);
      trackLessonCompletion();
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (content && resultRef.current) {
        resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [content]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      handleExplain();
    }
  };

  const showStreamSelector = selectedClass === 'Class 11' || selectedClass === 'Class 12';

  const isExplainEnabled = () => {
      if (loading || !topic.trim()) return false;
      if (appSection === 'School' && !subject) return false;
      if (appSection === 'Exams' && !selectedExam) return false;
      return true;
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-800 dark:text-slate-100 pb-20 relative transition-colors duration-300 overflow-x-hidden selection:bg-cyan-500/30">
      
      {/* Modern Futuristic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        {/* Base: White for light, Dark Navy for dark */}
        <div className="absolute inset-0 bg-slate-50 dark:bg-[#020617] transition-colors duration-500"></div>
        
        {/* Gradient Overlay: Soft Blue/Purple for Light, Deep Navy/Purple for Dark */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-blue-50/50 to-slate-50/50 dark:from-[#020617] dark:via-[#0f172a] dark:to-[#1e1b4b] opacity-100 transition-colors duration-500"></div>
        
        {/* Soft Neon Glow - Top Left (Blue/Cyan) */}
        <div className="absolute top-[-25%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-cyan-400/20 dark:bg-blue-600/10 blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-70"></div>
        
        {/* Soft Neon Glow - Bottom Right (Purple/Violet) */}
        <div className="absolute bottom-[-25%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-purple-400/20 dark:bg-purple-600/10 blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-70"></div>
        
        {/* Dynamic Theme Pulse in Center (Subtle) */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-${themeColor}-500/5 rounded-full blur-[100px] transition-all duration-700`}></div>
      </div>

      {/* Header */}
      <header className="bg-white/70 dark:bg-[#0f172a]/70 border-b border-white/20 dark:border-slate-800/50 sticky top-0 z-20 backdrop-blur-xl transition-colors supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-[#0f172a]/60">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className={`w-10 h-10 md:w-12 md:h-12 bg-slate-900 dark:bg-black rounded-xl flex items-center justify-center shadow-lg shadow-${themeColor}-200 dark:shadow-none overflow-hidden relative group`}>
                    <div className={`absolute inset-0 bg-gradient-to-br from-${themeColor}-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                    <Logo className="w-full h-full p-1.5" />
                </div>
                <div>
                  <h1 className={`text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 via-${themeColor}-600 to-slate-800 dark:from-white dark:via-${themeColor}-400 dark:to-slate-200 tracking-tight`}>
                      GenLearn AI
                  </h1>
                  <p className={`text-[10px] md:text-xs font-semibold text-${themeColor}-600 dark:text-${themeColor}-400 tracking-wider uppercase`}>
                      {appSection === 'School' ? 'School Education' : (appSection === 'Exams' ? 'Competitive Exams' : 'Technical World')}
                  </p>
                </div>
            </div>
            
            <div className="flex items-center gap-2">
                <div className="hidden sm:block">
                  <ThemeSelector />
                </div>

                <button 
                    onClick={() => setShowProfile(true)}
                    className={`p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-${themeColor}-500 ${userStats.avatar ? '' : 'text-slate-600 dark:text-slate-400'}`}
                    aria-label="Student Profile"
                >
                    {userStats.avatar ? (
                        <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
                             <img src={userStats.avatar} alt="Profile" className="w-full h-full object-cover" />
                        </div>
                    ) : (
                        <User size={24} className="m-1" />
                    )}
                    
                    {userStats.xp > 0 && !userStats.avatar && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>}
                </button>

                <button 
                    onClick={() => setShowFeedback(true)}
                    className={`p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-${themeColor}-600 dark:hover:text-${themeColor}-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-${themeColor}-500`}
                    aria-label="Send Feedback"
                    title="Send Feedback"
                >
                    <MessageSquare size={24} />
                </button>

                <button 
                    onClick={() => setShowInfo(true)}
                    className={`p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-${themeColor}-600 dark:hover:text-${themeColor}-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-${themeColor}-500`}
                    aria-label="App Info"
                >
                    <Info size={24} />
                </button>
            </div>
        </div>
        {/* Mobile Theme Selector */}
        <div className="sm:hidden px-4 pb-2 flex justify-center">
             <ThemeSelector />
        </div>
      </header>

      <main id="main-content" className="max-w-3xl mx-auto px-4 py-8 relative z-10">
        
        {/* Intro Text */}
        <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-3 tracking-tight">
                {appSection === 'School' && 'Ace your '}
                {appSection === 'Exams' && 'Crack your '}
                {appSection === 'Technical' && 'Master '}
                <span className={`text-${themeColor}-600 dark:text-${themeColor}-400`}>
                    {appSection === 'School' && 'school exams!'}
                    {appSection === 'Exams' && 'dream exam!'}
                    {appSection === 'Technical' && 'tech skills!'}
                </span>
            </h2>
        </div>

        {/* Top Toggle Switch */}
        <div className="flex justify-center mb-10 overflow-x-auto">
            <div className="bg-white dark:bg-slate-900/60 backdrop-blur-md p-1 rounded-2xl border border-slate-200 dark:border-slate-700/50 shadow-sm flex gap-1 whitespace-nowrap" role="tablist" aria-label="App Sections">
                <button
                    role="tab"
                    aria-selected={appSection === 'School'}
                    onClick={() => handleSectionChange('School')}
                    className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-xl text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        appSection === 'School' 
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                >
                    <BookOpen size={18} />
                    School
                </button>
                <button
                    role="tab"
                    aria-selected={appSection === 'Exams'}
                    onClick={() => handleSectionChange('Exams')}
                    className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-xl text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        appSection === 'Exams' 
                        ? `bg-${themeColor}-600 text-white shadow-md` 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                >
                    <Trophy size={18} />
                    Exams
                </button>
                <button
                    role="tab"
                    aria-selected={appSection === 'Technical'}
                    onClick={() => handleSectionChange('Technical')}
                    className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-xl text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        appSection === 'Technical' 
                        ? 'bg-emerald-600 text-white shadow-md' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                >
                    <Cpu size={18} />
                    Technical
                </button>
            </div>
        </div>

        {/* Controls Container - Increased transparency for glassmorphism */}
        <div className="bg-white/80 dark:bg-[#0f172a]/60 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-slate-800/50 mb-12 relative overflow-visible transition-colors">
            <div className={`absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-${themeColor}-50 dark:bg-${themeColor}-900/20 rounded-full blur-3xl opacity-50 pointer-events-none`}></div>

            <button 
                onClick={handleClear}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-20 flex items-center gap-2 px-3 py-1.5 bg-white/60 dark:bg-slate-800/60 hover:bg-red-50 dark:hover:bg-red-900/30 text-slate-500 dark:text-slate-400 hover:text-red-700 dark:hover:text-red-300 rounded-lg text-xs font-bold transition-all border border-slate-200 dark:border-slate-700 hover:border-red-200 shadow-sm backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                title="Reset all selections"
                aria-label="Reset all selections"
            >
                <RotateCcw size={14} />
                <span>Clear All</span>
            </button>
            
            {/* ================= SCHOOL SECTION ================= */}
            {appSection === 'School' && (
                <>
                    <div className="mb-8 relative z-10 animate-fade-in-up">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
                            <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs">1</span>
                            Select Class
                        </label>
                        <ClassSelector selectedClass={selectedClass} onSelect={handleClassChange} />
                    </div>

                    {showStreamSelector && (
                        <div className="mb-8 relative z-10 animate-fade-in-up">
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
                                <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs">2</span>
                                Select Stream
                            </label>
                            <StreamSelector selectedStream={stream} onSelect={handleStreamChange} />
                        </div>
                    )}

                    {selectedClass && (!showStreamSelector || stream) && (
                        <div className="mb-8 relative z-10 animate-fade-in-up">
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
                                <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs">{showStreamSelector ? '3' : '2'}</span>
                                Choose Subject
                            </label>
                            <SubjectSelector 
                                selectedClass={selectedClass}
                                selectedSubject={subject} 
                                onSelect={handleSubjectChange} 
                            />
                        </div>
                    )}
                </>
            )}

            {/* ================= EXAMS SECTION ================= */}
            {appSection === 'Exams' && (
                <div className="mb-8 relative z-10 animate-fade-in-up">
                    <label className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
                        <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs">1</span>
                        Select Exam
                    </label>
                    <ExamDashboard selectedExam={selectedExam} onSelectExam={handleExamChange} />
                </div>
            )}

            {/* ================= TECHNICAL SECTION ================= */}
            {appSection === 'Technical' && (
                <div className="mb-8 relative z-10 animate-fade-in-up">
                    <label className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
                        <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs">1</span>
                        Select Technology
                    </label>
                    <TechnicalDashboard selectedTech={techStack} onSelect={handleTechSelect} />
                </div>
            )}

            {/* ================= AI ASSISTANT INTERFACE ================= */}
            {((appSection === 'School' && subject) || (appSection === 'Exams' && selectedExam) || (appSection === 'Technical')) && (
                <div className="mb-4 relative z-10 animate-fade-in-up mt-10 border-t border-slate-100 dark:border-slate-800 pt-10">
                    
                    {/* AI Persona */}
                    <div className="flex flex-col items-center mb-6">
                        <div className={`relative group cursor-pointer`}>
                            <div className={`absolute -inset-1 bg-gradient-to-r from-${themeColor}-400 to-purple-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse`}></div>
                            <div className={`relative w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center border-2 border-white/20 shadow-2xl`}>
                                <Bot size={40} className={`text-${themeColor}-400 drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]`} />
                                
                                {/* Status Dot */}
                                <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-900 z-20"></div>
                            </div>
                            
                            {/* Speech Bubble */}
                            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 w-48 hidden md:block">
                                <div className={`bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-xl border border-slate-100 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 relative animate-fade-in-up`}>
                                    <p>Ask me anything about <span className={`font-bold text-${themeColor}-500`}>{appSection === 'Technical' ? techStack : (appSection === 'Exams' ? selectedExam : subject)}</span>!</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-4 text-center md:hidden">
                            <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">Ask me anything about <span className={`font-bold text-${themeColor}-500`}>{appSection === 'Technical' ? techStack : (appSection === 'Exams' ? selectedExam : subject)}</span>!</p>
                        </div>
                    </div>

                    {/* Quick Suggestions (Chips) - INTEGRATED HERE */}
                    {appSection === 'Exams' && (
                        <div className="flex flex-wrap justify-center gap-2 mb-6">
                            {['Syllabus', 'Exam Pattern', 'Preparation Strategy', 'Important Topics', 'Previous Year Papers'].map(action => (
                                <button
                                    key={action}
                                    onClick={() => handleExamQuickAction(action)}
                                    className={`px-3 py-1.5 rounded-lg bg-${themeColor}-50 dark:bg-${themeColor}-900/30 text-${themeColor}-700 dark:text-${themeColor}-300 text-xs font-bold border border-${themeColor}-100 dark:border-${themeColor}-800 hover:bg-${themeColor}-100 dark:hover:bg-${themeColor}-800/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-${themeColor}-500`}
                                >
                                    {action}
                                </button>
                            ))}
                        </div>
                    )}

                    {appSection === 'Technical' && (
                         <div className="flex flex-wrap justify-center gap-2 mb-6">
                         {['Hello World', 'Basics', 'Syntax', 'Project Structure', 'Best Practices'].map(action => (
                             <button
                                 key={action}
                                 onClick={() => setTopic(action)}
                                 className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-100 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-800/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                             >
                                 {action}
                             </button>
                         ))}
                     </div>
                    )}
                    
                    {subject === Subject.GK && (
                        <div className="mb-6">
                            <GKSelector onSelectTopic={handleGKTopicSelect} selectedTopic={topic} />
                        </div>
                    )}
                    
                    {/* Chat Input Area */}
                    <div className="relative group z-20">
                        <div className={`absolute -inset-0.5 bg-gradient-to-r from-${themeColor}-500 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-500`}></div>
                        <div className="relative bg-white dark:bg-slate-900 rounded-2xl flex items-center p-2 shadow-xl">
                            <input
                                type="text"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={
                                    subject === Subject.GK 
                                    ? "Ask a GK question..." 
                                    : "Type your topic or question here..."
                                }
                                className="flex-1 bg-transparent border-none outline-none ring-0 px-4 py-3 text-lg text-slate-800 dark:text-white placeholder-slate-400"
                                autoFocus
                                disabled={loading}
                            />
                            
                            <button
                                onClick={handleExplain}
                                disabled={!isExplainEnabled()}
                                className={`p-3 rounded-xl transition-all duration-300 flex items-center gap-2 font-bold
                                    ${!isExplainEnabled()
                                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed' 
                                        : `bg-gradient-to-r from-${themeColor}-600 to-purple-600 text-white shadow-lg hover:shadow-${themeColor}-500/50 hover:scale-105 active:scale-95`
                                    }
                                `}
                            >
                                {loading ? (
                                    <Loader2 className="animate-spin" size={24} />
                                ) : (
                                    <>
                                        <span className="hidden sm:inline">Ask AI</span>
                                        <Send size={20} />
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Config Toggles (Language, Count) */}
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                        
                        {/* Quiz Count Selector (Mini) */}
                        {appSection === 'School' && subject && (
                            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700">
                                <span className="text-xs font-bold uppercase tracking-wider">Quiz:</span>
                                <select 
                                    value={questionCount}
                                    onChange={(e) => setQuestionCount(Number(e.target.value))}
                                    className="bg-transparent border-none outline-none text-slate-800 dark:text-slate-200 font-bold cursor-pointer text-sm p-0 focus:ring-0"
                                >
                                    {[10, 20, 30, 40, 50].map(n => <option key={n} value={n}>{n} Qs</option>)}
                                </select>
                            </div>
                        )}

                        {/* Language Selector (Mini) */}
                        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700">
                            <span className="text-xs font-bold uppercase tracking-wider">Lang:</span>
                            <select 
                                value={language}
                                onChange={(e) => setLanguage(e.target.value as Language)}
                                className="bg-transparent border-none outline-none text-slate-800 dark:text-slate-200 font-bold cursor-pointer text-sm p-0 focus:ring-0 max-w-[100px]"
                            >
                                {Object.values(Language).map(l => <option key={l} value={l}>{l}</option>)}
                            </select>
                        </div>
                    </div>

                </div>
            )}

            {error && (
                <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-900 flex items-center justify-center text-center animate-pulse" role="alert">
                    {error}
                </div>
            )}
        </div>

        {/* Results Area */}
        <div ref={resultRef} aria-live="polite">
            {content && <ResultDisplay content={content} language={language} onQuizComplete={trackQuizCompletion} />}
        </div>

      </main>

      {/* Scroll To Top Button */}
      {showScrollTop && (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-6 right-6 z-40 bg-${themeColor}-600 text-white p-3 rounded-full shadow-lg hover:bg-${themeColor}-700 transition-all animate-bounce-small focus:outline-none focus-visible:ring-4 focus-visible:ring-${themeColor}-300`}
            aria-label="Scroll to top"
        >
            <ArrowUp size={24} />
        </button>
      )}

      {/* Footer */}
      <footer className="bg-slate-900/80 backdrop-blur-md text-slate-400 py-10 mt-10 relative z-10 border-t border-slate-800/50">
        <div className="max-w-3xl mx-auto px-4 text-center">
            <Logo className="w-12 h-12 mx-auto mb-4 opacity-50 grayscale" />
            <p className="mb-4">© {new Date().getFullYear()} GenLearn AI. Education for Everyone.</p>
            <div className="flex justify-center gap-6 text-xs font-medium uppercase tracking-wider">
                <a href="#" className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">Privacy</a>
                <a href="#" className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">Terms</a>
                <a href="#" className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">Contact</a>
            </div>
        </div>
      </footer>

      {/* Info Modal */}
      <InfoModal isOpen={showInfo} onClose={() => setShowInfo(false)} />
      
      {/* Profile Modal */}
      <ProfileModal 
        isOpen={showProfile} 
        onClose={() => setShowProfile(false)} 
        stats={userStats}
        onUpdateName={handleUpdateName}
        onUpdatePrivacy={(isPublic) => handleUpdateProfile({ isPublicProfile: isPublic })}
        onUpdateAvatar={(avatar) => handleUpdateProfile({ avatar })}
      />

      {/* Feedback Modal */}
      <FeedbackModal isOpen={showFeedback} onClose={() => setShowFeedback(false)} />

    </div>
  );
};

export default App;
