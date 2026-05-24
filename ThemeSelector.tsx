
import React, { useState, useRef, useEffect } from 'react';
import { useTheme, ThemeName } from '../contexts/ThemeContext';
import { Check, Palette, Moon, Loader2 } from 'lucide-react';

const ThemeSelector: React.FC = () => {
  const { currentThemeName, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isChanging, setIsChanging] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const themes: { name: ThemeName; colorClass: string; icon?: React.ReactNode }[] = [
    { name: 'Purple', colorClass: 'bg-indigo-600' },
    { name: 'Blue', colorClass: 'bg-blue-600' },
    { name: 'Green', colorClass: 'bg-emerald-600' },
    { name: 'Dark', colorClass: 'bg-slate-900', icon: <Moon size={12} className="text-white" /> },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleThemeChange = (name: ThemeName) => {
    if (name === currentThemeName) return;

    setIsChanging(true);
    setTheme(name);
    setIsOpen(false);

    // Simulate a transition period to show the loading state during the CSS transition
    setTimeout(() => {
        setIsChanging(false);
    }, 600);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button 
        onClick={() => !isChanging && setIsOpen(!isOpen)}
        disabled={isChanging}
        className={`p-2.5 rounded-full transition-all duration-200 border border-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${isOpen || isChanging ? 'bg-slate-100 dark:bg-slate-800 text-indigo-600 shadow-inner' : 'text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
        title="Customize Theme"
        aria-label="Customize Theme"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {isChanging ? (
            <Loader2 size={20} className="animate-spin text-indigo-600 dark:text-indigo-400" />
        ) : (
            <Palette size={20} />
        )}
      </button>

      {isOpen && !isChanging && (
        <div 
            className="absolute right-0 top-full mt-2 p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl flex items-center gap-3 z-50 min-w-[180px] justify-center animate-fade-in-up"
            role="menu"
            aria-label="Theme Options"
        >
            {themes.map((t) => (
                <button
                key={t.name}
                onClick={() => handleThemeChange(t.name)}
                className={`
                    w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500
                    ${t.colorClass}
                    ${currentThemeName === t.name ? 'ring-2 ring-offset-2 ring-slate-400 dark:ring-offset-slate-800 scale-110 shadow-md' : 'opacity-70 hover:opacity-100'}
                `}
                title={`${t.name} Theme`}
                aria-label={`${t.name} Theme`}
                role="menuitem"
                >
                {currentThemeName === t.name && (
                    t.icon ? null : <Check size={14} className="text-white" />
                )}
                {t.icon}
                </button>
            ))}
        </div>
      )}
    </div>
  );
};

export default ThemeSelector;
