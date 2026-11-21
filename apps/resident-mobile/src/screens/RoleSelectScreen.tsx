import React from 'react';
import { Users, HardHat, ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const RoleSelectScreen: React.FC = () => {
  const { setRole, setCurrentScreen, t } = useApp();

  return (
    <div className="flex-1 flex flex-col justify-between bg-slate-50 p-6 select-none">
      <div className="pt-8">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          {t('roles.title')}
        </h2>
        <p className="text-xs text-slate-500 mt-2">
          One verified account gives you tailored access to your community role.
        </p>

        {/* Roles Cards */}
        <div className="mt-8 space-y-4">
          {/* Resident Role Card */}
          <div
            onClick={() => {
              setRole('resident');
              setCurrentScreen('home');
            }}
            className="p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-blue-600 hover:shadow-lg hover:shadow-blue-500/10 transition-all cursor-pointer group flex items-start gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Users size={22} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors">
                  {t('roles.resident_title')}
                </h3>
                <ArrowRight size={16} className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {t('roles.resident_desc')}
              </p>
            </div>
          </div>

          {/* Worker / Service Provider Card */}
          <div
            onClick={() => {
              setRole('worker');
              setCurrentScreen('home');
            }}
            className="p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-purple-600 hover:shadow-lg hover:shadow-purple-500/10 transition-all cursor-pointer group flex items-start gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <HardHat size={22} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-base group-hover:text-purple-600 transition-colors">
                  {t('roles.worker_title')}
                </h3>
                <ArrowRight size={16} className="text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {t('roles.worker_desc')}
              </p>
            </div>
          </div>

          {/* Admin Web Portal Preview Card */}
          <div
            onClick={() => {
              setRole('admin');
              setCurrentScreen('home');
            }}
            className="p-4 rounded-xl border border-slate-200 bg-slate-100/70 hover:bg-slate-100 transition-all cursor-pointer flex items-center justify-between text-xs text-slate-600"
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={16} className="text-emerald-600" />
              <span className="font-medium">{t('roles.admin_title')}</span>
            </div>
            <span className="text-[10px] text-slate-400">Control Room &rarr;</span>
          </div>
        </div>
      </div>

      <div className="text-center pb-4 text-xs text-slate-400">
        NAMMA OORU 360 • Unified Community Grid
      </div>
    </div>
  );
};
