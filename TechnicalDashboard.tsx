
import React, { useState } from 'react';
import { TechnicalCategory, ProgrammingLanguage, WebTech, MobileTech, DatabaseTech, CloudTech, CyberSecurityTech, AIDSTech, DevOpsTech, BlockchainTech, SoftwareEngTech, TechCareerTech } from '../types';
import { 
  FileCode, Coffee, Hash, Terminal, Codepen, Box, Smartphone, Server, Gem, Settings, Wind, FileJson,
  Palette, Atom, Zap, Database, Layers, MonitorSmartphone, Layout, TabletSmartphone, HardDrive, Cloud,
  Shield, Lock, Wifi, Bug, UserCheck, ShieldCheck,
  BrainCircuit, BarChart, Binary, Network, Container, GitBranch, Infinity, Command, Link, Coins, Blocks,
  Workflow, Repeat, GitPullRequest, Briefcase, FileText, Map, Compass
} from 'lucide-react';

interface TechnicalDashboardProps {
  selectedTech: string | null;
  onSelect: (tech: string) => void;
}

interface TechItem {
  id: string;
  icon: React.ReactNode;
  color: string;
  label?: string;
}

const TechnicalDashboard: React.FC<TechnicalDashboardProps> = ({ selectedTech, onSelect }) => {
  const [activeCategory, setActiveCategory] = useState<TechnicalCategory>(TechnicalCategory.Programming);

  // Helper to generate Premium Neon Style Classes
  // Adds a specific colored glow shadow, border, and text color
  const neonStyle = (colorName: string) => `border-${colorName}-500 text-${colorName}-400 shadow-[0_0_20px_var(--tw-shadow-color)] shadow-${colorName}-500/40 bg-${colorName}-500/10`;

  // Data for Programming Languages
  const progLanguages: TechItem[] = [
    { id: ProgrammingLanguage.Python, icon: <Hash size={24} />, color: neonStyle('yellow') },
    { id: ProgrammingLanguage.Java, icon: <Coffee size={24} />, color: neonStyle('red') },
    { id: ProgrammingLanguage.C, icon: <Terminal size={24} />, color: neonStyle('blue') },
    { id: ProgrammingLanguage.CPP, icon: <FileCode size={24} />, label: 'C++', color: neonStyle('blue') },
    { id: ProgrammingLanguage.JavaScript, icon: <Codepen size={24} />, color: neonStyle('yellow') },
    { id: ProgrammingLanguage.TypeScript, icon: <FileJson size={24} />, color: neonStyle('blue') },
    { id: ProgrammingLanguage.Go, icon: <Box size={24} />, color: neonStyle('cyan') },
    { id: ProgrammingLanguage.Swift, icon: <Wind size={24} />, color: neonStyle('orange') },
    { id: ProgrammingLanguage.Kotlin, icon: <Smartphone size={24} />, color: neonStyle('purple') },
    { id: ProgrammingLanguage.PHP, icon: <Server size={24} />, color: neonStyle('indigo') },
    { id: ProgrammingLanguage.Ruby, icon: <Gem size={24} />, color: neonStyle('red') },
    { id: ProgrammingLanguage.Rust, icon: <Settings size={24} />, color: neonStyle('orange') },
  ];

  // Data for Web Development
  const webTechs: TechItem[] = [
    { id: WebTech.HTML, icon: <FileCode size={24} />, color: neonStyle('orange') },
    { id: WebTech.CSS, icon: <Palette size={24} />, color: neonStyle('blue') },
    { id: WebTech.JavaScript, icon: <Codepen size={24} />, color: neonStyle('yellow') },
    { id: WebTech.React, icon: <Atom size={24} />, color: neonStyle('cyan') },
    { id: WebTech.Angular, icon: <Box size={24} />, color: neonStyle('red') },
    { id: WebTech.Vue, icon: <Layout size={24} />, color: neonStyle('emerald') },
    { id: WebTech.NextJS, icon: <Zap size={24} />, color: neonStyle('slate') },
    { id: WebTech.NodeJS, icon: <Server size={24} />, color: neonStyle('green') },
    { id: WebTech.Express, icon: <Database size={24} />, color: neonStyle('gray') },
    { id: WebTech.Responsive, icon: <MonitorSmartphone size={24} />, label: 'Responsive', color: neonStyle('indigo') },
    { id: WebTech.FullStack, icon: <Layers size={24} />, label: 'Full-Stack', color: neonStyle('violet') },
  ];
  
  // Data for Mobile App Development
  const mobileTechs: TechItem[] = [
    { id: MobileTech.Android, icon: <Smartphone size={24} />, color: neonStyle('green') },
    { id: MobileTech.iOS, icon: <Smartphone size={24} />, color: neonStyle('slate') },
    { id: MobileTech.Flutter, icon: <Layers size={24} />, color: neonStyle('cyan') },
    { id: MobileTech.ReactNative, icon: <Atom size={24} />, color: neonStyle('blue') },
  ];
  
   // Data for Databases
   const dbTechs: TechItem[] = [
    { id: DatabaseTech.MySQL, icon: <Database size={24} />, color: neonStyle('blue') },
    { id: DatabaseTech.PostgreSQL, icon: <Database size={24} />, color: neonStyle('indigo') },
    { id: DatabaseTech.MongoDB, icon: <Layers size={24} />, color: neonStyle('green') },
    { id: DatabaseTech.SQLite, icon: <HardDrive size={24} />, color: neonStyle('sky') },
    { id: DatabaseTech.Redis, icon: <Layers size={24} />, color: neonStyle('red') },
    { id: DatabaseTech.SQLBasics, icon: <FileCode size={24} />, label: 'SQL Basics', color: neonStyle('slate') },
  ];

  // Data for Cloud Computing
  const cloudTechs: TechItem[] = [
    { id: CloudTech.AWS, icon: <Cloud size={24} />, color: neonStyle('orange') },
    { id: CloudTech.GCP, icon: <Cloud size={24} />, color: neonStyle('blue') },
    { id: CloudTech.Azure, icon: <Cloud size={24} />, color: neonStyle('sky') },
    { id: CloudTech.CloudBasics, icon: <Cloud size={24} />, label: 'Cloud Basics', color: neonStyle('slate') },
    { id: CloudTech.Infrastructure, icon: <Server size={24} />, label: 'VMs', color: neonStyle('indigo') },
  ];

  // Data for Cyber Security
  const cyberTechs: TechItem[] = [
    { id: CyberSecurityTech.SafetyBasics, icon: <Shield size={24} />, label: 'Safety Basics', color: neonStyle('emerald') },
    { id: CyberSecurityTech.EthicalHacking, icon: <ShieldCheck size={24} />, label: 'Ethical Hacking', color: neonStyle('slate') },
    { id: CyberSecurityTech.NetworkSec, icon: <Wifi size={24} />, label: 'Network Security', color: neonStyle('blue') },
    { id: CyberSecurityTech.PasswordSafety, icon: <Lock size={24} />, label: 'Password Safety', color: neonStyle('amber') },
    { id: CyberSecurityTech.Malware, icon: <Bug size={24} />, label: 'Malware', color: neonStyle('red') },
    { id: CyberSecurityTech.SecureCoding, icon: <UserCheck size={24} />, label: 'Secure Coding', color: neonStyle('indigo') },
  ];

  // Data for Data Science & AI
  const aiTechs: TechItem[] = [
    { id: AIDSTech.MLBasics, icon: <BrainCircuit size={24} />, color: neonStyle('purple') },
    { id: AIDSTech.NeuralNetworks, icon: <Network size={24} />, color: neonStyle('indigo') },
    { id: AIDSTech.DataViz, icon: <BarChart size={24} />, color: neonStyle('blue') },
    { id: AIDSTech.PythonAI, icon: <Hash size={24} />, label: 'Python for AI', color: neonStyle('yellow') },
    { id: AIDSTech.BigData, icon: <Database size={24} />, color: neonStyle('cyan') },
  ];

  // Data for DevOps
  const devOpsTechs: TechItem[] = [
    { id: DevOpsTech.CICD, icon: <Infinity size={24} />, color: neonStyle('blue') },
    { id: DevOpsTech.Docker, icon: <Container size={24} />, color: neonStyle('sky') },
    { id: DevOpsTech.Kubernetes, icon: <Box size={24} />, color: neonStyle('indigo') },
    { id: DevOpsTech.Git, icon: <GitBranch size={24} />, color: neonStyle('orange') },
    { id: DevOpsTech.Linux, icon: <Command size={24} />, color: neonStyle('slate') },
  ];

  // Data for Blockchain
  const blockchainTechs: TechItem[] = [
    { id: BlockchainTech.Basics, icon: <Blocks size={24} />, color: neonStyle('slate') },
    { id: BlockchainTech.Crypto, icon: <Coins size={24} />, color: neonStyle('yellow') },
    { id: BlockchainTech.SmartContracts, icon: <FileCode size={24} />, color: neonStyle('indigo') },
    { id: BlockchainTech.NFTs, icon: <Palette size={24} />, color: neonStyle('pink') },
    { id: BlockchainTech.Web3, icon: <Link size={24} />, color: neonStyle('emerald') },
  ];

  // Data for Software Engineering
  const softEngTechs: TechItem[] = [
    { id: SoftwareEngTech.SDLC, icon: <Workflow size={24} />, color: neonStyle('blue') },
    { id: SoftwareEngTech.Agile, icon: <Repeat size={24} />, color: neonStyle('green') },
    { id: SoftwareEngTech.GitGitHub, icon: <GitPullRequest size={24} />, color: neonStyle('slate') },
  ];

  // Data for Tech Career
  const careerTechs: TechItem[] = [
    { id: TechCareerTech.Roadmaps, icon: <Map size={24} />, label: 'Roadmaps', color: neonStyle('blue') },
    { id: TechCareerTech.ResumeTips, icon: <FileText size={24} />, label: 'Resume Tips', color: neonStyle('emerald') },
    { id: TechCareerTech.Internship, icon: <Briefcase size={24} />, label: 'Internships', color: neonStyle('purple') },
  ];

  const categories = [
    { id: TechnicalCategory.Programming, label: 'Code', icon: <Terminal size={18} /> },
    { id: TechnicalCategory.WebDev, label: 'Web', icon: <Atom size={18} /> },
    { id: TechnicalCategory.MobileApp, label: 'Mobile', icon: <TabletSmartphone size={18} /> },
    { id: TechnicalCategory.Databases, label: 'DB', icon: <Database size={18} /> },
    { id: TechnicalCategory.CloudComputing, label: 'Cloud', icon: <Cloud size={18} /> },
    { id: TechnicalCategory.CyberSecurity, label: 'Sec', icon: <Shield size={18} /> },
    { id: TechnicalCategory.AI_DS, label: 'AI', icon: <BrainCircuit size={18} /> },
    { id: TechnicalCategory.DevOps, label: 'DevOps', icon: <Infinity size={18} /> },
    { id: TechnicalCategory.Blockchain, label: 'Web3', icon: <Link size={18} /> },
    { id: TechnicalCategory.SoftwareEng, label: 'Soft Eng', icon: <Workflow size={18} /> },
    { id: TechnicalCategory.TechCareer, label: 'Career', icon: <Compass size={18} /> },
  ];

  let currentItems: TechItem[] = progLanguages;
  if (activeCategory === TechnicalCategory.WebDev) {
    currentItems = webTechs;
  } else if (activeCategory === TechnicalCategory.MobileApp) {
    currentItems = mobileTechs;
  } else if (activeCategory === TechnicalCategory.Databases) {
    currentItems = dbTechs;
  } else if (activeCategory === TechnicalCategory.CloudComputing) {
    currentItems = cloudTechs;
  } else if (activeCategory === TechnicalCategory.CyberSecurity) {
    currentItems = cyberTechs;
  } else if (activeCategory === TechnicalCategory.AI_DS) {
    currentItems = aiTechs;
  } else if (activeCategory === TechnicalCategory.DevOps) {
    currentItems = devOpsTechs;
  } else if (activeCategory === TechnicalCategory.Blockchain) {
    currentItems = blockchainTechs;
  } else if (activeCategory === TechnicalCategory.SoftwareEng) {
    currentItems = softEngTechs;
  } else if (activeCategory === TechnicalCategory.TechCareer) {
    currentItems = careerTechs;
  }

  return (
    <div className="space-y-6">
      
      {/* Category Scrollbar - Cyber Chip Style */}
      <div className="flex p-1 bg-slate-900/40 backdrop-blur-md rounded-xl border border-slate-700/50 overflow-x-auto no-scrollbar shadow-inner">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`
              flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm transition-all whitespace-nowrap min-w-[100px]
              focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500
              ${activeCategory === cat.id 
                ? 'bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]' 
                : 'text-slate-500 font-medium hover:text-slate-300 hover:bg-slate-800/50'
              }
            `}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid of Futuristic Tech Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 animate-fade-in-up">
        {currentItems.map((item) => {
            const isSelected = selectedTech === item.id;
            return (
                <button
                    key={item.id}
                    onClick={() => onSelect(item.id)}
                    className={`
                        group relative flex flex-col items-center justify-center gap-3 py-5 px-2 rounded-xl border transition-all duration-300 min-h-[100px] text-center overflow-hidden
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-cyan-500
                        ${isSelected 
                            ? `bg-slate-900/60 ${item.color} scale-105 z-10 font-bold` 
                            : 'bg-slate-800/30 border-slate-700/50 text-slate-400 font-medium hover:bg-slate-800/60 hover:text-slate-200 hover:border-slate-500 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-lg'
                        }
                    `}
                >
                    {isSelected && <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-20"></div>}
                    
                    <div className={`p-2 rounded-lg transition-transform duration-300 ${isSelected ? 'scale-110 drop-shadow-[0_0_8px_currentColor]' : 'group-hover:scale-110 group-hover:text-white'}`}>
                        {item.icon}
                    </div>
                    
                    <span className="relative z-10">{item.label || item.id}</span>
                </button>
            );
        })}
      </div>
    </div>
  );
};

export default TechnicalDashboard;
