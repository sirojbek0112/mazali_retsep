import { useState } from 'react';
import { Utensils } from 'lucide-react';
import type { PlateArtwork, Recipe } from '../types/recipe';

interface DishVisualProps {
  recipe: Recipe;
  className?: string;
}

const ARTWORK_PALETTE: Record<
  PlateArtwork,
  { bg: string; bgDark: string; accent: string; line: string; tag: string }
> = {
  mastava: {
    bg: 'bg-[#EEF3EC]',
    bgDark: 'dark:bg-[#19241C]',
    accent: '#235E3A',
    line: '#6E9B7C',
    tag: 'Sho‘rva · Issiq',
  },
  quymoq: {
    bg: 'bg-[#F3EFE2]',
    bgDark: 'dark:bg-[#222119]',
    accent: '#2C633E',
    line: '#8A845C',
    tag: 'Tonggi · 15 daq',
  },
  karbonara: {
    bg: 'bg-[#F1ECE1]',
    bgDark: 'dark:bg-[#211F1B]',
    accent: '#1E5631',
    line: '#7C7A68',
    tag: 'Pasta · Yevropa',
  },
  omlet: {
    bg: 'bg-[#EDF2EA]',
    bgDark: 'dark:bg-[#1A231C]',
    accent: '#2A6B43',
    line: '#7E997B',
    tag: 'Nonushta · Yengil',
  },
  teriyaki: {
    bg: 'bg-[#EAEFE9]',
    bgDark: 'dark:bg-[#19221D]',
    accent: '#1C4E30',
    line: '#668771',
    tag: 'Osiyo · 30 daq',
  },
  suli: {
    bg: 'bg-[#F4F0E6]',
    bgDark: 'dark:bg-[#211F1A]',
    accent: '#245B38',
    line: '#8C8971',
    tag: 'Foydali · 10 daq',
  },
};

function PlateSvg({ artwork, color, line }: { artwork: PlateArtwork; color: string; line: string }) {
  switch (artwork) {
    case 'mastava':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <circle cx="120" cy="82" r="56" fill="none" stroke={line} strokeWidth="1.2" strokeOpacity="0.45" />
          <circle cx="120" cy="82" r="44" fill="none" stroke={color} strokeWidth="1.5" strokeOpacity="0.8" />
          <circle cx="120" cy="82" r="32" fill={color} fillOpacity="0.08" stroke={color} strokeWidth="1" strokeDasharray="3 4" />
          <path d="M98 78c4-10 14-14 22-14s18 4 22 14" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="110" cy="86" r="3.5" fill={color} fillOpacity="0.7" />
          <circle cx="129" cy="84" r="2.8" fill={line} fillOpacity="0.85" />
          <circle cx="120" cy="95" r="3" fill={color} fillOpacity="0.55" />
          <path d="M120 44c0-10 6-14 11-16-2 9-4 13-11 16Z" fill={color} fillOpacity="0.7" />
          <path d="M120 44c-1-9-6-13-11-15 2 8 4 12 11 15Z" fill={line} fillOpacity="0.75" />
        </svg>
      );
    case 'quymoq':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <ellipse cx="120" cy="84" rx="64" ry="42" fill="none" stroke={line} strokeWidth="1.2" strokeOpacity="0.5" />
          <ellipse cx="120" cy="84" rx="48" ry="30" fill={color} fillOpacity="0.08" stroke={color} strokeWidth="1.4" />
          <path d="M95 84c10-12 22 10 34-2 8-8 14-4 18 2" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M104 68c3-7 9-12 16-14" fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.75" />
          <path d="M132 76l6-6M130 92l8 4M102 90l-7 3" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'karbonara':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <circle cx="120" cy="82" r="54" fill="none" stroke={line} strokeWidth="1.2" strokeOpacity="0.45" />
          <path d="M84 82c10-24 62-24 72 0s-62 24-72 0Z" fill="none" stroke={color} strokeWidth="1.4" />
          <path d="M88 82c14-16 50-16 64 0s-50 16-64 0Z" fill="none" stroke={color} strokeWidth="1.2" strokeOpacity="0.7" />
          <path d="M96 82c12-9 36-9 48 0s-36 9-48 0Z" fill={color} fillOpacity="0.1" stroke={color} strokeWidth="1.1" />
          <path d="M168 42l-18 24" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="114" cy="79" r="2" fill={color} />
          <circle cx="128" cy="85" r="1.8" fill={line} />
          <circle cx="121" cy="74" r="1.5" fill={color} />
        </svg>
      );
    case 'omlet':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <rect x="64" y="42" width="112" height="80" rx="40" fill="none" stroke={line} strokeWidth="1.2" strokeOpacity="0.45" />
          <path d="M78 88c0-18 20-28 42-28s42 10 42 28c0 10-16 14-42 14s-42-4-42-14Z" fill={color} fillOpacity="0.09" stroke={color} strokeWidth="1.5" />
          <path d="M84 84c14 7 58 7 72 0" fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="4 3" />
          <path d="M114 50c3-9 9-14 14-16-2 9-5 13-14 16Z" fill={color} fillOpacity="0.7" />
        </svg>
      );
    case 'teriyaki':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <path d="M68 78h104c-4 30-24 46-52 46s-48-16-52-46Z" fill={color} fillOpacity="0.08" stroke={color} strokeWidth="1.5" />
          <ellipse cx="120" cy="78" rx="52" ry="14" fill="none" stroke={color} strokeWidth="1.4" />
          <path d="M150 42l22 30M162 40l16 34" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.85" />
          <circle cx="104" cy="76" r="2.2" fill={color} />
          <circle cx="118" cy="81" r="2" fill={line} />
          <circle cx="131" cy="75" r="2.2" fill={color} />
        </svg>
      );
    case 'suli':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <circle cx="120" cy="84" r="52" fill="none" stroke={line} strokeWidth="1.2" strokeOpacity="0.45" />
          <circle cx="120" cy="84" r="38" fill={color} fillOpacity="0.07" stroke={color} strokeWidth="1.5" />
          <path d="M104 66c0-9 10-14 16-14s16 5 16 14" fill="none" stroke={color} strokeWidth="1.3" strokeOpacity="0.7" />
          <path d="M102 88c6-4 12-4 18 0s12 4 18 0" fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="108" cy="78" r="2" fill={color} fillOpacity="0.8" />
          <circle cx="124" cy="76" r="2" fill={line} fillOpacity="0.9" />
          <circle cx="132" cy="84" r="1.8" fill={color} fillOpacity="0.7" />
        </svg>
      );
  }
}

export function DishVisual({ recipe, className = '' }: DishVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (recipe.image && !imgError) {
    return (
      <img
        src={recipe.image}
        alt={recipe.title}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  const artKey: PlateArtwork = recipe.artwork ?? 'mastava';
  const palette = ARTWORK_PALETTE[artKey];

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center p-5 select-none ${palette.bg} ${palette.bgDark} ${className}`}
    >
      <div className="w-full max-w-[230px] aspect-[3/2] transition-transform duration-300 group-hover:scale-105">
        <PlateSvg
          artwork={artKey}
          color={palette.accent}
          line={palette.line}
        />
      </div>
      <div className="mt-1 flex items-center gap-1.5 text-[11px] tracking-wide text-[#3D5242] dark:text-[#A9C2AF]">
        <Utensils className="w-3 h-3 opacity-70" aria-hidden="true" />
        <span>{palette.tag}</span>
      </div>
    </div>
  );
}
