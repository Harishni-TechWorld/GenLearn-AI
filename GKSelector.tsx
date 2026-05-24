
import React from 'react';
import { Dog, Rocket, Flag, Sparkles, User, Trees } from 'lucide-react';

interface GKSelectorProps {
  onSelectTopic: (topic: string) => void;
  selectedTopic: string;
}

const GKSelector: React.FC<GKSelectorProps> = ({ onSelectTopic, selectedTopic }) => {
  const topics = [
    { label: 'Animals', icon: <Dog size={18} />, color: 'text-orange-600 bg-orange-50 border-orange-200' },
    { label: 'Space', icon: <Rocket size={18} />, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    { label: 'Countries & Flags', icon: <Flag size={18} />, color: 'text-red-600 bg-red-50 border-red-200' },
    { label: 'Science Facts', icon: <Sparkles size={18} />, color: 'text-blue-600 bg-blue-50 border-blue-200' },
    { label: 'Famous People', icon: <User size={18} />, color: 'text-purple-600 bg-purple-50 border-purple-200' },
    { label: 'Nature', icon: <Trees size={18} />, color: 'text-green-600 bg-green-50 border-green-200' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
      {topics.map((t) => {
        const isSelected = selectedTopic === t.label;
        // Extract color from text-color-600 string
        const themeColor = t.color.split(' ')[0].split('-')[1];

        return (
            <button
            key={t.label}
            onClick={() => onSelectTopic(t.label)}
            className={`
                flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-300 group
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500
                ${isSelected 
                ? `bg-${themeColor}-500/10 border-${themeColor}-500 text-${themeColor}-700 dark:text-${themeColor}-400 shadow-[0_0_15px_var(--tw-shadow-color)] shadow-${themeColor}-500/30 font-bold scale-[1.02]` 
                : 'bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }
            `}
            >
            <div className={`shrink-0 transition-transform duration-300 ${isSelected ? 'scale-110' : 'group-hover:scale-110'}`}>{t.icon}</div>
            <span className="text-sm">{t.label}</span>
            </button>
        );
      })}
    </div>
  );
};

export default GKSelector;
