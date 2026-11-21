import React from 'react';
import { Home, Grid, AlertTriangle, MapPin, ClipboardList, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const BottomNav: React.FC = () => {
  const { currentScreen, setCurrentScreen, openService, t } = useApp();

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 flex items-center justify-between z-30 shadow-lg">
      {/* Home */}
      <button
        onClick={() => setCurrentScreen('home')}
        className={`flex flex-col items-center flex-1 transition-colors ${
          currentScreen === 'home' ? 'text-blue-600 font-semibold' : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <Home size={20} className={currentScreen === 'home' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
        <span className="text-[10px] mt-1">{t('nav.home')}</span>
      </button>

      {/* Services Hub */}
      <button
        onClick={() => setCurrentScreen('services')}
        className={`flex flex-col items-center flex-1 transition-colors ${
          currentScreen === 'services' ? 'text-blue-600 font-semibold' : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <Grid size={20} className={currentScreen === 'services' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
        <span className="text-[10px] mt-1">{t('nav.services')}</span>
      </button>

      {/* CENTER FLOATING RED SOS BUTTON */}
      <div className="relative -top-5 flex flex-col items-center px-1">
        <button
          onClick={() => openService('emergency')}
          className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 active:scale-95 text-white flex items-center justify-center shadow-xl shadow-red-500/40 border-4 border-white animate-sos transition-transform"
          aria-label="Emergency SOS"
        >
          <span className="font-extrabold text-sm tracking-wider">SOS</span>
        </button>
        <span className="text-[9px] font-bold text-red-600 uppercase tracking-wider mt-0.5">
          {t('nav.sos')}
        </span>
      </div>

      {/* Interactive Map */}
      <button
        onClick={() => setCurrentScreen('map')}
        className={`flex flex-col items-center flex-1 transition-colors ${
          currentScreen === 'map' ? 'text-blue-600 font-semibold' : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <MapPin size={20} className={currentScreen === 'map' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
        <span className="text-[10px] mt-1">{t('nav.map')}</span>
      </button>

      {/* Activity / Profile */}
      <button
        onClick={() => setCurrentScreen('activity')}
        className={`flex flex-col items-center flex-1 transition-colors ${
          currentScreen === 'activity' ? 'text-blue-600 font-semibold' : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <ClipboardList size={20} className={currentScreen === 'activity' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
        <span className="text-[10px] mt-1">{t('nav.activity')}</span>
      </button>
    </div>
  );
};
