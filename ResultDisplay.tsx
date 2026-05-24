
import React, { useState, useEffect } from 'react';
import { LearningContent, Language } from '../types';
import { Lightbulb, BookOpen, BrainCircuit, CheckSquare, Volume2, Square, ListOrdered, Code, Terminal, AlertTriangle, Sparkles, StickyNote, Globe, Briefcase, Share2 } from 'lucide-react';
import QuizSection from './QuizSection';
import FlashcardSection from './FlashcardSection';
import { useTheme } from '../contexts/ThemeContext';

interface ResultDisplayProps {
  content: LearningContent;
  language: Language;
  onQuizComplete?: (score: number, total: number) => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ content, language, onQuizComplete }) => {
  const { themeColor } = useTheme();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const isRTL = language === Language.Arabic || language === Language.Urdu;

  // Stop speaking when unmounting or content changes
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [content]);

  const handleSpeak = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Determine text to speak based on content type
    let textToSpeak = "";
    if (content.type === 'coding') {
        textToSpeak = content.explanation;
    } else if (content.type === 'career') {
        textToSpeak = content.guidance;
    } else {
        textToSpeak = content.explanation;
    }

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    // Set voice/lang based on selection
    switch (language) {
        case Language.Hindi: utterance.lang = 'hi-IN'; break;
        case Language.Spanish: utterance.lang = 'es-ES'; break;
        case Language.French: utterance.lang = 'fr-FR'; break;
        case Language.Arabic: utterance.lang = 'ar-SA'; break;
        case Language.Chinese: utterance.lang = 'zh-CN'; break;
        case Language.Bengali: utterance.lang = 'bn-IN'; break;
        case Language.Portuguese: utterance.lang = 'pt-PT'; break;
        case Language.Russian: utterance.lang = 'ru-RU'; break;
        case Language.Urdu: utterance.lang = 'ur-PK'; break;
        case Language.Japanese: utterance.lang = 'ja-JP'; break;
        case Language.Korean: utterance.lang = 'ko-KR'; break;
        case Language.Tamil: utterance.lang = 'ta-IN'; break;
        case Language.Telugu: utterance.lang = 'te-IN'; break;
        case Language.Malayalam: utterance.lang = 'ml-IN'; break;
        case Language.Kannada: utterance.lang = 'kn-IN'; break;
        case Language.Marathi: utterance.lang = 'mr-IN'; break;
        case Language.Gujarati: utterance.lang = 'gu-IN'; break;
        case Language.Punjabi: utterance.lang = 'pa-IN'; break;
        default: utterance.lang = 'en-US';
    }

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const handleShare = async () => {
      let shareText = '';
      if (content.type === 'coding') {
          shareText = content.title;
      } else if (content.type === 'career') {
          shareText = content.guidance.substring(0, 100) + '...';
      } else {
          shareText = content.explanation.substring(0, 100) + '...';
      }

      const shareData = {
          title: 'GenLearn AI Lesson',
          text: shareText,
          url: window.location.href
      };

      if (navigator.share) {
          try {
              await navigator.share(shareData);
          } catch (err) {
              console.log('Error sharing:', err);
          }
      } else {
          // Fallback to clipboard
          let clipboardContent = '';
          if (content.type === 'career') {
              clipboardContent = content.guidance;
          } else {
              clipboardContent = content.explanation;
          }
          navigator.clipboard.writeText(`GenLearn AI Lesson: ${clipboardContent}`);
          setIsCopied(true);
          setTimeout(() => setIsCopied(false), 2000);
      }
  };

  const renderActionButtons = () => (
      <div className="flex items-center gap-2">
            <button 
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                aria-label="Share Lesson"
            >
                <Share2 size={18} />
                {isCopied ? 'Copied!' : 'Share'}
            </button>
            <button 
                onClick={handleSpeak}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
                ${isSpeaking 
                    ? 'bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400' 
                    : `bg-${themeColor}-50 text-${themeColor}-600 hover:bg-${themeColor}-100 dark:bg-${themeColor}-900/30 dark:text-${themeColor}-400`
                }`}
                aria-label={isSpeaking ? "Stop Speaking" : "Listen to Explanation"}
            >
                {isSpeaking ? <Square size={16} fill="currentColor" /> : <Volume2 size={18} />}
                {isSpeaking ? 'Stop' : 'Listen'}
            </button>
      </div>
  );

  // --- CAREER DISPLAY ---
  if (content.type === 'career') {
    return (
      <div className={`space-y-8 animate-fade-in-up ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
        
        {/* Title */}
        <div className={`bg-gradient-to-r from-${themeColor}-600 to-indigo-600 rounded-2xl p-6 text-white shadow-lg`}>
          <h1 className="text-2xl md:text-3xl font-bold">{content.title}</h1>
        </div>

        {/* Guidance / Roadmap Section */}
        <section className={`bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-${themeColor}-100 dark:border-slate-800`}>
          <div className="flex items-center justify-between mb-4">
            <div className={`flex items-center gap-3 text-${themeColor}-600 dark:text-${themeColor}-400`}>
              <Briefcase size={24} />
              <h2 className="text-2xl font-bold">Expert Guidance</h2>
            </div>
            {renderActionButtons()}
          </div>
          <p className="text-gray-700 dark:text-slate-300 text-lg leading-relaxed whitespace-pre-line">
            {content.guidance}
          </p>
        </section>

        {/* Recommended Websites */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-emerald-100 dark:border-emerald-900/30">
          <div className="flex items-center gap-3 mb-4 text-emerald-600 dark:text-emerald-400">
            <Globe size={24} />
            <h2 className="text-2xl font-bold">Recommended Resources & Websites</h2>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content.recommendedWebsites.map((site, i) => (
                  <li key={i} className="bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-xl border border-emerald-100 dark:border-emerald-800 flex items-center gap-3">
                      <div className="bg-emerald-200 dark:bg-emerald-800 text-emerald-700 dark:text-emerald-300 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                          {i + 1}
                      </div>
                      <span className="text-emerald-900 dark:text-emerald-200 font-medium">{site}</span>
                  </li>
              ))}
          </ul>
        </section>

        {/* Pro Tips Section */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-purple-100 dark:border-purple-900/30">
          <div className="flex items-center gap-3 mb-4 text-purple-600 dark:text-purple-400">
            <Sparkles size={24} />
            <h2 className="text-2xl font-bold">Pro Tips for Success</h2>
          </div>
          <ul className="space-y-3">
            {content.proTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full font-bold text-xs mt-0.5">
                  ✓
                </span>
                <p className="text-gray-700 dark:text-slate-300">{tip}</p>
              </li>
            ))}
          </ul>
        </section>

      </div>
    );
  }

  // --- CODING DISPLAY ---
  if (content.type === 'coding') {
    return (
      <div className={`space-y-8 animate-fade-in-up ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
        
        {/* Title */}
        <div className={`bg-gradient-to-r from-${themeColor}-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg`}>
          <h1 className="text-2xl md:text-3xl font-bold">{content.title}</h1>
        </div>

        {/* Algorithm Section */}
        <section className={`bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-${themeColor}-100 dark:border-slate-800`}>
          <div className={`flex items-center gap-3 mb-4 text-${themeColor}-600 dark:text-${themeColor}-400`}>
            <ListOrdered size={24} />
            <h2 className="text-2xl font-bold">Algorithm</h2>
          </div>
          <ol className="list-decimal list-inside space-y-3 text-gray-700 dark:text-slate-300 text-lg">
            {content.algorithm.map((step, idx) => (
              <li key={idx} className="pl-2 leading-relaxed">{step}</li>
            ))}
          </ol>
        </section>

        {/* Explanation Section */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-emerald-100 dark:border-emerald-900/30">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
              <BookOpen size={24} />
              <h2 className="text-2xl font-bold">Explanation</h2>
            </div>
            {renderActionButtons()}
          </div>
          <p className="text-gray-700 dark:text-slate-300 text-lg leading-relaxed whitespace-pre-line">
            {content.explanation}
          </p>
        </section>

        {/* Code Section */}
        <section className="bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-700" dir="ltr">
          <div className="bg-slate-800 px-6 py-3 flex items-center justify-between border-b border-slate-700">
            <div className={`flex items-center gap-3 text-${themeColor}-400`}>
              <Code size={20} />
              <h2 className="text-lg font-mono font-bold">{content.programmingLanguage}</h2>
            </div>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
          </div>
          <div className="p-6 overflow-x-auto">
            <pre className="font-mono text-sm md:text-base text-slate-200 leading-relaxed whitespace-pre">
              <code>{content.code}</code>
            </pre>
          </div>
        </section>

        {/* Sample Input/Output */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6" dir="ltr">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
             <div className="flex items-center gap-2 mb-3 text-slate-600 dark:text-slate-400">
                <Terminal size={20} />
                <h3 className="font-bold uppercase tracking-wider text-sm">Sample Input</h3>
             </div>
             <pre className="bg-slate-50 dark:bg-slate-950 p-4 rounded-lg text-slate-700 dark:text-slate-300 font-mono text-sm overflow-x-auto border border-slate-100 dark:border-slate-800">
               {content.sampleInput}
             </pre>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
             <div className="flex items-center gap-2 mb-3 text-slate-600 dark:text-slate-400">
                <Terminal size={20} />
                <h3 className="font-bold uppercase tracking-wider text-sm">Sample Output</h3>
             </div>
             <pre className="bg-slate-50 dark:bg-slate-950 p-4 rounded-lg text-slate-700 dark:text-slate-300 font-mono text-sm overflow-x-auto border border-slate-100 dark:border-slate-800">
               {content.sampleOutput}
             </pre>
          </div>
        </section>

        {/* Common Mistakes */}
        {content.commonMistakes && content.commonMistakes.length > 0 && (
          <section className="bg-amber-50 dark:bg-amber-900/10 rounded-2xl p-6 shadow-sm border border-amber-200 dark:border-amber-900/30">
            <div className="flex items-center gap-3 mb-4 text-amber-700 dark:text-amber-500">
              <AlertTriangle size={24} />
              <h2 className="text-2xl font-bold">Common Mistakes</h2>
            </div>
            <ul className="space-y-2">
              {content.commonMistakes.map((mistake, i) => (
                <li key={i} className="flex items-start gap-3 text-amber-900 dark:text-amber-200">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></span>
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Improved Code (Optional) */}
        {content.improvedCode && (
          <section className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-green-200 dark:border-green-900">
             <div className="bg-green-50 dark:bg-green-900/20 px-6 py-4 border-b border-green-100 dark:border-green-900 flex items-center gap-3 text-green-700 dark:text-green-400">
                <Sparkles size={24} />
                <h2 className="text-xl font-bold">Improved Version</h2>
             </div>
             <div className="p-6 bg-slate-900 overflow-x-auto" dir="ltr">
                <pre className="font-mono text-sm md:text-base text-slate-200 leading-relaxed whitespace-pre">
                  <code>{content.improvedCode}</code>
                </pre>
             </div>
          </section>
        )}

        {/* Notes (Optional) */}
        {content.notes && (
          <section className="bg-blue-50 dark:bg-blue-900/10 rounded-2xl p-6 shadow-sm border border-blue-200 dark:border-blue-900/30">
            <div className="flex items-center gap-3 mb-3 text-blue-700 dark:text-blue-400">
              <StickyNote size={24} />
              <h2 className="text-xl font-bold">Notes</h2>
            </div>
            <p className="text-blue-900 dark:text-blue-200 text-lg leading-relaxed">
              {content.notes}
            </p>
          </section>
        )}

      </div>
    );
  }

  // Standard Content Display
  return (
    <div className={`space-y-8 animate-fade-in-up ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Explanation Section */}
      <section className={`bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-${themeColor}-100 dark:border-slate-800 relative overflow-hidden`}>
        <div className="flex items-center justify-between mb-4">
            <div className={`flex items-center gap-3 text-${themeColor}-600 dark:text-${themeColor}-400`}>
                <BookOpen size={24} />
                <h2 className="text-2xl font-bold">Explanation</h2>
            </div>
            {renderActionButtons()}
        </div>
        <p className="text-gray-700 dark:text-slate-300 text-lg leading-relaxed whitespace-pre-line">
          {content.explanation}
        </p>
      </section>

      {/* Real-life Examples Section */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-emerald-100 dark:border-emerald-900/30">
        <div className="flex items-center gap-3 mb-4 text-emerald-600 dark:text-emerald-400">
          <Lightbulb size={24} />
          <h2 className="text-2xl font-bold">Real-Life Examples</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {content.examples.map((ex, i) => (
                <div key={i} className="bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-xl border border-emerald-100 dark:border-emerald-800">
                    <span className="block font-bold text-emerald-800 dark:text-emerald-300 mb-1">Example {i + 1}</span>
                    <p className="text-emerald-900 dark:text-emerald-100">{ex}</p>
                </div>
            ))}
        </div>
      </section>

      {/* Quiz Section */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-amber-100 dark:border-amber-900/30">
        <div className="flex items-center gap-3 mb-6 text-amber-600 dark:text-amber-500">
          <CheckSquare size={24} />
          <h2 className="text-2xl font-bold">Practice Quiz</h2>
        </div>
        <QuizSection 
          questions={content.quiz} 
          onComplete={onQuizComplete}
          focusAreas={content.focusAreas} 
        />
      </section>

      {/* Revision Tips Section - Replaced with Flashcards */}
      <section className="bg-slate-900 rounded-2xl p-6 shadow-lg border border-slate-700 relative overflow-hidden">
         {/* Background Effect for Glassmorphism Context */}
         <div className="absolute top-[-50%] left-[-20%] w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,_rgba(76,29,149,0.15),_transparent_70%)] pointer-events-none"></div>
         <div className="absolute bottom-[-50%] right-[-20%] w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.15),_transparent_70%)] pointer-events-none"></div>

        <div className="flex items-center gap-3 mb-4 text-white relative z-10">
          <BrainCircuit size={24} className="text-purple-400" />
          <h2 className="text-2xl font-bold">Revision Flashcards</h2>
        </div>
        <p className="text-sm text-slate-300 mb-4 ml-1 relative z-10">Tap the glass cards to reveal data segments.</p>
        <div className="relative z-10">
            <FlashcardSection tips={content.revisionTips} />
        </div>
      </section>

    </div>
  );
};

export default ResultDisplay;
