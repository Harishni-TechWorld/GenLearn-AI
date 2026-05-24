
import React from 'react';
import { ProgrammingLanguage } from '../types';
import { FileCode, Coffee, Hash, Terminal, Codepen, Box, Smartphone, Server, Gem, Settings, Wind, FileJson } from 'lucide-react';

interface ProgrammingLanguageSelectorProps {
  selectedLanguage: ProgrammingLanguage | null;
  onSelect: (lang: ProgrammingLanguage) => void;
}

const ProgrammingLanguageSelector: React.FC<ProgrammingLanguageSelectorProps> = ({ selectedLanguage, onSelect }) => {
  const languages = [
    { id: ProgrammingLanguage.Python, icon: <Hash size={18} />, color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
    { id: ProgrammingLanguage.Java, icon: <Coffee size={18} />, color: 'bg-red-50 text-red-700 border-red-200' },
    { id: ProgrammingLanguage.C, icon: <Terminal size={18} />, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { id: ProgrammingLanguage.CPP, icon: <FileCode size={18} />, label: 'C++', color: 'bg-blue-50 text-blue-800 border-blue-300' },
    { id: ProgrammingLanguage.JavaScript, icon: <Codepen size={18} />, color: 'bg-yellow-50 text-yellow-600 border-yellow-300' },
    { id: ProgrammingLanguage.TypeScript, icon: <FileJson size={18} />, color: 'bg-blue-50 text-blue-600 border-blue-200' },
    { id: ProgrammingLanguage.Go, icon: <Box size={18} />, color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
    { id: ProgrammingLanguage.Swift, icon: <Wind size={18} />, color: 'bg-orange-50 text-orange-600 border-orange-200' },
    { id: ProgrammingLanguage.Kotlin, icon: <Smartphone size={18} />, color: 'bg-purple-50 text-purple-600 border-purple-200' },
    { id: ProgrammingLanguage.PHP, icon: <Server size={18} />, color: 'bg-indigo-50 text-indigo-600 border-indigo-200' },
    { id: ProgrammingLanguage.Ruby, icon: <Gem size={18} />, color: 'bg-red-50 text-red-600 border-red-200' },
    { id: ProgrammingLanguage.Rust, icon: <Settings size={18} />, color: 'bg-orange-50 text-orange-700 border-orange-200' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {languages.map((lang) => (
        <button
          key={lang.id}
          onClick={() => onSelect(lang.id)}
          className={`
            flex items-center justify-center gap-2 py-3 px-2 rounded-xl border font-medium text-sm transition-all duration-200
            ${selectedLanguage === lang.id
              ? `${lang.color} ring-2 ring-offset-1 ring-indigo-200 shadow-md transform scale-105 border-transparent`
              : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50'
            }
          `}
        >
          {lang.icon}
          <span>{lang.label || lang.id}</span>
        </button>
      ))}
    </div>
  );
};

export default ProgrammingLanguageSelector;
