import React, { useState } from 'react';
import {
  Building2,
  AlertTriangle,
  Shield,
  HeartPulse,
  Briefcase,
  Trash2,
  Droplets,
  CloudRain,
  Store,
  Users,
  Bot,
  ArrowRight,
  Filter
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SERVICE_THEMES, ServiceTheme } from '@namma-ooru/design-tokens';

export const ServicesHubScreen: React.FC = () => {
  const { t, openService, language } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: t('services.tabs.all') },
    { id: 'daily', label: t('services.tabs.daily') },
    { id: 'safety', label: t('services.tabs.safety') },
    { id: 'livelihood', label: t('services.tabs.livelihood') },
    { id: 'health', label: t('services.tabs.health') },
  ];

  const serviceIcons: Record<string, React.ReactNode> = {
    civic: <Building2 size={22} />,
    emergency: <AlertTriangle size={22} />,
    safety: <Shield size={22} />,
    healthcare: <HeartPulse size={22} />,
    employment: <Briefcase size={22} />,
    waste: <Trash2 size={22} />,
    water: <Droplets size={22} />,
    flood: <CloudRain size={22} />,
    business: <Store size={22} />,
    community: <Users size={22} />,
    assistant: <Bot size={22} />,
  };

  const servicesList: ServiceTheme[] = Object.values(SERVICE_THEMES);

  const filteredServices = servicesList.filter((service) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'daily') return service.category === 'daily';
    if (selectedCategory === 'safety') return service.category === 'safety';
    if (selectedCategory === 'livelihood') return service.category === 'livelihood';
    if (selectedCategory === 'health') return service.category === 'health';
    return true;
  });

  return (
    <div className="flex-1 flex flex-col bg-slate-50 pb-20 select-none">
      {/* Header */}
      <div className="bg-white px-5 pt-5 pb-4 border-b border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
          {t('services.title')}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          {t('services.subtitle')}
        </p>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Services Cards List */}
      <div className="p-4 space-y-3">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            onClick={() => openService(service.id)}
            className="p-3.5 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all cursor-pointer flex items-center justify-between gap-3 group active:scale-[0.99]"
            style={{
              backgroundColor: service.lightColor,
              borderColor: service.borderColor,
            }}
          >
            <div className="flex items-center gap-3.5">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105"
                style={{
                  backgroundColor: service.color,
                  color: '#ffffff',
                }}
              >
                {serviceIcons[service.id]}
              </div>
              <div>
                <h3
                  className="font-bold text-sm tracking-tight"
                  style={{ color: service.darkColor }}
                >
                  {language === 'ta' ? service.tamilName : service.name}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                  {language === 'ta' ? service.tamilTagline : service.tagline}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <span
                    className="text-[9px] font-bold px-2 py-0.5 rounded-md uppercase"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.8)',
                      color: service.darkColor,
                    }}
                  >
                    {service.category}
                  </span>
                </div>
              </div>
            </div>

            <div
              className="w-8 h-8 rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform"
              style={{
                backgroundColor: 'rgba(255,255,255,0.7)',
                color: service.color,
              }}
            >
              <ArrowRight size={15} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
