import React, { useState } from 'react';
import { ClipboardList, Clock, CheckCircle2, AlertTriangle, Trash2, Droplets, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ActivityScreen: React.FC = () => {
  const { complaints, activeEmergency, language } = useApp();
  const [tab, setTab] = useState<'all' | 'complaints' | 'emergency'>('all');

  return (
    <div className="flex-1 flex flex-col bg-slate-50 pb-20 select-none">
      {/* Header */}
      <div className="bg-white px-5 pt-5 pb-4 border-b border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
          {language === 'ta' ? 'எனது செயல்பாடுகள்' : 'My Activity'}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Track all your complaints, service bookings, and emergency alerts
        </p>

        {/* Tab Filters */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => setTab('all')}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              tab === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setTab('complaints')}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              tab === 'complaints' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            Complaints ({complaints.length})
          </button>
          <button
            onClick={() => setTab('emergency')}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              tab === 'emergency' ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            SOS History
          </button>
        </div>
      </div>

      {/* List */}
      <div className="p-4 space-y-3">
        {/* Active Emergency Alert if present */}
        {activeEmergency && (tab === 'all' || tab === 'emergency') && (
          <div className="p-4 rounded-2xl bg-red-50 border-2 border-red-500 text-red-900 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold flex items-center gap-1.5 text-red-700">
                <AlertTriangle size={15} className="animate-bounce" />
                Active Panic SOS Broadcast
              </span>
              <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded-full font-bold">
                {activeEmergency.status}
              </span>
            </div>
            <p className="text-xs text-red-800 mt-1">{activeEmergency.details}</p>
            <div className="text-[10px] text-red-600 mt-2 flex items-center gap-1">
              <Clock size={10} />
              <span>Triggered at {activeEmergency.timestamp} • Ward 197 Dispatch</span>
            </div>
          </div>
        )}

        {/* Complaints list */}
        {(tab === 'all' || tab === 'complaints') &&
          complaints.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-2.5"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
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
                      <Trash2 size={17} />
                    ) : item.category === 'DRAINAGE' ? (
                      <Droplets size={17} />
                    ) : (
                      <Building2 size={17} />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{item.title}</h4>
                    <p className="text-[10px] text-slate-400">ID: {item.id}</p>
                  </div>
                </div>

                <span
                  className={`text-[9px] font-bold px-2.5 py-0.5 rounded-full ${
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

              <p className="text-xs text-slate-600 leading-relaxed">
                {item.description || 'Civic infrastructure complaint filed by resident.'}
              </p>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                <span>{item.location.area}</span>
                <span className="flex items-center gap-1">
                  <Clock size={10} />
                  {item.createdAt}
                </span>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};
