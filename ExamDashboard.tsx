
import React, { useState } from 'react';
import { ExamCategory, CompetitiveExam } from '../types';
import { Stethoscope, GraduationCap, Briefcase, Shield, ChevronRight, CheckCircle2, Globe, Map, Target } from 'lucide-react';

interface ExamDashboardProps {
  selectedExam: CompetitiveExam | null;
  onSelectExam: (exam: CompetitiveExam) => void;
}

const ExamDashboard: React.FC<ExamDashboardProps> = ({ selectedExam, onSelectExam }) => {
  const [activeCategory, setActiveCategory] = useState<ExamCategory>(ExamCategory.EngineeringMedical);

  const categories = [
    { id: ExamCategory.EngineeringMedical, label: 'Eng & Medical', icon: <Stethoscope size={18} />, color: 'cyan' },
    { id: ExamCategory.HigherStudies, label: 'Entrance Exams', icon: <GraduationCap size={18} />, color: 'fuchsia' },
    { id: ExamCategory.GovtJobs, label: 'Govt Jobs', icon: <Briefcase size={18} />, color: 'amber' },
    { id: ExamCategory.Defense, label: 'Defense', icon: <Shield size={18} />, color: 'emerald' },
    { id: ExamCategory.International, label: 'Study Abroad', icon: <Globe size={18} />, color: 'sky' },
    { id: ExamCategory.AsianExams, label: 'Asian Exams', icon: <Map size={18} />, color: 'rose' },
  ];

  const exams: Record<ExamCategory, CompetitiveExam[]> = {
    [ExamCategory.EngineeringMedical]: [CompetitiveExam.JEEMain, CompetitiveExam.JEEAdvanced, CompetitiveExam.NEET],
    [ExamCategory.HigherStudies]: [CompetitiveExam.CUET, CompetitiveExam.CLAT, CompetitiveExam.NIFT, CompetitiveExam.NID],
    [ExamCategory.GovtJobs]: [CompetitiveExam.UPSC, CompetitiveExam.SSC, CompetitiveExam.Banking, CompetitiveExam.Railway, CompetitiveExam.StatePSC],
    [ExamCategory.Defense]: [CompetitiveExam.NDA, CompetitiveExam.CDS, CompetitiveExam.AFCAT],
    [ExamCategory.International]: [CompetitiveExam.SAT, CompetitiveExam.ACT, CompetitiveExam.GRE, CompetitiveExam.GMAT, CompetitiveExam.IELTS, CompetitiveExam.TOEFL, CompetitiveExam.PTE],
    [ExamCategory.AsianExams]: [CompetitiveExam.Gaokao, CompetitiveExam.JapanCommonTest, CompetitiveExam.CSAT],
  };

  // Find the color of the currently active category to style the child cards
  const currentCategoryColor = categories.find(c => c.id === activeCategory)?.color || 'indigo';

  return (
    <div className="space-y-8">
      
      {/* Category Pills - Futuristic Style */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {categories.map((cat) => {
           const isActive = activeCategory === cat.id;
           // Dynamic Neon Classes based on color prop
           const activeClass = `border-${cat.color}-500 text-${cat.color}-400 shadow-[0_0_15px_var(--tw-shadow-color)] shadow-${cat.color}-500/30 bg-${cat.color}-950/40`;
           
           return (
            <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`
                  flex items-center justify-center gap-2 p-3 rounded-lg border transition-all duration-300
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
                  ${isActive 
                    ? `${activeClass} font-bold transform scale-[1.02]` 
                    : 'bg-slate-800/40 border-slate-700/50 text-slate-400 hover:bg-slate-800/80 hover:text-slate-200 hover:border-slate-600'
                  }
                `}
            >
                {cat.icon}
                <span className="text-xs sm:text-sm whitespace-nowrap">{cat.label}</span>
            </button>
           );
        })}
      </div>

      {/* Exam Grid - Data Module Style */}
      <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-700/50 p-6 shadow-inner animate-fade-in-up relative overflow-hidden">
        {/* Ambient Glow background based on category */}
        <div className={`absolute top-0 right-0 w-64 h-64 bg-${currentCategoryColor}-500/10 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none transition-colors duration-700`}></div>

        <div className="flex items-center gap-2 mb-4 text-slate-400 text-sm uppercase tracking-wider font-bold relative z-10">
            <Target size={16} className={`text-${currentCategoryColor}-400`} />
            Available Exams
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 relative z-10">
            {exams[activeCategory].map((exam) => {
                const isSelected = selectedExam === exam;
                return (
                    <button
                        key={exam}
                        onClick={() => onSelectExam(exam)}
                        className={`
                            group relative flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-300 overflow-hidden
                            focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-${currentCategoryColor}-500
                            ${isSelected 
                                ? `bg-${currentCategoryColor}-500/10 border-${currentCategoryColor}-500 text-white shadow-[0_0_20px_var(--tw-shadow-color)] shadow-${currentCategoryColor}-500/40 scale-[1.02] z-10` 
                                : `bg-slate-800/30 border-slate-700/50 text-slate-300 hover:bg-slate-800/60 hover:border-${currentCategoryColor}-500/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-${currentCategoryColor}-500/10`
                            }
                        `}
                    >
                         {/* Hover Gradient Overlay */}
                         <div className={`absolute inset-0 bg-gradient-to-r from-${currentCategoryColor}-500/10 to-transparent opacity-0 transition-opacity duration-300 ${isSelected ? 'opacity-100' : 'group-hover:opacity-50'}`}></div>
                        
                        <span className={`relative z-10 font-bold tracking-wide transition-colors ${isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>{exam}</span>
                        
                        {isSelected ? (
                            <CheckCircle2 size={18} className={`relative z-10 text-${currentCategoryColor}-400 drop-shadow-[0_0_8px_currentColor]`} />
                        ) : (
                            <ChevronRight size={18} className="relative z-10 text-slate-500 group-hover:text-white transition-transform group-hover:translate-x-1" />
                        )}
                    </button>
                );
            })}
        </div>
      </div>

    </div>
  );
};

export default ExamDashboard;
