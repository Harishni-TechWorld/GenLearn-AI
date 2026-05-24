import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" /> {/* Cyan-400 */}
          <stop offset="50%" stopColor="#818cf8" /> {/* Indigo-400 */}
          <stop offset="100%" stopColor="#d8b4fe" /> {/* Purple-300 */}
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Main Shape: Stylized Book / Brain Outline */}
      <path
        d="M20 55 C20 35, 45 35, 50 45 C55 35, 80 35, 80 55 L 80 75 C 80 75, 60 65, 50 75 C 40 65, 20 75, 20 75 Z"
        stroke="url(#neonGradient)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="drop-shadow-lg"
      />

      {/* Internal Circuitry / Neural Network */}
      <circle cx="50" cy="45" r="4" fill="#fff" filter="url(#glow)" />
      
      {/* Left connections */}
      <path d="M50 45 L 35 55" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      <circle cx="35" cy="55" r="2.5" fill="#22d3ee" />
      <path d="M35 55 L 30 65" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <circle cx="30" cy="65" r="1.5" fill="#22d3ee" />

      {/* Right connections */}
      <path d="M50 45 L 65 55" stroke="#d8b4fe" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      <circle cx="65" cy="55" r="2.5" fill="#d8b4fe" />
      <path d="M65 55 L 70 65" stroke="#d8b4fe" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <circle cx="70" cy="65" r="1.5" fill="#d8b4fe" />

      {/* Floating Tech Particles */}
      <circle cx="50" cy="25" r="2" fill="#818cf8" filter="url(#glow)" opacity="0.8">
        <animate attributeName="opacity" values="0.8;0.3;0.8" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="85" cy="40" r="1.5" fill="#22d3ee" opacity="0.6" />
      <circle cx="15" cy="40" r="1.5" fill="#d8b4fe" opacity="0.6" />
    </svg>
  );
};

export default Logo;
