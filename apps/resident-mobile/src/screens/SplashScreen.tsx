import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, HeartHandshake } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SplashScreen: React.FC = () => {
  const { setCurrentScreen, language } = useApp();

  return (
    <div className="flex-1 flex flex-col justify-between bg-gradient-to-b from-[#0A192F] via-[#0F284E] to-[#1E40AF] text-white p-6 relative overflow-hidden select-none">
      {/* Decorative Glow Elements */}
      <div className="absolute top-10 -left-10 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 -right-10 w-56 h-56 bg-sky-400/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Header Badge */}
      <div className="pt-6 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-medium text-sky-200 mb-6">
          <Sparkles size={13} className="text-amber-300" />
          <span>Web + Mobile • தமிழ் + English</span>
        </div>

        {/* Brand Icon & Logo */}
        <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl mb-4 relative">
          <svg
            className="w-12 h-12 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Skyline & Temple Gopuram SVG Representation */}
            <path d="M3 21h18" />
            <path d="M5 21V9l4-4 4 4v12" />
            <path d="M9 5l3-3 3 3" />
            <path d="M15 21V11l4-2v12" />
            <circle cx="12" cy="13" r="1.5" />
          </svg>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-900"></div>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">
          NAMMA OORU 360
        </h1>
        <p className="text-sm text-sky-200 max-w-xs font-medium">
          One App. Every Service. One Connected Community.
        </p>
        <p className="text-xs text-sky-300/80 mt-1 font-tamil">
          ஒரு செயலி. அனைத்து சேவைகள். ஒருங்கிணைந்த சமூகம்.
        </p>
      </div>

      {/* Chennai / Tamil Nadu City Skyline Graphic */}
      <div className="relative my-auto py-6 flex flex-col items-center">
        <div className="w-full h-32 rounded-2xl bg-gradient-to-t from-black/40 to-transparent p-4 border border-white/10 flex items-end justify-between overflow-hidden relative">
          {/* Skyline Silhouette */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between opacity-70 px-2">
            <div className="w-8 h-16 bg-sky-200/40 rounded-t-sm"></div>
            <div className="w-6 h-24 bg-sky-300/50 rounded-t-sm"></div>
            {/* Gopuram Silhouette */}
            <div className="w-12 h-28 bg-amber-400/60 clip-gopuram rounded-t-md mx-1 flex items-center justify-center">
              <div className="w-2 h-20 bg-amber-200/50"></div>
            </div>
            <div className="w-7 h-20 bg-sky-200/40 rounded-t-sm"></div>
            <div className="w-10 h-14 bg-sky-300/50 rounded-t-sm"></div>
            <div className="w-6 h-26 bg-blue-300/60 rounded-t-sm"></div>
          </div>
          {/* Waves at bottom */}
          <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-r from-sky-400/40 via-blue-500/50 to-sky-400/40 blur-[1px]"></div>
        </div>

        {/* Feature Pills */}
        <div className="grid grid-cols-3 gap-2 w-full mt-4 text-[11px] text-center">
          <div className="bg-white/10 backdrop-blur-sm p-2 rounded-xl border border-white/10">
            <Sparkles size={14} className="mx-auto mb-1 text-sky-300" />
            <span className="text-white/90">AI-Powered</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-2 rounded-xl border border-white/10">
            <ShieldCheck size={14} className="mx-auto mb-1 text-emerald-300" />
            <span className="text-white/90">Safe & Trusted</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-2 rounded-xl border border-white/10">
            <HeartHandshake size={14} className="mx-auto mb-1 text-amber-300" />
            <span className="text-white/90">Inclusive</span>
          </div>
        </div>
      </div>

      {/* Bottom CTA Button */}
      <div className="pb-4">
        <button
          onClick={() => setCurrentScreen('language')}
          className="w-full py-3.5 px-6 rounded-2xl bg-white hover:bg-sky-50 text-blue-900 font-bold text-sm shadow-xl flex items-center justify-center gap-2 group transition-all active:scale-[0.98]"
        >
          <span>{language === 'ta' ? 'தொடங்குங்கள்' : 'Get Started'}</span>
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
