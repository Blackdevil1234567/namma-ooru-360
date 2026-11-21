import React, { useState } from 'react';
import {
  ShieldAlert,
  Users,
  HardHat,
  AlertOctagon,
  CheckCircle2,
  TrendingUp,
  MapPin,
  Filter,
  BarChart3,
  Activity
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminView: React.FC = () => {
  const { complaints } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'complaints' | 'emergencies'>('overview');

  return (
    <div className="flex-1 flex flex-col bg-slate-900 text-white pb-20 select-none">
      {/* Top Header */}
      <div className="bg-slate-950 px-5 pt-4 pb-4 border-b border-slate-800 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-emerald-500 flex items-center justify-center font-bold text-slate-950 text-xs">
              360
            </div>
            <h2 className="text-sm font-bold text-white tracking-tight">
              Admin Web Portal
            </h2>
          </div>
          <p className="text-[10px] text-emerald-400 font-medium mt-0.5">
            Community Control Room • Ward 197 Chennai
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-800 px-2.5 py-1 rounded-full text-[11px] text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Live Grid</span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* 4 KPIs matching blueprint (12,846 Residents, 2,314 Workers, 1,428 Complaints, 37 Emergencies) */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider">Residents</span>
              <Users size={14} className="text-blue-400" />
            </div>
            <div className="text-xl font-black text-white">12,846</div>
            <div className="text-[9px] text-emerald-400 mt-0.5">+142 this week</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider">Workers</span>
              <HardHat size={14} className="text-purple-400" />
            </div>
            <div className="text-xl font-black text-white">2,314</div>
            <div className="text-[9px] text-purple-300 mt-0.5">94% verified</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider">Complaints</span>
              <AlertOctagon size={14} className="text-amber-400" />
            </div>
            <div className="text-xl font-black text-white">1,428</div>
            <div className="text-[9px] text-amber-300 mt-0.5">82% resolved</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider">Emergencies</span>
              <ShieldAlert size={14} className="text-red-400" />
            </div>
            <div className="text-xl font-black text-red-400">37</div>
            <div className="text-[9px] text-slate-400 mt-0.5">Avg response 4m</div>
          </div>
        </div>

        {/* Issue Categories Breakdown (Pie Chart Representation from blueprint) */}
        <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
              <BarChart3 size={14} className="text-blue-400" />
              Issue Categories Breakdown
            </h4>
            <span className="text-[10px] text-slate-400">This Month</span>
          </div>

          {/* Progress Bars Breakdown */}
          <div className="space-y-2 text-xs">
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">Waste Management</span>
                <span className="text-emerald-400 font-bold">34%</span>
              </div>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '34%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">Road & Potholes</span>
                <span className="text-blue-400 font-bold">28%</span>
              </div>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: '28%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">Water Supply & Leakage</span>
                <span className="text-sky-400 font-bold">16%</span>
              </div>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-sky-400 h-full rounded-full" style={{ width: '16%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">Drainage & Monsoon</span>
                <span className="text-amber-400 font-bold">12%</span>
              </div>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-amber-400 h-full rounded-full" style={{ width: '12%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Complaint Dispatcher Table */}
        <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-white">Live Complaint Queue</h4>
            <span className="text-[10px] text-emerald-400 font-semibold">Real-Time Dispatch</span>
          </div>

          <div className="space-y-2">
            {complaints.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-slate-200">{item.title}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{item.location.area} • ID: {item.id}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      item.status === 'PENDING'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
