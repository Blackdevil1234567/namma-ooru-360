import React, { useState } from 'react';
import {
  Search,
  Bell,
  MapPin,
  CloudRain,
  ChevronRight,
  Mic,
  AlertTriangle,
  Shield,
  HeartPulse,
  Briefcase,
  Trash2,
  Droplets,
  Building2,
  Store,
  Users,
  Bot,
  MoreHorizontal,
  Clock,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SERVICE_THEMES } from '@namma-ooru/design-tokens';

export const ResidentHomeScreen: React.FC = () => {
  const { t, openService, setCurrentScreen, complaints, language } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  // Icon mapping
  const serviceIcons: Record<string, React.ReactNode> = {
    civic: <Building2 size={20} />,
    emergency: <AlertTriangle size={20} />,
    safety: <Shield size={20} />,
    healthcare: <HeartPulse size={20} />,
    employment: <Briefcase size={20} />,
    waste: <Trash2 size={20} />,
    water: <Droplets size={20} />,
    flood: <CloudRain size={20} />,
    business: <Store size={20} />,
    community: <Users size={20} />,
    assistant: <Bot size={20} />,
  };

  const serviceKeys = [
    'civic',
    'emergency',
    'safety',
    'healthcare',
    'employment',
    'waste',
    'water',
    'flood',
    'business',
    'community',
    'assistant',
  ];

  return (
    <div className="flex-1 flex flex-col bg-slate-50 pb-20 select-none">
      {/* Top Header */}
      <div className="bg-white px-5 pt-4 pb-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop"
              alt="Kavin J"
              className="w-10 h-10 rounded-full object-cover border-2 border-blue-600 shadow-sm"
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium leading-none">
              {t('home.greeting')},
            </div>
            <div className="text-sm font-bold text-slate-800 flex items-center gap-1 mt-0.5">
              <span>Kavin J</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-blue-100 text-blue-700 rounded font-semibold">
                Resident
              </span>
            </div>
            <div className="text-[10px] text-slate-500 flex items-center gap-0.5 mt-0.5">
              <MapPin size={10} className="text-blue-600" />
              <span>Semmancherry, Ward 197</span>
              <ChevronRight size={10} className="text-slate-400" />
            </div>
          </div>
        </div>

        {/* Notifications & Bilingual Pill */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentScreen('services')}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 relative transition-colors"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
          </button>
        </div>
      </div>

      <div className="px-4 py-3 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('home.search_placeholder')}
            className="w-full bg-white border border-slate-200 pl-10 pr-10 py-2.5 rounded-2xl text-xs text-slate-800 placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-600/30"
          />
          <Mic size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-blue-600 cursor-pointer" />
        </div>

        {/* Weather / Flood Warning Alert Banner */}
        <div
          onClick={() => openService('flood')}
          className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-2xl p-3.5 shadow-md shadow-blue-900/10 cursor-pointer border border-blue-700/50 hover:opacity-95 transition-all flex items-center gap-3.5"
        >
          <div className="w-11 h-11 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30 flex items-center justify-center shrink-0">
            <CloudRain size={22} className="animate-bounce" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <span>{t('home.rain_alert_title')}</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/30 text-amber-200 font-semibold uppercase">
                  Alert
                </span>
              </h4>
              <ChevronRight size={14} className="text-blue-300" />
            </div>
            <p className="text-[11px] text-blue-100 mt-0.5 leading-snug">
              {t('home.rain_alert_desc')}
            </p>
          </div>
        </div>

        {/* 11 Color-Coded Service Tiles Grid */}
        <div>
          <div className="flex items-center justify-between mb-2.5 px-0.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t('home.quick_services')}
            </h3>
            <button
              onClick={() => setCurrentScreen('services')}
              className="text-[11px] font-semibold text-blue-600 hover:underline"
            >
              {t('home.view_all')} &rarr;
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {serviceKeys.map((key) => {
              const service = SERVICE_THEMES[key];
              if (!service) return null;
              return (
                <button
                  key={key}
                  onClick={() => openService(key)}
                  className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-white border border-slate-200/80 hover:shadow-md transition-all active:scale-95 group text-center"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-1.5 transition-transform group-hover:scale-105 shadow-sm"
                    style={{
                      backgroundColor: service.color,
                      color: '#ffffff',
                    }}
                  >
                    {serviceIcons[key]}
                  </div>
                  <span className="text-[11px] font-bold text-slate-800 line-clamp-1 leading-tight">
                    {language === 'ta' ? service.tamilName : service.name.split(' ')[0]}
                  </span>
                  <span className="text-[9px] text-slate-400 font-medium line-clamp-1">
                    {language === 'ta' ? 'சேவை' : service.name.split(' ')[1] || 'Hub'}
                  </span>
                </button>
              );
            })}

            {/* 12th Tile: More */}
            <button
              onClick={() => setCurrentScreen('services')}
              className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-slate-100/80 border border-slate-200 text-slate-600 hover:bg-slate-200 active:scale-95 transition-all text-center"
            >
              <div className="w-11 h-11 rounded-xl bg-slate-200 flex items-center justify-center mb-1.5 text-slate-700">
                <MoreHorizontal size={20} />
              </div>
              <span className="text-[11px] font-bold text-slate-800">
                {language === 'ta' ? 'மேலும்' : 'More'}
              </span>
              <span className="text-[9px] text-slate-400">Directory</span>
            </button>
          </div>
        </div>

        {/* Real-Time Ward Status Cards */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <div
            onClick={() => openService('water')}
            className="p-3 rounded-2xl bg-sky-50 border border-sky-200 cursor-pointer hover:shadow-sm transition-all"
          >
            <div className="flex items-center justify-between text-sky-800 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider">
                {t('water.title')}
              </span>
              <Droplets size={14} className="text-sky-600" />
            </div>
            <div className="text-xs font-bold text-sky-900">
              Supply: Available
            </div>
            <div className="text-[10px] text-sky-700 mt-0.5">
              Next batch: 6:00 PM today
            </div>
          </div>

          <div
            onClick={() => openService('waste')}
            className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 cursor-pointer hover:shadow-sm transition-all"
          >
            <div className="flex items-center justify-between text-emerald-800 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider">
                {t('waste.title')}
              </span>
              <Trash2 size={14} className="text-emerald-600" />
            </div>
            <div className="text-xs font-bold text-emerald-900">
              Daily Collection
            </div>
            <div className="text-[10px] text-emerald-700 mt-0.5">
              Tomorrow 8:30 AM
            </div>
          </div>
        </div>

        {/* Live Community Issues Snippet (Syncs to Map) */}
        <div className="pt-1">
          <div className="flex items-center justify-between mb-2 px-0.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t('home.recent_activity')}
            </h3>
            <button
              onClick={() => setCurrentScreen('map')}
              className="text-[11px] font-semibold text-blue-600 hover:underline flex items-center gap-0.5"
            >
              <span>Live Map</span>
              <ChevronRight size={12} />
            </button>
          </div>

          <div className="space-y-2">
            {complaints.slice(0, 2).map((item) => (
              <div
                key={item.id}
                onClick={() => setCurrentScreen('map')}
                className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-sm transition-all cursor-pointer flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      item.category === 'WASTE'
                        ? 'bg-emerald-100 text-emerald-700'
                        : item.category === 'DRAINAGE'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {item.category === 'WASTE' ? (
                      <Trash2 size={18} />
                    ) : item.category === 'DRAINAGE' ? (
                      <CloudRain size={18} />
                    ) : (
                      <Building2 size={18} />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1.5">
                      <span>{item.location.area}</span>
                      <span>•</span>
                      <span className="flex items-center gap-0.5 text-slate-400">
                        <Clock size={9} />
                        {item.createdAt}
                      </span>
                    </p>
                  </div>
                </div>

                <span
                  className={`text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    item.status === 'PENDING'
                      ? 'bg-amber-100 text-amber-800 border border-amber-300'
                      : item.status === 'IN_PROGRESS'
                      ? 'bg-blue-100 text-blue-800 border border-blue-300'
                      : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
