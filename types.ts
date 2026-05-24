
export enum Subject {
  Math = 'Math',
  Science = 'Science', // Keep for generic use if needed
  GeneralScience = 'General Science', // New for Class 6-8
  English = 'English',
  EnvScience = 'Environmental Science',
  GK = 'General Knowledge',
  RegionalLanguage = 'Regional Language',
  
  // Secondary/Higher
  Physics = 'Physics',
  Chemistry = 'Chemistry',
  Biology = 'Biology',
  ComputerScience = 'Computer Science',
  History = 'History',
  Geography = 'Geography',
  Economics = 'Economics',
  Civics = 'Civics',
  
  // Class 11-12 Specifics
  Accountancy = 'Accountancy',
  BusinessStudies = 'Business Studies',
  Sociology = 'Sociology',
  Psychology = 'Psychology',
  PhysicalEducation = 'Physical Education',
  FineArts = 'Fine Arts',
  PoliticalScience = 'Political Science',

  Coding = 'Coding',
  WebDev = 'Web Development',
  AI = 'Artificial Intelligence',
  DataScience = 'Data Science',
  Communication = 'Communication Skills',
  ExamPrep = 'Exam Preparation',
  Career = 'Career Guidance'
}

export type ClassLevel = 
  | 'Class 1' | 'Class 2' | 'Class 3' | 'Class 4' | 'Class 5'
  | 'Class 6' | 'Class 7' | 'Class 8' | 'Class 9' | 'Class 10'
  | 'Class 11' | 'Class 12';

export type Stream = 'Science' | 'Commerce' | 'Arts';

export type AppSection = 'School' | 'Exams' | 'Technical';

export enum ExamCategory {
  EngineeringMedical = 'Engineering & Medical',
  HigherStudies = 'Higher Studies (India)',
  GovtJobs = 'Government Jobs',
  Defense = 'Defense Exams',
  International = 'International / Study Abroad',
  AsianExams = 'Asian Country Exams'
}

export enum CompetitiveExam {
  // Eng/Med
  JEEMain = 'JEE Main',
  JEEAdvanced = 'JEE Advanced',
  NEET = 'NEET',
  // Higher India
  CUET = 'CUET',
  CLAT = 'CLAT',
  NIFT = 'NIFT',
  NID = 'NID',
  // Govt
  UPSC = 'UPSC Civil Services',
  SSC = 'SSC Exams',
  Banking = 'Banking Exams',
  Railway = 'Railway RRB',
  StatePSC = 'State PSC',
  // Defense
  NDA = 'NDA',
  CDS = 'CDS',
  AFCAT = 'AFCAT',
  // International
  SAT = 'SAT',
  ACT = 'ACT',
  GRE = 'GRE',
  GMAT = 'GMAT',
  IELTS = 'IELTS',
  TOEFL = 'TOEFL',
  PTE = 'PTE',
  // Asian
  Gaokao = 'Gaokao (China)',
  JapanCommonTest = 'Common Test (Japan)',
  CSAT = 'CSAT (South Korea)'
}

export enum Language {
  English = 'English',
  Hindi = 'Hindi',
  Spanish = 'Spanish',
  French = 'French',
  Arabic = 'Arabic',
  Chinese = 'Chinese',
  Bengali = 'Bengali',
  Portuguese = 'Portuguese',
  Russian = 'Russian',
  Urdu = 'Urdu',
  Japanese = 'Japanese',
  Korean = 'Korean',
  Tamil = 'Tamil',
  Telugu = 'Telugu',
  Malayalam = 'Malayalam',
  Kannada = 'Kannada',
  Marathi = 'Marathi',
  Gujarati = 'Gujarati',
  Punjabi = 'Punjabi',
  Kuria = 'Kuria'
}

export enum TechnicalCategory {
  Programming = 'Programming Languages',
  WebDev = 'Web Development',
  MobileApp = 'Mobile App Development',
  Databases = 'Databases',
  CloudComputing = 'Cloud Computing',
  CyberSecurity = 'Cyber Security',
  AI_DS = 'Data Science & AI',
  DevOps = 'DevOps',
  Blockchain = 'Blockchain',
  SoftwareEng = 'Software Engineering',
  TechCareer = 'Career Guidance'
}

