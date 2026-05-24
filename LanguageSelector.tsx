
import React from 'react';
import { Language } from '../types';
import { Globe, ChevronDown } from 'lucide-react';

interface LanguageSelectorProps {
  selectedLanguage: Language;
  onSelect: (lang: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selectedLanguage, onSelect }) => {
  // STRICT ORDERING AS REQUESTED
  const languageOrder = [
    Language.English,
    Language.Hindi,
    Language.Spanish,
    Language.French,
    Language.Arabic,
    Language.Chinese,
    Language.Bengali,
    Language.Portuguese,
    Language.Russian,
    Language.Urdu,
    Language.Japanese,
    Language.Korean,
    Language.Tamil,
    Language.Telugu,
    Language.Malayalam,
    Language.Kannada,
    Language.Marathi,
    Language.Gujarati,
    Language.Punjabi,
    Language.Kuria
  ];

  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Globe size={20} className="text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
      </div>
      
      <select
        value={selectedLanguage}
        onChange={(e) => onSelect(e.target.value as Language)}
        className="block w-full pl-12 pr-10 py-4 text-base bg-white border-2 border-slate-200 text-slate-700 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm appearance-none cursor-pointer hover:border-indigo-300"
        aria-label="Select Language"
      >
        {languageOrder.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>
      
      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
        <ChevronDown size={20} className="text-slate-400" />
      </div>
    </div>
  );
};

export default LanguageSelector;
