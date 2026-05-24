import React, { useState } from 'react';
import { X, MessageSquare, Send, CheckCircle, Loader2, AlertCircle, HelpCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose }) => {
  const { themeColor } = useTheme();
  const [feedbackType, setFeedbackType] = useState('suggestion');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Auto close after 2.5 seconds
      setTimeout(() => {
        handleClose();
      }, 2500);
    }, 1500);
  };

  const handleClose = () => {
    onClose();
    // Reset state after transition
    setTimeout(() => {
        setIsSuccess(false);
        setMessage('');
        setEmail('');
        setFeedbackType('suggestion');
        setIsSubmitting(false);
    }, 300);
  };

  const getTypeIcon = () => {
      switch(feedbackType) {
          case 'bug': return <AlertCircle size={18} />;
          case 'question': return <HelpCircle size={18} />;
          default: return <MessageSquare size={18} />;
      }
  };

  return (
    <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in"
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-title"
    >
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative animate-scale-up border border-slate-200 dark:border-slate-800">
        
        {/* Header */}
        <div className={`bg-gradient-to-r from-${themeColor}-600 to-indigo-600 p-5 text-white flex justify-between items-center`}>
          <div className="flex items-center gap-2">
            <MessageSquare size={20} className="text-white/90" />
            <h2 id="feedback-title" className="text-xl font-bold">Send Feedback</h2>
          </div>
          <button 
            onClick={handleClose}
            className="text-white/80 hover:text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close Feedback Modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
            {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className={`w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center mb-4 animate-bounce shadow-xl shadow-green-500/20`}>
                        <CheckCircle size={32} />
                    </div>
                    <div className="animate-fade-in-up">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Thank You!</h3>
                        <p className="text-slate-600 dark:text-slate-400">Your feedback has been sent successfully.<br/>We appreciate your input.</p>
                    </div>
                    <button 
                        onClick={handleClose}
                        className="mt-6 px-6 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                        Close
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="feedback-type" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">Feedback Type</label>
                        <div className="relative">
                            <div className={`absolute left-3 top-1/2 -translate-y-1/2 text-${themeColor}-500 pointer-events-none`}>
                                {getTypeIcon()}
                            </div>
                            <select
                                id="feedback-type"
                                value={feedbackType}
                                onChange={(e) => setFeedbackType(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 text-slate-700 dark:text-slate-200 font-medium appearance-none cursor-pointer"
                            >
                                <option value="suggestion">💡 Suggestion / Feature Request</option>
                                <option value="bug">🪲 Bug Report / Issue</option>
                                <option value="question">❓ Question</option>
                                <option value="other">📝 Other</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="feedback-message" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">Your Message</label>
                        <textarea
                            id="feedback-message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Tell us what you think or what went wrong..."
                            rows={4}
                            required
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 text-slate-700 dark:text-slate-200 placeholder-slate-400 resize-none"
                        ></textarea>
                    </div>

                    <div>
                        <label htmlFor="feedback-email" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">Email (Optional)</label>
                        <input
                            type="email"
                            id="feedback-email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="So we can reply to you"
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 text-slate-700 dark:text-slate-200 placeholder-slate-400"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting || !message.trim()}
                        className={`w-full py-3 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2
                            ${isSubmitting || !message.trim()
                                ? 'bg-slate-400 dark:bg-slate-700 cursor-not-allowed shadow-none' 
                                : `bg-gradient-to-r from-${themeColor}-600 to-indigo-600 hover:from-${themeColor}-500 hover:to-indigo-500 shadow-${themeColor}-500/30 transform active:scale-[0.98]`
                            }
                        `}
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 size={20} className="animate-spin" />
                                <span>Sending...</span>
                            </>
                        ) : (
                            <>
                                <Send size={18} />
                                <span>Submit Feedback</span>
                            </>
                        )}
                    </button>
                </form>
            )}
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;