
import React from 'react';
import { ZODIAC_DATA } from '../constants';
import { ZodiacSign } from '../types';

interface ZodiacGridProps {
  onSelect: (sign: ZodiacSign) => void;
}

export const ZodiacGrid: React.FC<ZodiacGridProps> = ({ onSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 p-4 max-w-6xl mx-auto">
      {ZODIAC_DATA.map((zodiac) => (
        <button
          key={zodiac.sign}
          onClick={() => onSelect(zodiac.sign)}
          className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 transition-all hover:bg-white/10 hover:border-blue-400/50 hover:scale-105 backdrop-blur-sm flex flex-col items-center justify-center gap-2 overflow-hidden shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="text-4xl group-hover:scale-110 transition-transform">{zodiac.icon}</span>
          <h3 className="text-xl font-cinzel font-bold text-blue-100">{zodiac.sign}</h3>
          <p className="text-xs text-slate-400 font-medium">{zodiac.dateRange}</p>
          <div className="mt-2 flex gap-1">
             <span className={`text-[10px] px-2 py-0.5 rounded-full border border-white/10 
              ${zodiac.element === 'Fire' ? 'bg-orange-500/20 text-orange-300' : 
                zodiac.element === 'Earth' ? 'bg-emerald-500/20 text-emerald-300' : 
                zodiac.element === 'Air' ? 'bg-sky-500/20 text-sky-300' : 
                'bg-blue-500/20 text-blue-300'}`}>
              {zodiac.element}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
};
