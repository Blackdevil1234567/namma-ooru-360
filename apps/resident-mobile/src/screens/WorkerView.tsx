import React, { useState } from 'react';
import {
  HardHat,
  CheckCircle2,
  Clock,
  MapPin,
  TrendingUp,
  Briefcase,
  ChevronRight,
  Power,
  ShieldCheck,
  Star,
  DollarSign
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WorkerView: React.FC = () => {
  const { workerOnline, setWorkerOnline, language } = useApp();
  const [requests, setRequests] = useState([
    {
      id: 'REQ-501',
      service: 'Sanitary Plumbing & Pipe Leak',
      customer: 'Priya R.',
      address: 'Semmancherry Sector 1, Block D',
      distance: '450m away',
      estimate: '₹650',
      status: 'NEW',
    },
    {
      id: 'REQ-502',
      service: 'Main Switchboard Short Circuit',
      customer: 'Suresh Kumar',
      address: 'Perumbakkam Housing Board',
      distance: '1.1 km away',
      estimate: '₹850',
      status: 'NEW',
    },
  ]);

  const handleAccept = (id: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'ACCEPTED' } : r))
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50 pb-20 select-none">
      {/* Top Header matching blueprint */}
      <div className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white p-5 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop"
                alt="Arun M"
                className="w-12 h-12 rounded-full object-cover border-2 border-purple-300"
              />
              <div
                className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${
                  workerOnline ? 'bg-emerald-400' : 'bg-slate-400'
                }`}
              ></div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-sm">Arun M</h3>
                <span className="text-[10px] bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 px-1.5 py-0.2 rounded-full font-semibold flex items-center gap-0.5">
                  <ShieldCheck size={10} /> Verified
                </span>
              </div>
              <p className="text-[11px] text-purple-200">
                Electrical & Plumbing Technician
              </p>
              <div className="flex items-center gap-1 text-[10px] text-amber-300 mt-0.5">
                <Star size={10} className="fill-amber-300" />
                <span>4.9 (48 jobs completed)</span>
              </div>
            </div>
          </div>

          {/* Online Toggle */}
          <button
            onClick={() => setWorkerOnline(!workerOnline)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
              workerOnline
                ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                : 'bg-slate-700 text-slate-300'
            }`}
          >
            <Power size={12} />
            <span>{workerOnline ? 'Online' : 'Offline'}</span>
          </button>
        </div>

        {/* 3 Metric Stat Counters (from blueprint: 5 New, 12 Ongoing, 48 Completed) */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 border border-white/10">
            <div className="text-xl font-extrabold text-amber-300">5</div>
            <div className="text-[10px] text-purple-200 font-medium">New Requests</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 border border-white/10">
            <div className="text-xl font-extrabold text-sky-300">12</div>
            <div className="text-[10px] text-purple-200 font-medium">Ongoing Work</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 border border-white/10">
            <div className="text-xl font-extrabold text-emerald-300">48</div>
            <div className="text-[10px] text-purple-200 font-medium">Completed</div>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-4 space-y-4">
        {/* Earnings Card */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Earnings & Payouts
            </div>
            <div className="text-lg font-extrabold text-slate-900 mt-0.5">
              ₹14,250
            </div>
            <div className="text-[10px] text-emerald-600 font-semibold mt-0.5 flex items-center gap-1">
              <TrendingUp size={11} /> +18% from last month
            </div>
          </div>
          <button className="px-3 py-1.5 rounded-xl bg-purple-600 text-white font-bold text-xs shadow-md shadow-purple-500/20">
            Withdraw
          </button>
        </div>

        {/* Job Requests List */}
        <div>
          <div className="flex items-center justify-between mb-2 px-0.5">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Incoming Job Requests ({requests.length})
            </h4>
            <span className="text-[11px] text-purple-700 font-semibold">Live Feed</span>
          </div>

          <div className="space-y-2.5">
            {requests.map((req) => (
              <div
                key={req.id}
                className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-2.5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">{req.service}</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5">Customer: {req.customer}</p>
                    <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin size={10} className="text-purple-600" />
                      <span>{req.address} ({req.distance})</span>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg">
                    {req.estimate}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
                  {req.status === 'ACCEPTED' ? (
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 py-1">
                      <CheckCircle2 size={14} /> Job Accepted • Navigating
                    </span>
                  ) : (
                    <>
                      <button className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-xs hover:bg-slate-50">
                        Decline
                      </button>
                      <button
                        onClick={() => handleAccept(req.id)}
                        className="px-4 py-1.5 rounded-xl bg-purple-600 text-white font-bold text-xs hover:bg-purple-700 shadow-sm"
                      >
                        Accept Job
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
