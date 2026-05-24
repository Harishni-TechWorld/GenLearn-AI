
import React from 'react';
import { Subject, ClassLevel } from '../types';
import {
  BookOpen, Calculator, Globe, Leaf, Lightbulb, Languages,
  FlaskConical, Atom, TestTube, Dna, Cpu, Hourglass, TrendingUp, Scale, Code,
  Microscope, Briefcase, Landmark, Users, Brain, Activity, FileText
} from 'lucide-react';

interface SubjectSelectorProps {
  selectedClass: ClassLevel | null;
  selectedSubject: Subject | null;
  onSelect: (subject: Subject) => void;
}

const SubjectSelector: React.FC<SubjectSelectorProps> = ({ selectedClass, selectedSubject, onSelect }) => {
  
  // Define all subject data with higher contrast colors (700 series text on 50 series bg)
  const allSubjects = {
    // Primary
    [Subject.Math]: { label: 'Mathematics', icon: <Calculator size={20} />, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    [Subject.English]: { label: 'English', icon: <BookOpen size={20} />, color: 'bg-rose-50 text-rose-700 border-rose-200' },
    [Subject.EnvScience]: { label: 'Env. Science', icon: <Leaf size={20} />, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    [Subject.GK]: { label: 'General Knowledge', icon: <Lightbulb size={20} />, color: 'bg-amber-50 text-amber-700 border-amber-200' },
    [Subject.RegionalLanguage]: { label: 'Regional Lang', icon: <Languages size={20} />, color: 'bg-orange-50 text-orange-700 border-orange-200' },
    
    // Middle & High School
    [Subject.GeneralScience]: { label: 'General Science', icon: <Microscope size={20} />, color: 'bg-teal-50 text-teal-700 border-teal-200' },
    [Subject.Physics]: { label: 'Physics', icon: <Atom size={20} />, color: 'bg-violet-50 text-violet-700 border-violet-200' },
    [Subject.Chemistry]: { label: 'Chemistry', icon: <TestTube size={20} />, color: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200' },
    [Subject.Biology]: { label: 'Biology', icon: <Dna size={20} />, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    [Subject.History]: { label: 'History', icon: <Hourglass size={20} />, color: 'bg-stone-50 text-stone-700 border-stone-200' },
    [Subject.Geography]: { label: 'Geography', icon: <Globe size={20} />, color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
    [Subject.Civics]: { label: 'Civics', icon: <Scale size={20} />, color: 'bg-orange-50 text-orange-700 border-orange-200' },
    [Subject.Economics]: { label: 'Economics', icon: <TrendingUp size={20} />, color: 'bg-lime-50 text-lime-700 border-lime-200' },
    [Subject.ComputerScience]: { label: 'Comp. Science', icon: <Cpu size={20} />, color: 'bg-slate-50 text-slate-700 border-slate-200' },
    
    // Class 11-12 Specifics
    [Subject.Accountancy]: { label: 'Accountancy', icon: <FileText size={20} />, color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    [Subject.BusinessStudies]: { label: 'Business Studies', icon: <Briefcase size={20} />, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    [Subject.PoliticalScience]: { label: 'Pol. Science', icon: <Landmark size={20} />, color: 'bg-orange-50 text-orange-700 border-orange-200' },
    [Subject.Sociology]: { label: 'Sociology', icon: <Users size={20} />, color: 'bg-pink-50 text-pink-700 border-pink-200' },
    [Subject.Psychology]: { label: 'Psychology', icon: <Brain size={20} />, color: 'bg-rose-50 text-rose-700 border-rose-200' },
    [Subject.PhysicalEducation]: { label: 'Physical Edu.', icon: <Activity size={20} />, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },

    // Fallback/Legacy
    [Subject.Science]: { label: 'Science', icon: <FlaskConical size={20} />, color: 'bg-green-50 text-green-700 border-green-200' },
    [Subject.Coding]: { label: 'Coding', icon: <Code size={20} />, color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  };

  // Determine which subjects to show based on class
  let visibleSubjects: Subject[] = [];

  if (selectedClass) {
    const cls = selectedClass as string;
    
    if (['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'].includes(cls)) {
      visibleSubjects = [
        Subject.Math,
        Subject.English,
        Subject.EnvScience,
        Subject.GK,
        Subject.RegionalLanguage
      ];
    } else if (['Class 6', 'Class 7', 'Class 8'].includes(cls)) {
      visibleSubjects = [
        Subject.Math,
        Subject.Physics,
        Subject.Chemistry,
        Subject.Biology,
        Subject.GeneralScience, // Special rule for 6-8
        Subject.History,
        Subject.Geography,
        Subject.Civics,
        Subject.Economics,
        Subject.English,
        Subject.ComputerScience,
        Subject.RegionalLanguage
      ];
    } else if (['Class 9', 'Class 10'].includes(cls)) {
      visibleSubjects = [
        Subject.Math,
        Subject.Physics,
        Subject.Chemistry,
        Subject.Biology,
        Subject.History,
        Subject.Geography,
        Subject.Civics,
        Subject.Economics,
        Subject.English,
        Subject.ComputerScience,
        Subject.RegionalLanguage
      ];
    } else if (['Class 11', 'Class 12'].includes(cls)) {
      visibleSubjects = [
        // Science
        Subject.Physics,
        Subject.Chemistry,
        Subject.Math,
        Subject.Biology,
        Subject.ComputerScience,
        // Commerce
        Subject.Accountancy,
        Subject.BusinessStudies,
        Subject.Economics,
        // Arts
        Subject.History,
        Subject.Geography,
        Subject.PoliticalScience,
        Subject.Sociology,
        Subject.Psychology,
        // Common
        Subject.English,
        Subject.PhysicalEducation
      ];
    }
  } else {
    // Fallback logic
    visibleSubjects = [Subject.Math, Subject.English];
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {visibleSubjects.map((subId) => {
        const sub = allSubjects[subId as keyof typeof allSubjects];
        if (!sub) return null;

        const isSelected = selectedSubject === subId;
        // Extract theme color from bg-color-50 string to create neon effect
        const themeColor = sub.color.split(' ')[0].split('-')[1];

        return (
          <button
            key={subId}
            onClick={() => onSelect(subId)}
            className={`
              relative p-4 rounded-xl border transition-all duration-300 ease-out flex flex-col items-center justify-center gap-2 text-center h-full min-h-[100px] group
              focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2
              ${isSelected 
                ? `bg-${themeColor}-500/10 border-${themeColor}-500 text-${themeColor}-600 dark:text-${themeColor}-400 shadow-[0_0_20px_var(--tw-shadow-color)] shadow-${themeColor}-500/30 scale-105 z-10 font-bold` 
                : 'bg-white dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-md'
              }
            `}
            aria-pressed={isSelected}
          >
            <div className={`p-2.5 rounded-full transition-colors duration-300 ${isSelected ? `bg-${themeColor}-500/20 text-${themeColor}-600 dark:text-${themeColor}-300` : 'bg-slate-100 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 group-hover:scale-110'}`}>
              {sub.icon}
            </div>
            <span className="text-sm tracking-wide">{sub.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default SubjectSelector;
