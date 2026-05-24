
import React from 'react';
import { Stream } from '../types';
import { Microscope, TrendingUp, Palette } from 'lucide-react';

interface StreamSelectorProps {
  selectedStream: Stream | null;
  onSelect: (stream: Stream) => void;
}

const StreamSelector: React.FC<StreamSelectorProps> = ({ selectedStream, onSelect }) => {
  const streams = [
    { 
      id: 'Science', 
      label: 'Science (PCM/PCB)',
      icon: <Microscope size={24} />, 
      color: 'bg-blue-50 text-blue-700 border-blue-200' 
    },
    { 
      id: 'Commerce', 
      label: 'Commerce',
      icon: <TrendingUp size={24} />, 
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200' 
    },
    { 
      id: 'Arts', 
      label: 'Arts / Humanities',
      icon: <Palette size={24} />, 
      color: 'bg-rose-50 text-rose-700 border-rose-200' 
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {streams.map((s) => {
        const isSelected = selectedStream === s.id;
        // Extract theme color from bg-color-50 string
        const themeColor = s.color.split(' ')[0].split('-')[1];

        return (
            <button
            key={s.id}
            onClick={() => onSelect(s.id as Stream)}
            className={`
                flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300 gap-3 group
                focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500
                ${isSelected 
                ? `bg-${themeColor}-500/10 border-${themeColor}-500 text-${themeColor}-700 dark:text-${themeColor}-400 shadow-[0_0_20px_var(--tw-shadow-color)] shadow-${themeColor}-500/30 scale-[1.02] font-bold` 
                : 'bg-white dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-indigo-200 dark:hover:border-indigo-900'
                }
            `}
            >
            <div className={`p-3 rounded-full transition-colors duration-300 ${isSelected ? `bg-${themeColor}-500/20 text-${themeColor}-600 dark:text-${themeColor}-300` : 'bg-slate-100 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 group-hover:scale-110'}`}>
                {s.icon}
            </div>
            <span className="text-base font-medium tracking-wide">{s.label}</span>
            </button>
        );
      })}
    </div>
  );
};

export default StreamSelector;
