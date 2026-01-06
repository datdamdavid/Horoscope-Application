
import React, { useState } from 'react';
import { ZodiacSign } from './types';
import { ZodiacGrid } from './components/ZodiacGrid';
import { HoroscopeView } from './components/HoroscopeView';

const App: React.FC = () => {
  const [selectedSign, setSelectedSign] = useState<ZodiacSign | null>(null);

  const handleSignSelect = (sign: ZodiacSign) => {
    setSelectedSign(sign);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setSelectedSign(null);
  };

  return (
    <div className="min-h-screen relative">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 bg-[#050510]/80 backdrop-blur-lg border-b border-white/5 py-4 px-6 mb-8 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            onClick={handleBack}
            className="flex items-center gap-2 transition-transform hover:scale-105 active:scale-95"
          >
            <span className="text-3xl">🌙</span>
            <span className="text-2xl font-cinzel font-bold tracking-tighter text-white">CELESTIAL <span className="text-blue-400">ORACLE</span></span>
          </button>
          
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-400">
            <a href="#" onClick={(e) => { e.preventDefault(); handleBack(); }} className="hover:text-blue-300 transition-colors">All Signs</a>
            <a href="#" className="hover:text-blue-300 transition-colors">Compatibility</a>
            <a href="#" className="hover:text-blue-300 transition-colors">Birth Charts</a>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="container mx-auto pb-24">
        {!selectedSign ? (
          <>
            <div className="text-center px-6 py-12 md:py-20 animate-fade-in">
              <h1 className="text-5xl md:text-7xl font-cinzel font-bold mb-6 drop-shadow-lg text-white">
                Unveil Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400">Cosmic Destiny</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12">
                Daily guidance from the stars, decoded by artificial intelligence. Select your sign to begin your journey through the galaxy.
              </p>
            </div>
            <ZodiacGrid onSelect={handleSignSelect} />
          </>
        ) : (
          <HoroscopeView sign={selectedSign} onBack={handleBack} />
        )}
      </main>

      {/* Footer Decoration */}
      <footer className="w-full border-t border-white/5 bg-[#050510]/80 backdrop-blur-md py-8 text-center mt-auto">
        <div className="container mx-auto px-4">
          <p className="text-slate-500 text-sm font-medium">
            © {new Date().getFullYear()} Celestial Oracle • Powered by Gemini AI
          </p>
          <div className="flex justify-center gap-4 mt-4 text-xl">
             <span className="hover:scale-125 cursor-pointer transition-transform">✨</span>
             <span className="hover:scale-125 cursor-pointer transition-transform">🔭</span>
             <span className="hover:scale-125 cursor-pointer transition-transform">🪐</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
