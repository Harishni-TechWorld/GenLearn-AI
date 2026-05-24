
import React, { useState, useRef, useEffect } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircle, XCircle, Award, Star, RotateCcw, Target } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface QuizSectionProps {
  questions: QuizQuestion[];
  onComplete?: (score: number, total: number) => void;
  focusAreas?: string[];
}

const QuizSection: React.FC<QuizSectionProps> = ({ questions, onComplete, focusAreas }) => {
  const { themeColor } = useTheme();
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [showResults, setShowResults] = useState<{ [key: number]: boolean }>({});
  const [quizFinished, setQuizFinished] = useState(false);
  const scoreRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to score when finished
  useEffect(() => {
    if (quizFinished && scoreRef.current) {
        scoreRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [quizFinished]);

  // Encouraging Sound Effect
  useEffect(() => {
    if (quizFinished) {
      try {
        // Using a subtle, uplifting chime sound
        const audio = new Audio('https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/bonus.wav');
        audio.volume = 0.4; // Soft volume to be effective but not bold
        audio.play().catch(err => console.debug("Audio autoplay blocked:", err));
      } catch (e) {
        console.debug("Audio initialization failed");
      }
    }
  }, [quizFinished]);

  const handleOptionClick = (questionIndex: number, option: string) => {
    if (showResults[questionIndex] || quizFinished) return; // Prevent changing after revealing or finishing

    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: option,
    }));
    
    // Auto-reveal result for this question
    setShowResults(prev => ({
        ...prev,
        [questionIndex]: true
    }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correctAnswer) {
            score += 1;
        }
    });
    return score;
  };

  const handleFinishQuiz = () => {
      setQuizFinished(true);
      const allResults: {[key:number]: boolean} = {};
      questions.forEach((_, idx) => allResults[idx] = true);
      setShowResults(allResults);

      // Notify parent about completion
      const finalScore = calculateScore();
      if (onComplete) {
        onComplete(finalScore, questions.length);
      }
  };

  const resetQuiz = () => {
      setSelectedAnswers({});
      setShowResults({});
      setQuizFinished(false);
  };

  const score = calculateScore();
  const totalQuestions = questions.length;
  const percentage = (score / totalQuestions) * 100;

  // Motivation Logic
  const getMotivation = () => {
      if (percentage === 100) return { title: "Perfect Score! 🌟", msg: "You're a genius! Absolutely outstanding work.", color: "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900" };
      if (percentage >= 80) return { title: "Amazing Job! 🚀", msg: "You've mastered this topic! Keep it up.", color: `text-${themeColor}-600 dark:text-${themeColor}-400 bg-${themeColor}-50 dark:bg-${themeColor}-900/20 border-${themeColor}-200 dark:border-${themeColor}-900` };
      if (percentage >= 50) return { title: "Good Effort! 👍", msg: "You're on the right track. Keep practicing!", color: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900" };
      return { title: "Great Start! 💪", msg: "Don't give up! Practice makes perfect.", color: "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-900" };
  };

  const motivation = getMotivation();

  return (
    <div className="space-y-6">
      
      {/* Questions List */}
      <div className="space-y-6">
        {questions.map((q, idx) => {
            const isAnswered = showResults[idx];
            const selected = selectedAnswers[idx];
            const isCorrect = selected === q.correctAnswer;

            return (
            <div key={idx} className={`bg-white dark:bg-slate-800 p-5 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm transition-opacity ${quizFinished && !isCorrect && selected ? 'ring-2 ring-red-100 dark:ring-red-900' : ''}`}>
                <h4 className="font-medium text-gray-800 dark:text-gray-100 mb-4 text-lg">
                <span className={`mr-2 text-${themeColor}-600 dark:text-${themeColor}-400 font-bold`}>Q{idx + 1}.</span> 
                {q.question}
                </h4>
                <div className="space-y-2" role="radiogroup" aria-label={`Question ${idx + 1}`}>
                {q.options.map((option) => {
                    let optionClass = "w-full text-left p-3 rounded-lg border transition-colors duration-200 flex justify-between items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 ";
                    
                    if (isAnswered) {
                    if (option === q.correctAnswer) {
                        optionClass += "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 font-medium";
                    } else if (option === selected && selected !== q.correctAnswer) {
                        optionClass += "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300";
                    } else {
                        optionClass += "bg-gray-50 dark:bg-slate-700/50 border-gray-100 dark:border-slate-700 text-gray-500 dark:text-slate-500 opacity-60";
                    }
                    } else {
                        optionClass += `bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:bg-${themeColor}-50 dark:hover:bg-${themeColor}-900/20 hover:border-${themeColor}-200 dark:hover:border-${themeColor}-800 text-gray-600 dark:text-gray-300 hover:text-${themeColor}-700 dark:hover:text-${themeColor}-300 cursor-pointer`;
                    }

                    return (
                    <button
                        key={option}
                        onClick={() => handleOptionClick(idx, option)}
                        disabled={isAnswered || quizFinished}
                        className={optionClass}
                        aria-checked={isAnswered && selected === option}
                        role="radio"
                    >
                        <span>{option}</span>
                        {isAnswered && option === q.correctAnswer && <CheckCircle size={18} className="text-green-600 dark:text-green-400" />}
                        {isAnswered && option === selected && selected !== q.correctAnswer && <XCircle size={18} className="text-red-600 dark:text-red-400" />}
                    </button>
                    );
                })}
                </div>
                {/* Result Feedback per question */}
                {isAnswered && (
                    <div className={`mt-3 text-sm font-medium flex items-center gap-2 ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`} role="alert">
                        {isCorrect ? (
                            <>
                                <Star size={16} fill="currentColor" />
                                <span>Correct! +1 Mark</span>
                            </>
                        ) : (
                            <span>Oops! The correct answer is: <strong>{q.correctAnswer}</strong></span>
                        )}
                    </div>
                )}
                {/* Step-by-Step Solution */}
                {isAnswered && q.solution && (
                    <div className="mt-3 bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-100 dark:border-blue-900 text-sm text-blue-800 dark:text-blue-200">
                        <span className="font-bold">Solution:</span> {q.solution}
                    </div>
                )}
            </div>
            );
        })}
      </div>

      {/* Finish Button */}
      {!quizFinished && questions.length > 0 && (
          <div className="flex justify-center pt-4">
              <button
                onClick={handleFinishQuiz}
                className={`bg-${themeColor}-600 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg shadow-${themeColor}-200 dark:shadow-none hover:bg-${themeColor}-700 transition-colors flex items-center gap-2 focus:outline-none focus:ring-4 focus:ring-${themeColor}-300`}
              >
                  <Award size={20} />
                  Finish Quiz & Check Score
              </button>
          </div>
      )}

      {/* Score Card - Visible when finished */}
      {quizFinished && (
          <div ref={scoreRef} className={`p-6 rounded-2xl border-2 flex flex-col items-center text-center animate-fade-in-up ${motivation.color}`} role="status">
              <Award size={48} className="mb-2" />
              <h3 className="text-2xl font-bold mb-1">{motivation.title}</h3>
              <p className="text-lg font-medium mb-4">{motivation.msg}</p>
              <div className="bg-white/60 dark:bg-black/20 rounded-xl px-6 py-3 border border-current/20">
                  <span className="text-3xl font-bold">{score}</span>
                  <span className="text-sm opacity-80 uppercase ml-2 font-bold tracking-wide">/ {totalQuestions} Marks</span>
              </div>
              
              {/* Detailed Syllabus Feedback for Low Scores */}
              {percentage < 70 && focusAreas && focusAreas.length > 0 && (
                  <div className="mt-6 w-full bg-white/50 dark:bg-black/20 border border-current/20 rounded-xl p-4 text-left">
                      <h4 className="flex items-center gap-2 font-bold mb-3 text-sm uppercase tracking-wide opacity-90">
                          <Target size={18} />
                          Focus Areas for Improvement
                      </h4>
                      <ul className="space-y-2">
                        {focusAreas.map((area, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm font-medium opacity-80">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current shrink-0"></span>
                              <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                  </div>
              )}

              <button 
                onClick={resetQuiz}
                className="mt-6 flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-full text-sm font-bold shadow-sm hover:scale-105 transition-transform text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-500"
              >
                  <RotateCcw size={16} /> Retry Quiz
              </button>
          </div>
      )}

    </div>
  );
};

export default QuizSection;
