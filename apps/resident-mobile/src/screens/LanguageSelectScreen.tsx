import React from 'react';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LanguageSelectScreen: React.FC = () => {
  const { language, setLanguage, setCurrentScreen, t } = useApp();

  return (
    <div className="flex-1 flex flex-col justify-between bg-slate-50 p-6 select-none">
      <div className="pt-8">
        {/* Logo Icon */}
        <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/20 mb-6">
          360
        </div>

        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          Choose Language
        </h2>
        <p className="text-sm font-semibold text-blue-600 mt-0.5">
          மொழியைத் தேர்வு செய்யவும்
        </p>
        <p className="text-xs text-slate-500 mt-2">
          Select your preferred language for community alerts and services.
        </p>

        {/* Options */}
        <div className="mt-8 space-y-4">
          {/* English Option */}
          <div
            onClick={() => setLanguage('en')}
            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
              language === 'en'
                ? 'border-blue-600 bg-blue-50/60 shadow-md shadow-blue-500/10'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                EN
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">English</h3>
                <p className="text-xs text-slate-500">Continue in English</p>
              </div>
            </div>
            {language === 'en' ? (
              <CheckCircle2 className="text-blue-600 w-5 h-5 fill-blue-100" />
            ) : (
              <Circle className="text-slate-300 w-5 h-5" />
            )}
          </div>

          {/* Tamil Option */}
          <div
            onClick={() => setLanguage('ta')}
            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
              language === 'ta'
                ? 'border-blue-600 bg-blue-50/60 shadow-md shadow-blue-500/10'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold text-sm">
                த
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">தமிழ்</h3>
                <p className="text-xs text-slate-500">தமிழில் தொடரவும்</p>
              </div>
            </div>
            {language === 'ta' ? (
              <CheckCircle2 className="text-blue-600 w-5 h-5 fill-blue-100" />
            ) : (
              <Circle className="text-slate-300 w-5 h-5" />
            )}
          </div>
        </div>
      </div>

      {/* Continue CTA */}
      <div className="pb-4">
        <button
          onClick={() => setCurrentScreen('role')}
          className="w-full py-3.5 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-bold text-sm shadow-xl shadow-blue-500/25 flex items-center justify-center gap-2 transition-all"
        >
          <span>{t('continue')}</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};
