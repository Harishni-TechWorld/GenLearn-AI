
import React, { useState, useEffect, useRef } from 'react';
import { UserStats } from '../types';
import { X, User, Clock, Book, Trophy, Target, Star, Edit2, Save, Users, Shield, Crown, Camera, ImagePlus, TrendingUp, BarChart3 } from 'lucide-react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  stats: UserStats;
  onUpdateName: (name: string) => void;
  onUpdatePrivacy?: (isPublic: boolean) => void;
  onUpdateAvatar?: (avatar: string) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, stats, onUpdateName, onUpdatePrivacy, onUpdateAvatar }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(stats.name);
  const [activeTab, setActiveTab] = useState<'stats' | 'leaderboard'>('stats');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setNewName(stats.name);
  }, [stats.name]);

  if (!isOpen) return null;

  const handleSaveName = () => {
    onUpdateName(newName);
    setIsEditing(false);
  };

  const handleAvatarClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Image is too large. Please select an image under 2MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        const image = new Image();
        image.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 150;
          const MAX_HEIGHT = 150;
          let width = image.width;
          let height = image.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(image, 0, 0, width, height);
          
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          
          if (onUpdateAvatar) {
            onUpdateAvatar(dataUrl);
          }
        };
        image.src = readerEvent.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  // Determine Level based on XP
  const level = Math.floor(stats.xp / 500) + 1;
  const xpForNextLevel = 500;
  const currentLevelXP = stats.xp % 500;
  const progressPercent = (currentLevelXP / xpForNextLevel) * 100;

  // Formatting helpers
  const hours = (stats.studyMinutes / 60).toFixed(1);
  const accuracy = stats.totalQuestionsAttempted > 0 
    ? Math.round((stats.totalQuizPoints / stats.totalQuestionsAttempted) * 100) 
    : 0;

  // Theme Logic based on Level
  const getLevelTheme = (lvl: number) => {
      if (lvl <= 5) {
          // Beginner: Red
          return {
              name: 'Beginner',
              bg: 'bg-gradient-to-r from-red-500 to-orange-500',
              accent: 'text-red-500 dark:text-red-400',
              accentBg: 'bg-red-50 dark:bg-red-900/20',
              bar: 'bg-orange-300',
              badge: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
          };
      } else if (lvl <= 10) {
          // Intermediate: Yellow/Amber
          return {
              name: 'Intermediate',
              bg: 'bg-gradient-to-r from-amber-400 to-orange-500',
              accent: 'text-amber-600 dark:text-amber-400',
              accentBg: 'bg-amber-50 dark:bg-amber-900/20',
              bar: 'bg-yellow-200',
              badge: 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200'
          };
      } else if (lvl <= 20) {
          // Advanced: Green
          return {
              name: 'Advanced',
              bg: 'bg-gradient-to-r from-emerald-500 to-green-600',
              accent: 'text-emerald-600 dark:text-emerald-400',
              accentBg: 'bg-emerald-50 dark:bg-emerald-900/20',
              bar: 'bg-emerald-300',
              badge: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200'
          };
      } else {
          // Pro: Violet
          return {
              name: 'Pro',
              bg: 'bg-gradient-to-r from-violet-600 to-indigo-600',
              accent: 'text-violet-600 dark:text-violet-400',
              accentBg: 'bg-violet-50 dark:bg-violet-900/20',
              bar: 'bg-violet-300',
              badge: 'bg-violet-100 dark:bg-violet-900/30 text-violet-800 dark:text-violet-200'
          };
      }
  };

  const theme = getLevelTheme(level);

  // Milestone Calculations
  const nextLessonMilestone = Math.ceil((stats.lessonsCompleted + 1) / 10) * 10;
  const lessonProgress = (stats.lessonsCompleted / nextLessonMilestone) * 100;

  const nextQuizMilestone = Math.ceil((stats.quizzesTaken + 1) / 10) * 10;
  const quizProgress = (stats.quizzesTaken / nextQuizMilestone) * 100;

  // Donut Chart Calculations
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (accuracy / 100) * circumference;

  // Mock Leaderboard
  const getLeaderboard = () => {
      const mockUsers = [
          { name: "Alex CodeWizard", xp: 4500, lvl: 9, avatarBg: "bg-blue-100", isMe: false, avatar: undefined },
          { name: "Sarah Scholar", xp: 2300, lvl: 5, avatarBg: "bg-pink-100", isMe: false, avatar: undefined },
          { name: "Mike MathGenius", xp: 8900, lvl: 18, avatarBg: "bg-green-100", isMe: false, avatar: undefined },
          { name: "Emily Reader", xp: 1200, lvl: 3, avatarBg: "bg-yellow-100", isMe: false, avatar: undefined },
          { name: "David TechPro", xp: 15400, lvl: 31, avatarBg: "bg-purple-100", isMe: false, avatar: undefined },
      ];
      const currentUser = { name: stats.name, xp: stats.xp, lvl: level, isMe: true, avatarBg: "bg-indigo-100", avatar: stats.avatar };
      const allUsers = [...mockUsers, currentUser];
      return allUsers.sort((a, b) => b.xp - a.xp);
  };

  const leaderboard = getLeaderboard();

  return (
    <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in"
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-title"
    >
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden relative animate-scale-up max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800">
        
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
          aria-label="Upload Profile Picture"
        />

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/20 hover:bg-black/30 p-1.5 rounded-full transition-colors z-10 focus:outline-none focus:ring-2 focus:ring-white"
          aria-label="Close Profile Modal"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className={`${theme.bg} p-8 text-center text-white relative transition-colors duration-500`}>
            
            {/* Avatar Section */}
            <div className="relative w-28 h-28 mx-auto mb-4 group cursor-pointer" onClick={handleAvatarClick} role="button" aria-label="Change profile picture" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && handleAvatarClick()}>
               <div className="w-full h-full rounded-full border-4 border-white/30 shadow-xl overflow-hidden bg-white/20 backdrop-blur-md flex items-center justify-center">
                  {stats.avatar ? (
                    <img src={stats.avatar} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User size={56} className="text-white" />
                  )}
               </div>
               <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera size={28} className="text-white" />
               </div>
               <div className="absolute bottom-0 right-0 bg-white text-indigo-600 p-2 rounded-full shadow-md border border-indigo-100 hover:scale-110 transition-transform">
                  <ImagePlus size={16} />
               </div>
            </div>
            
            {isEditing ? (
                <div className="flex items-center justify-center gap-2 mb-2">
                    <input 
                        type="text" 
                        value={newName} 
                        onChange={(e) => setNewName(e.target.value)}
                        className="bg-white/20 border border-white/40 rounded px-2 py-1 text-center text-white font-bold placeholder-white/50 focus:outline-none focus:bg-white/30"
                        autoFocus
                        aria-label="Edit Name"
                    />
                    <button onClick={handleSaveName} className="p-1 hover:bg-white/20 rounded focus:outline-none focus:ring-2 focus:ring-white" aria-label="Save Name">
                        <Save size={18} />
                    </button>
                </div>
            ) : (
                <h2 id="profile-title" className="text-3xl font-bold flex items-center justify-center gap-2 mb-1">
                    {stats.name}
                    <button onClick={() => setIsEditing(true)} className="opacity-50 hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-white rounded" aria-label="Edit Name">
                        <Edit2 size={16} />
                    </button>
                </h2>
            )}
            
            <div className={`inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold tracking-wider uppercase shadow-sm border border-white/30`}>
                Level {level} {theme.name}
            </div>

            {/* XP Progress Bar */}
            <div className="mt-6 max-w-sm mx-auto" role="progressbar" aria-valuenow={currentLevelXP} aria-valuemin={0} aria-valuemax={xpForNextLevel} aria-label="XP Progress">
                <div className="flex justify-between text-xs font-medium text-white/80 mb-1">
                    <span>{currentLevelXP} XP</span>
                    <span>{xpForNextLevel} XP</span>
                </div>
                <div className="h-2 bg-black/20 rounded-full overflow-hidden">
                    <div className={`h-full ${theme.bar} transition-all duration-500`} style={{ width: `${progressPercent}%` }}></div>
                </div>
                <p className="text-xs text-white/70 mt-2">Earn {500 - currentLevelXP} more XP to reach Level {level + 1}</p>
            </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-100 dark:border-slate-800" role="tablist">
            <button 
                onClick={() => setActiveTab('stats')}
                role="tab"
                aria-selected={activeTab === 'stats'}
                className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${activeTab === 'stats' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400' : 'border-transparent text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-400'}`}
            >
                My Progress
            </button>
            <button 
                onClick={() => setActiveTab('leaderboard')}
                role="tab"
                aria-selected={activeTab === 'leaderboard'}
                className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${activeTab === 'leaderboard' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400' : 'border-transparent text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-400'}`}
            >
                Leaderboard
            </button>
        </div>

        {/* Stats Grid */}
        {activeTab === 'stats' && (
            <div className="p-6 md:p-8 bg-slate-50 dark:bg-slate-900 animate-fade-in space-y-8" role="tabpanel">
                
                {/* Stats Overview Cards */}
                <section>
                    <h3 className="text-slate-800 dark:text-white font-bold mb-4 flex items-center gap-2">
                        <Trophy size={20} className={theme.accent} />
                        Your Learning Contribution
                    </h3>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {/* Study Hours */}
                        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col items-center justify-center gap-2 text-center group hover:scale-105 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 flex items-center justify-center mb-1">
                                <Clock size={20} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-slate-800 dark:text-white">{hours}</div>
                                <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Hours Studied</div>
                            </div>
                        </div>

                        {/* Lessons */}
                        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col items-center justify-center gap-2 text-center group hover:scale-105 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-500 flex items-center justify-center mb-1">
                                <Book size={20} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-slate-800 dark:text-white">{stats.lessonsCompleted}</div>
                                <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Lessons Done</div>
                            </div>
                        </div>

                        {/* Contribution / XP (Dynamic Color) */}
                        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col items-center justify-center gap-2 text-center group hover:scale-105 transition-transform">
                            <div className={`w-10 h-10 rounded-full ${theme.accentBg} ${theme.accent} flex items-center justify-center mb-1 transition-colors duration-500`}>
                                <Star size={20} fill="currentColor" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-slate-800 dark:text-white">{stats.xp}</div>
                                <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total XP</div>
                            </div>
                        </div>

                        {/* Accuracy */}
                        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col items-center justify-center gap-2 text-center group hover:scale-105 transition-transform">
                            <div className="w-10 h-10 rounded-full bg-rose-50 dark:bg-rose-900/20 text-rose-500 flex items-center justify-center mb-1">
                                <Target size={20} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-slate-800 dark:text-white">{accuracy}%</div>
                                <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Avg Accuracy</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Visual Charts */}
                <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                    <h3 className="text-slate-800 dark:text-white font-bold mb-6 flex items-center gap-2">
                        <BarChart3 size={20} className={theme.accent} />
                        Performance Analytics
                    </h3>
                    
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                        
                        {/* Donut Chart for Accuracy */}
                        <div className="flex flex-col items-center justify-center gap-4 w-full md:w-1/3">
                            <div className="relative w-36 h-36">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle
                                        cx="72" cy="72" r={radius}
                                        stroke="currentColor" strokeWidth="8"
                                        fill="transparent"
                                        className="text-slate-100 dark:text-slate-700"
                                    />
                                    <circle
                                        cx="72" cy="72" r={radius}
                                        stroke="currentColor" strokeWidth="8"
                                        fill="transparent"
                                        strokeDasharray={circumference}
                                        strokeDashoffset={strokeDashoffset}
                                        strokeLinecap="round"
                                        className={`${theme.accent} transition-all duration-1000 ease-out`}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className={`text-3xl font-bold ${theme.accent}`}>{accuracy}%</span>
                                    <span className="text-[10px] uppercase font-bold text-slate-400">Accuracy</span>
                                </div>
                            </div>
                        </div>

                        {/* Milestone Bars */}
                        <div className="flex-1 w-full space-y-6">
                            
                            {/* Lessons Progress */}
                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <div className="flex items-center gap-2">
                                        <Book size={16} className="text-purple-500" />
                                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Next Lesson Goal</span>
                                    </div>
                                    <span className="text-xs font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20 px-2 py-0.5 rounded-full">
                                        {stats.lessonsCompleted} / {nextLessonMilestone}
                                    </span>
                                </div>
                                <div className="h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-700 ease-out"
                                        style={{ width: `${lessonProgress}%` }}
                                    ></div>
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1.5">Complete {nextLessonMilestone - stats.lessonsCompleted} more lessons to reach your milestone!</p>
                            </div>

                            {/* Quiz Progress */}
                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <div className="flex items-center gap-2">
                                        <Target size={16} className="text-rose-500" />
                                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Next Quiz Goal</span>
                                    </div>
                                    <span className="text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20 px-2 py-0.5 rounded-full">
                                        {stats.quizzesTaken} / {nextQuizMilestone}
                                    </span>
                                </div>
                                <div className="h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full bg-gradient-to-r from-rose-500 to-orange-500 rounded-full transition-all duration-700 ease-out"
                                        style={{ width: `${quizProgress}%` }}
                                    ></div>
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1.5">Take {nextQuizMilestone - stats.quizzesTaken} more quizzes to reach your milestone!</p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Info Box */}
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-indigo-100 dark:border-indigo-900/30 flex items-start gap-3">
                    <div className="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 p-2 rounded-lg shrink-0">
                        <TrendingUp size={18} />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">How to contribute & earn XP?</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                            Complete lessons to earn <span className="font-bold text-indigo-600 dark:text-indigo-400">100 XP</span>. 
                            Take quizzes and get <span className="font-bold text-indigo-600 dark:text-indigo-400">10 XP</span> for every correct answer. 
                            The more you learn, the higher you climb!
                        </p>
                    </div>
                </div>
            </div>
        )}

        {/* Leaderboard Tab */}
        {activeTab === 'leaderboard' && (
            <div className="p-6 md:p-8 bg-slate-50 dark:bg-slate-900 min-h-[300px] animate-fade-in" role="tabpanel">
                
                {/* Privacy Toggle */}
                <div className="flex items-center justify-between bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm mb-6">
                    <div className="flex items-center gap-3">
                        <div className="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 p-2 rounded-full">
                            <Users size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Connect with Friends</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Show your profile on the leaderboard</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => onUpdatePrivacy && onUpdatePrivacy(!stats.isPublicProfile)}
                        className={`relative w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${stats.isPublicProfile ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-600'}`}
                        role="switch"
                        aria-checked={stats.isPublicProfile}
                        aria-label="Toggle Public Profile"
                    >
                        <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full shadow transition-transform duration-200 ${stats.isPublicProfile ? 'translate-x-6' : 'translate-x-0'}`}></span>
                    </button>
                </div>

                {stats.isPublicProfile ? (
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
                        <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center gap-2">
                             <Crown size={18} className="text-yellow-500" />
                             <h4 className="font-bold text-slate-700 dark:text-slate-300 text-sm">Top Learners This Week</h4>
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-slate-700">
                            {leaderboard.map((user, idx) => (
                                <div key={idx} className={`flex items-center justify-between p-4 ${user.isMe ? 'bg-indigo-50/50 dark:bg-indigo-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-700'}`}>
                                    <div className="flex items-center gap-4">
                                        <div className={`w-8 h-8 flex items-center justify-center font-bold text-sm rounded-full ${idx < 3 ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
                                            {idx + 1}
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {/* Avatar in Leaderboard */}
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center overflow-hidden border border-slate-100 dark:border-slate-700 ${user.avatarBg || 'bg-slate-200'}`}>
                                                {user.avatar ? (
                                                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <User size={18} className="opacity-50 dark:text-slate-800" />
                                                )}
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-800 dark:text-slate-200 text-sm flex items-center gap-2">
                                                    {user.name}
                                                    {user.isMe && <span className="text-[10px] bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 px-1.5 py-0.5 rounded font-bold uppercase">You</span>}
                                                </div>
                                                <div className="text-xs text-slate-500 dark:text-slate-400">Level {user.lvl}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="font-bold text-indigo-600 dark:text-indigo-400 text-sm">
                                        {user.xp} XP
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-10 opacity-70">
                        <Shield size={48} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
                        <h4 className="text-slate-600 dark:text-slate-400 font-bold">Leaderboard is Hidden</h4>
                        <p className="text-slate-400 dark:text-slate-500 text-sm mt-1 max-w-xs mx-auto">Enable "Connect with Friends" to see where you stand among other learners!</p>
                    </div>
                )}
            </div>
        )}

      </div>
    </div>
  );
};

export default ProfileModal;
