
import React from 'react';
import { ClassLevel } from '../types';
import { GraduationCap } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface ClassSelectorProps {
  selectedClass: ClassLevel | null;
  onSelect: (c: ClassLevel) => void;
}

const ClassSelector: React.FC<ClassSelectorProps> = ({ selectedClass, onSelect }) => {
  const { themeColor } = useTheme();

  const classes: ClassLevel[] = [
    'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
    'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10',
    'Class 11', 'Class 12'
  ];

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
      {classes.map((c) => {
        const isSelected = selectedClass === c;
        return (
          <button
            key={c}
            onClick={() => onSelect(c)}
            className={`
              group relative py-3 px-1 rounded-[18px] border text-sm font-bold
              flex flex-col items-center gap-1 backdrop-blur-[10px]
              transition-all duration-[250ms] ease-out
              focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8c52ff] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900
              ${isSelected
                ? 'bg-[rgba(120,80,255,0.15)] border-[rgba(120,80,255,0.8)] shadow-[0_0_15px_rgba(150,80,255,0.5)] -translate-y-1 text-[#8c52ff]'
                : 'bg-white/50 dark:bg-[rgba(255,255,255,0.08)] border-[rgba(120,80,255,0.4)] text-slate-600 dark:text-slate-200 hover:-translate-y-1 hover:shadow-[0_0_12px_rgba(150,80,255,0.6)]'
              }
            `}
            aria-pressed={isSelected}
          >
            <GraduationCap
              size={16}
              className={`
                transition-all duration-300
                ${isSelected
                   ? 'text-[#8c52ff] drop-shadow-[0_0_8px_rgba(140,82,255,0.6)]'
                   : 'text-[#8c52ff] opacity-80 group-hover:opacity-100 group-hover:drop-shadow-[0_0_8px_rgba(140,82,255,0.6)]'
                 }
              `}
            />
            <span className="text-xs sm:text-sm whitespace-nowrap">{c}</span>
          </button>
        );
      })}
    </div>
  );
};

export default ClassSelector;