export enum ProgrammingLanguage {
  Python = 'Python',
  Java = 'Java',
  C = 'C',
  CPP = 'C++',
  JavaScript = 'JavaScript',
  TypeScript = 'TypeScript',
  Go = 'Go',
  Swift = 'Swift',
  Kotlin = 'Kotlin',
  PHP = 'PHP',
  Ruby = 'Ruby',
  Rust = 'Rust'
}

export enum WebTech {
  HTML = 'HTML',
  CSS = 'CSS',
  JavaScript = 'JavaScript',
  React = 'React',
  Angular = 'Angular',
  Vue = 'Vue',
  NextJS = 'Next.js',
  NodeJS = 'Node.js',
  Express = 'Express.js',
  Responsive = 'Responsive Web Design',
  FullStack = 'Full-Stack Basics'
}

export enum MobileTech {
  Android = 'Android (Java/Kotlin)',
  iOS = 'iOS (Swift)',
  Flutter = 'Flutter',
  ReactNative = 'React Native'
}

export enum DatabaseTech {
  MySQL = 'MySQL',
  PostgreSQL = 'PostgreSQL',
  MongoDB = 'MongoDB',
  SQLite = 'SQLite',
  Redis = 'Redis',
  SQLBasics = 'Basics of SQL queries'
}

export enum CloudTech {
  AWS = 'AWS',
  GCP = 'Google Cloud Platform',
  Azure = 'Microsoft Azure',
  CloudBasics = 'Basics of cloud concepts',
  Infrastructure = 'Virtual machines, storage, networking'
}

export enum CyberSecurityTech {
  SafetyBasics = 'Cyber safety basics',
  EthicalHacking = 'Ethical hacking introduction',
  NetworkSec = 'Network security',
  PasswordSafety = 'Password safety',
  Malware = 'Malware awareness',
  SecureCoding = 'Secure coding basics'
}

export enum AIDSTech {
  MLBasics = 'Machine learning basics',
  NeuralNetworks = 'Neural networks',
  DataViz = 'Data visualization',
  PythonAI = 'Python for AI',
  BigData = 'Big data basics'
}

export enum DevOpsTech {
  CICD = 'CI/CD Pipelines',
  Docker = 'Docker & Containers',
  Kubernetes = 'Kubernetes Basics',
  Git = 'Git & Version Control',
  Linux = 'Linux Command Line'
}

export enum BlockchainTech {
  Basics = 'Blockchain Basics',
  Crypto = 'Cryptocurrency',
  SmartContracts = 'Smart Contracts',
  NFTs = 'NFTs',
  Web3 = 'Web3 Introduction'
}

export enum SoftwareEngTech {
  SDLC = 'SDLC',
  Agile = 'Agile & Scrum',
  GitGitHub = 'Version control with Git & GitHub'
}

export enum TechCareerTech {
  Roadmaps = 'Career Roadmaps',
  ResumeTips = 'Resume Tips',
  Internship = 'Internship Guidance'
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  solution?: string;
}

export interface StandardContent {
  type: 'standard';
  explanation: string;
  examples: string[];
  quiz: QuizQuestion[];
  revisionTips: string[];
  focusAreas?: string[];
}

export interface CodingContent {
  type: 'coding';
  title: string;
  algorithm: string[];
  explanation: string;
  code: string;
  programmingLanguage: string;
  sampleInput: string;
  sampleOutput: string;
  commonMistakes: string[];
  improvedCode?: string;
  notes?: string;
}

export interface CareerContent {
  type: 'career';
  title: string;
  guidance: string; // The main roadmap or advice
  recommendedWebsites: string[]; // List of websites for internships/learning
  proTips: string[]; // Professional tips (Do's and Don'ts)
}

export type LearningContent = StandardContent | CodingContent | CareerContent;

export interface UserStats {
  name: string;
  xp: number; // Experience points: Contribution
  lessonsCompleted: number;
  quizzesTaken: number;
  totalQuizPoints: number;
  totalQuestionsAttempted: number;
  studyMinutes: number;
  isPublicProfile?: boolean; // New field for Leaderboard toggle
  avatar?: string; // New field for Base64 image
}
