import React from 'react';
import { EmotionName } from '../types/emotion';

interface EmotionEmojiProps {
  emotion: EmotionName;
  className?: string;
}

export const EmotionEmoji: React.FC<EmotionEmojiProps> = ({ emotion, className = 'w-16 h-16' }) => {
  switch (emotion) {
    case 'Anger':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Base Face */}
          <circle cx="50" cy="50" r="46" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
          {/* Angry Eyebrows - intense downward slant towards center */}
          <path d="M22 34 L42 42" stroke="#1F2937" strokeWidth="5" strokeLinecap="round" />
          <path d="M78 34 L58 42" stroke="#1F2937" strokeWidth="5" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="33" cy="48" r="4.5" fill="#1F2937" />
          <circle cx="67" cy="48" r="4.5" fill="#1F2937" />
          {/* Anger Frown Mouth */}
          <path d="M30 76 Q50 60 70 76" stroke="#1F2937" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* Snarl lines */}
          <path d="M48 48 L52 48" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'Disgust':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="46" fill="#A3E635" stroke="#65A30D" strokeWidth="2.5" />
          {/* Wrinkled Brows */}
          <path d="M24 38 L42 41" stroke="#1F2937" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M76 38 L58 41" stroke="#1F2937" strokeWidth="4.5" strokeLinecap="round" />
          {/* Squinting Eyes */}
          <path d="M28 48 Q34 44 40 48" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M60 48 Q66 44 72 48" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Disgusted Wavy Mouth */}
          <path d="M32 72 Q44 64 54 74 Q64 78 68 70" stroke="#1F2937" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M47 52 L53 52" stroke="#4D7C0F" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'Fear':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="46" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
          {/* Forehead cold sweat drop */}
          <path d="M72 24 C72 24 77 30 77 33 C77 35.8 74.8 38 72 38 C69.2 38 67 35.8 67 33 C67 30 72 24 72 24 Z" fill="#60A5FA" />
          {/* Raised Tense Eyebrows */}
          <path d="M24 38 Q34 32 44 37" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M76 38 Q66 32 56 37" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Wide Staring Eyes */}
          <circle cx="34" cy="49" r="7" fill="#FFFFFF" stroke="#1F2937" strokeWidth="2.5" />
          <circle cx="34" cy="49" r="3" fill="#1F2937" />
          <circle cx="66" cy="49" r="7" fill="#FFFFFF" stroke="#1F2937" strokeWidth="2.5" />
          <circle cx="66" cy="49" r="3" fill="#1F2937" />
          {/* Shivering Open Mouth */}
          <path d="M34 71 Q42 66 50 71 Q58 76 66 71 Q58 80 50 80 Q42 80 34 71 Z" fill="#1F2937" />
        </svg>
      );

    case 'Happiness':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="46" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
          {/* Joyful Arched Eyes */}
          <path d="M26 48 Q35 36 44 48" stroke="#1F2937" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M56 48 Q65 36 74 48" stroke="#1F2937" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          {/* Cheeks */}
          <circle cx="24" cy="56" r="6" fill="#F87171" opacity="0.4" />
          <circle cx="76" cy="56" r="6" fill="#F87171" opacity="0.4" />
          {/* Big Smile */}
          <path d="M28 62 Q50 90 72 62" stroke="#1F2937" strokeWidth="4.5" strokeLinecap="round" fill="#1F2937" />
          <path d="M36 64 Q50 76 64 64" fill="#FFFFFF" />
        </svg>
      );

    case 'Sadness':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="46" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
          {/* Sad Eyebrows slanted up in middle */}
          <path d="M24 38 L42 32" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" />
          <path d="M76 38 L58 32" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" />
          {/* Drooping Eyes */}
          <circle cx="34" cy="48" r="4" fill="#1F2937" />
          <circle cx="66" cy="48" r="4" fill="#1F2937" />
          {/* Big Teardrop */}
          <path d="M68 56 C68 56 73 63 73 66 C73 69.3 70.3 72 67 72 C63.7 72 61 69.3 61 66 C61 63 68 56 68 56 Z" fill="#38BDF8" />
          {/* Down-turned Sad Mouth */}
          <path d="M32 75 Q50 63 68 75" stroke="#1F2937" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'Surprise':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="46" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
          {/* High Arched Eyebrows */}
          <path d="M24 30 Q34 22 44 30" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M56 30 Q66 22 76 30" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Wide Open Eyes */}
          <circle cx="34" cy="46" r="6" fill="#FFFFFF" stroke="#1F2937" strokeWidth="2.5" />
          <circle cx="34" cy="46" r="2.5" fill="#1F2937" />
          <circle cx="66" cy="46" r="6" fill="#FFFFFF" stroke="#1F2937" strokeWidth="2.5" />
          <circle cx="66" cy="46" r="2.5" fill="#1F2937" />
          {/* Open 'O' Mouth */}
          <ellipse cx="50" cy="72" rx="9" ry="13" fill="#1F2937" />
        </svg>
      );

    case 'Neutral':
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="46" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
          {/* Neutral Straight Eyebrows */}
          <line x1="26" y1="36" x2="42" y2="36" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" />
          <line x1="58" y1="36" x2="74" y2="36" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" />
          {/* Dots Eyes */}
          <circle cx="34" cy="48" r="4.5" fill="#1F2937" />
          <circle cx="66" cy="48" r="4.5" fill="#1F2937" />
          {/* Straight Mouth */}
          <line x1="32" y1="70" x2="68" y2="70" stroke="#1F2937" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
  }
};
