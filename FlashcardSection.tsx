
import React, { useState } from 'react';
import { Zap, Brain, Sparkles, RotateCw, Cpu, ScanLine, Code, Wifi, Activity } from 'lucide-react';

interface FlashcardSectionProps {
  tips: string[];
}

const FlashcardSection: React.FC<FlashcardSectionProps> = ({ tips }) => {
  const [flippedCards, setFlippedCards] = useState<{ [key: number]: boolean }>({});

  const toggleFlip = (index: number) => {
    // Play a subtle tech sound on flip
    try {
        const audio = new Audio('https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/pause.wav'); 
        audio.volume = 0.15; // Low volume for subtlety
        audio.play().catch(e => console.debug("Audio play failed", e));
    } catch(e) { /* ignore */ }

    setFlippedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  if (!tips || tips.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {tips.map((tip, index) => {
        const isFlipped = flippedCards[index];
        
        // Cyberpunk Neon Color Palettes
        const themes = [
            { 
                borderColor: 'border-cyan-400/30', 
                glowColor: 'shadow-cyan-500/20',
                hoverGlow: 'group-hover:shadow-cyan-400/50', 
                textColor: 'text-cyan-400', 
                iconBg: 'bg-cyan-400/10', 
                gradient: 'from-cyan-500/20 to-blue-600/5', 
                hex: '#22d3ee' 
            },
            { 
                borderColor: 'border-fuchsia-500/30', 
                glowColor: 'shadow-fuchsia-500/20', 
                hoverGlow: 'group-hover:shadow-fuchsia-400/50',
                textColor: 'text-fuchsia-400', 
                iconBg: 'bg-fuchsia-400/10', 
                gradient: 'from-fuchsia-500/20 to-purple-600/5', 
                hex: '#d946ef'
            },
            { 
                borderColor: 'border-emerald-400/30', 
                glowColor: 'shadow-emerald-500/20', 
                hoverGlow: 'group-hover:shadow-emerald-400/50',
                textColor: 'text-emerald-400', 
                iconBg: 'bg-emerald-400/10', 
                gradient: 'from-emerald-500/20 to-teal-600/5', 
                hex: '#34d399'
            },
             { 
                borderColor: 'border-amber-400/30', 
                glowColor: 'shadow-amber-500/20', 
                hoverGlow: 'group-hover:shadow-amber-400/50',
                textColor: 'text-amber-400', 
                iconBg: 'bg-amber-400/10', 
                gradient: 'from-amber-500/20 to-orange-600/5', 
                hex: '#fbbf24'
            },
        ];
        
        const theme = themes[index % themes.length];

        return (
          <div 
            key={index} 
            className="group h-72 w-full [perspective:1000px] cursor-pointer"
            onClick={() => toggleFlip(index)}
          >
            <div className={`
              relative w-full h-full transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] 
              [transform-style:preserve-3d] 
              ${isFlipped ? '[transform:rotateY(180deg)]' : 'group-hover:scale-[1.03]'}
            `}>
              
              {/* --- FRONT FACE: GLASSMORPHISM DATA CARD --- */}
              <div className={`
                absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-xl overflow-hidden
                bg-[rgba(255,255,255,0.08)] backdrop-blur-xl border border-white/10 group-hover:border-white/30
                flex flex-col items-center justify-center p-6 text-center
                shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] ${theme.glowColor} ${theme.hoverGlow} group-hover:shadow-[0_0_25px_rgba(0,0,0,0.2)]
                transition-all duration-500
              `}>
                
                {/* Glossy Reflection Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none"></div>
                
                {/* Holographic Gradient Background - Subtle */}
                <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-40 group-hover:opacity-60 transition-opacity duration-500`}></div>
                
                {/* Scanline Texture */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 bg-[length:100%_4px,3px_100%] pointer-events-none opacity-30"></div>

                {/* Tech Corners */}
                <svg className={`absolute top-3 left-3 w-6 h-6 ${theme.textColor} opacity-60`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 8 L 2 2 L 8 2" /></svg>
                <svg className={`absolute top-3 right-3 w-6 h-6 ${theme.textColor} opacity-60`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 8 L 22 2 L 16 2" /></svg>
                <svg className={`absolute bottom-3 left-3 w-6 h-6 ${theme.textColor} opacity-60`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 16 L 2 22 L 8 22" /></svg>
                <svg className={`absolute bottom-3 right-3 w-6 h-6 ${theme.textColor} opacity-60`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16 L 22 22 L 16 22" /></svg>

                {/* Center Icon with Pulse */}
                <div className={`relative z-10 mb-6 p-4 rounded-full border border-white/10 ${theme.iconBg} backdrop-blur-md group-hover:animate-pulse transition-all duration-500 shadow-[0_0_15px_rgba(0,0,0,0.2)] ${theme.textColor}`}>
                  {index % 5 === 0 && <Brain size={36} />}
                  {index % 5 === 1 && <Cpu size={36} />}
                  {index % 5 === 2 && <Code size={36} />}
                  {index % 5 === 3 && <Wifi size={36} />}
                  {index % 5 === 4 && <Activity size={36} />}
                </div>

                <h3 className={`relative z-10 text-xl font-bold text-white tracking-[0.2em] uppercase drop-shadow-md`}>
                  NODE 0{index + 1}
                </h3>
                
                <div className={`relative z-10 mt-auto flex items-center gap-2 ${theme.textColor} text-xs font-mono uppercase tracking-[0.2em] opacity-80`}>
                   <ScanLine size={14} />
                   <span>Tap to Decrypt</span>
                   <RotateCw size={14} className="animate-spin-slow" />
                </div>
              </div>

              {/* --- BACK FACE: GLASS REVEAL --- */}
              <div className={`
                absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-xl overflow-hidden
                bg-black/60 backdrop-blur-xl border border-white/10 ${theme.borderColor}
                flex flex-col items-center justify-center p-6 text-center
                shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]
                relative
              `}>
                 {/* Cyber Grid Background */}
                 <div className="absolute inset-0 opacity-10" 
                      style={{ 
                          backgroundImage: `linear-gradient(${theme.hex} 1px, transparent 1px), linear-gradient(90deg, ${theme.hex} 1px, transparent 1px)`, 
                          backgroundSize: '24px 24px'
                      }}>
                 </div>
                 
                 {/* Glossy Overlay */}
                 <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>

                 <div className="absolute top-3 right-3 animate-pulse">
                    <Sparkles size={16} className={theme.textColor} />
                 </div>
                 
                 <div className="overflow-y-auto max-h-full w-full scrollbar-hide flex items-center justify-center relative z-10">
                    <p className={`text-white font-medium text-lg leading-relaxed font-sans [text-shadow:0_2px_4px_rgba(0,0,0,0.8)] transition-all duration-500 delay-150 ${isFlipped ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        {tip}
                    </p>
                 </div>
                 
                 {/* Bottom Status Line */}
                 <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${theme.gradient} transition-all duration-1000 ${isFlipped ? 'w-full' : 'w-0'}`}></div>
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FlashcardSection;
