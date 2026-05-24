
import React from 'react';
import { X, BookOpen, Trophy, Cpu, Heart } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  const { themeColor } = useTheme();
  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
    >
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative animate-scale-up">
        
        {/* Header */}
        <div className={`bg-gradient-to-r from-${themeColor}-600 to-purple-600 p-6 text-white flex justify-between items-start`}>
          <div>
            <h2 id="modal-title" className="text-2xl font-bold">Welcome to GenLearn AI</h2>
            <p className="text-indigo-100 text-sm mt-1">Your personal AI tutor for everything.</p>
          </div>
          <button 
            onClick={onClose}
            className="text-white/80 hover:text-white hover:bg-white/20 p-1 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close Info Modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          
          <section>
            <h3 className="font-bold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
              <BookOpen size={18} className={`text-${themeColor}-500`} />
              How to use
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex gap-2">
                <span className="font-bold text-slate-400">1.</span>
                <span>Select your <strong>Section</strong> (School, Exams, or Technical).</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-slate-400">2.</span>
                <span>Choose your <strong>Class/Exam/Tech</strong> and Subject.</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-slate-400">3.</span>
                <span>Type any <strong>Topic</strong> or Question you have.</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-slate-400">4.</span>
                <span>Click <strong>Explain Now</strong> to get an instant AI lesson!</span>
              </li>
            </ul>
          </section>

          <section className="grid grid-cols-3 gap-3">
             <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl text-center border border-slate-100 dark:border-slate-700">
                <div className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2">
                    <BookOpen size={16} />
                </div>
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300">School</div>
             </div>
             <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl text-center border border-slate-100 dark:border-slate-700">
                <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Trophy size={16} />
                </div>
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300">Exams</div>
             </div>
             <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl text-center border border-slate-100 dark:border-slate-700">
                <div className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Cpu size={16} />
                </div>
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300">Technical</div>
             </div>
          </section>

          <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 p-4 rounded-xl text-xs text-amber-800 dark:text-amber-400">
            <strong>Note:</strong> GenLearn AI uses advanced artificial intelligence to generate content. While usually accurate, please double-check critical information with your textbooks.
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-50 dark:bg-slate-800 p-4 text-center border-t border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center justify-center gap-1">
            Made with <Heart size={12} className="text-red-400 fill-red-400" /> for students everywhere
          </p>
        </div>

      </div>
    </div>
  );
};

export default InfoModal;
