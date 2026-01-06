
import React, { useEffect, useState } from 'react';
import { ZodiacSign, HoroscopeData } from '../types';
import { fetchHoroscope } from '../services/geminiService';
import { ZODIAC_DATA } from '../constants';

interface HoroscopeViewProps {
  sign: ZodiacSign;
  onBack: () => void;
}

export const HoroscopeView: React.FC<HoroscopeViewProps> = ({ sign, onBack }) => {
  const [data, setData] = useState<HoroscopeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const zodiac = ZODIAC_DATA.find(z => z.sign === sign);

  useEffect(() => {
    const getHoroscope = async () => {
      try {
        setLoading(true);
        const horoscope = await fetchHoroscope(sign);
        setData(horoscope);
        setError(null);
      } catch (err) {
        setError("The cosmos are currently silent. Please check back shortly.");
      } finally {
        setLoading(false);
      }
    };
    getHoroscope();
  }, [sign]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 p-8">
        <div className="w-24 h-24 border-4 border-blue-500/20 border-t-blue-400 rounded-full animate-spin shadow-[0_0_20px_rgba(96,165,250,0.5)]"></div>
        <div className="text-center">
          <h2 className="text-2xl font-cinzel text-blue-200 animate-pulse">Gazing at the Stars...</h2>
          <p className="text-slate-400 mt-2 italic">Consulting the celestial alignments for {sign}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-8">
        <div className="bg-red-500/10 border border-red-500/20 p-8 rounded-2xl text-center max-w-md">
          <p className="text-red-300 mb-6">{error}</p>
          <button onClick={onBack} className="px-6 py-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">Return to Zodiac</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-8 pb-20">
      <header className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
        <button onClick={onBack} className="md:absolute md:left-8 md:top-24 p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <div className="text-8xl md:text-9xl mb-4 md:mb-0 drop-shadow-[0_0_15px_rgba(96,165,250,0.5)]">{zodiac?.icon}</div>
        <div>
          <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-blue-100 bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-purple-400">{sign}</h1>
          <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-3">
            <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs text-slate-300">{zodiac?.dateRange}</span>
            <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs text-slate-300">Ruling Planet: {zodiac?.rulingPlanet}</span>
            <span className="bg-blue-500/20 border border-blue-500/30 px-3 py-1 rounded-full text-xs text-blue-300 font-bold uppercase tracking-wider">{data?.mood}</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors shadow-xl">
          <h2 className="text-2xl font-cinzel mb-4 flex items-center gap-2 text-blue-200">
             <span>✨</span> Today's Insight
          </h2>
          <p className="text-slate-200 leading-relaxed text-lg italic">"{data?.summary}"</p>
        </section>

        <section className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors shadow-xl">
          <h2 className="text-2xl font-cinzel mb-4 flex items-center gap-2 text-pink-300">
             <span>💖</span> Love & Relationships
          </h2>
          <p className="text-slate-200 leading-relaxed">{data?.love}</p>
        </section>

        <section className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors shadow-xl">
          <h2 className="text-2xl font-cinzel mb-4 flex items-center gap-2 text-emerald-300">
             <span>💼</span> Career & Fortune
          </h2>
          <p className="text-slate-200 leading-relaxed">{data?.career}</p>
        </section>

        <section className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors shadow-xl">
          <h2 className="text-2xl font-cinzel mb-4 flex items-center gap-2 text-indigo-300">
             <span>🪐</span> Planetary Guidance
          </h2>
          <p className="text-slate-200 leading-relaxed">{data?.planetaryInsight}</p>
        </section>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center py-8">
        <div className="bg-gradient-to-br from-amber-400/20 to-amber-600/20 border border-amber-500/30 rounded-2xl p-6 text-center min-w-[160px]">
          <span className="text-amber-200 text-xs uppercase tracking-widest font-bold">Lucky Number</span>
          <div className="text-5xl font-cinzel font-bold text-amber-400 mt-2">{data?.luckyNumber}</div>
        </div>
        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 border border-blue-500/30 rounded-2xl p-6 text-center min-w-[160px]">
          <span className="text-blue-200 text-xs uppercase tracking-widest font-bold">Lucky Color</span>
          <div className="text-2xl font-cinzel font-bold text-blue-300 mt-2">{data?.luckyColor}</div>
        </div>
      </div>
    </div>
  );
};
