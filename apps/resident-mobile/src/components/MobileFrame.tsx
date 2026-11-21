import React, { useState } from 'react';
import { Wifi, Battery, Smartphone, Maximize2, Globe, Users, Briefcase, ShieldCheck, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MobileFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { language, setLanguage, role, setRole, setCurrentScreen } = useApp();
  const [isFramed, setIsFramed] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-start py-3 px-2 sm:px-4 text-white">
      {/* Top Demo Bar for Reviewers & Exhibition Judges */}
      <header className="w-full max-w-4xl bg-slate-900/90 border border-slate-800 rounded-xl px-4 py-2.5 mb-3 flex flex-wrap items-center justify-between gap-3 shadow-lg backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white shadow-md shadow-blue-500/20">
            360
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
              NAMMA OORU 360
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 font-medium">
                Prototype v1.0
              </span>
            </h1>
            <p className="text-[11px] text-slate-400">
              One App. Every Service. One Connected Community.
            </p>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Role Switcher */}
          <div className="bg-slate-800/90 p-0.5 rounded-lg border border-slate-700 flex items-center">
            <button
              onClick={() => {
                setRole('resident');
                setCurrentScreen('home');
              }}
              className={`px-2.5 py-1 text-xs rounded-md font-medium transition-all flex items-center gap-1.5 ${
                role === 'resident'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users size={12} />
              Resident
            </button>
            <button
              onClick={() => {
                setRole('worker');
                setCurrentScreen('home');
              }}
              className={`px-2.5 py-1 text-xs rounded-md font-medium transition-all flex items-center gap-1.5 ${
                role === 'worker'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Briefcase size={12} />
              Worker
            </button>
            <button
              onClick={() => {
                setRole('admin');
                setCurrentScreen('home');
              }}
              className={`px-2.5 py-1 text-xs rounded-md font-medium transition-all flex items-center gap-1.5 ${
                role === 'admin'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck size={12} />
              Admin
            </button>
          </div>

          {/* Bilingual Language Switcher */}
          <div className="bg-slate-800/90 p-0.5 rounded-lg border border-slate-700 flex items-center">
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 text-xs rounded-md font-medium transition-all ${
                language === 'en' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('ta')}
              className={`px-2 py-1 text-xs rounded-md font-medium transition-all ${
                language === 'ta' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              தமிழ்
            </button>
          </div>

          {/* Onboarding Flow Trigger */}
          <button
            onClick={() => setCurrentScreen('splash')}
            title="Restart Onboarding / Splash"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs flex items-center gap-1"
          >
            <RefreshCw size={12} />
            <span className="hidden md:inline">Restart Flow</span>
          </button>

          {/* Device Frame Toggle */}
          <button
            onClick={() => setIsFramed(!isFramed)}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
            title={isFramed ? 'Full Screen Mode' : 'Phone Frame Mode'}
          >
            {isFramed ? <Maximize2 size={14} /> : <Smartphone size={14} />}
          </button>
        </div>
      </header>

      {/* Main Container: Mobile Mockup or Expanded */}
      <main
        className={`w-full transition-all duration-300 relative flex justify-center ${
          isFramed ? 'max-w-[420px]' : 'max-w-2xl'
        }`}
      >
        <div
          className={`w-full bg-slate-50 text-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden border-[8px] border-slate-800 relative flex flex-col ${
            isFramed ? 'min-h-[820px] max-h-[860px]' : 'min-h-[850px]'
          }`}
        >
          {/* Mobile Top Bar (Speaker, Camera, Status) */}
          <div className="bg-slate-900 text-white px-6 py-2.5 flex items-center justify-between text-xs font-semibold select-none z-30">
            <span>9:41</span>
            {/* Dynamic Island / Speaker Pill */}
            <div className="w-20 h-4 bg-black rounded-full flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-slate-800 mr-2"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-blue-900"></div>
            </div>
            <div className="flex items-center gap-1.5 text-slate-300">
              <Wifi size={13} />
              <Battery size={14} />
            </div>
          </div>

          {/* Mobile Screen Body */}
          <div className="flex-1 overflow-y-auto relative pb-16 bg-slate-50 flex flex-col">
            {children}
          </div>

          {/* Mobile Bottom Home Bar Indicator */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-400/40 rounded-full z-40 pointer-events-none"></div>
        </div>
      </main>
    </div>
  );
};
