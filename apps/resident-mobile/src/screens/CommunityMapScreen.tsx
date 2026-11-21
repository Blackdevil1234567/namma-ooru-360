import React, { useState, useEffect, useRef } from 'react';
import { MapPin, AlertTriangle, Trash2, Droplets, HeartPulse, HardHat, ChevronUp, Layers, Navigation } from 'lucide-react';
import { useApp } from '../context/AppContext';
import L from 'leaflet';

export const CommunityMapScreen: React.FC = () => {
  const { t, complaints, openService } = useApp();
  const [filter, setFilter] = useState<'all' | 'issues' | 'workers' | 'facilities'>('all');
  const [selectedPin, setSelectedPin] = useState<any>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  // Semmancherry, Chennai coordinates: [12.8711, 80.2223]
  const defaultCenter: [number, number] = [12.8711, 80.2223];

  const mapItems = [
    {
      id: 'pin-1',
      type: 'issue',
      category: 'waste',
      title: 'Garbage Accumulation',
      area: 'Perumbakkam Main Rd',
      distance: '0.8 km away',
      status: 'Pending',
      priority: 'High Priority',
      color: '#16A34A', // Green
      lat: 12.8988,
      lng: 80.2014,
      iconType: 'waste',
    },
    {
      id: 'pin-2',
      type: 'issue',
      category: 'flood',
      title: 'Monsoon Waterlogging',
      area: 'Tsunami Nagar Sector 3',
      distance: '0.4 km away',
      status: 'In Progress',
      priority: 'Urgent',
      color: '#D97706', // Amber
      lat: 12.8711,
      lng: 80.2223,
      iconType: 'flood',
    },
    {
      id: 'pin-3',
      type: 'facility',
      category: 'healthcare',
      title: 'Perumbakkam PHC Centre',
      area: 'Gandhi Nagar Main Rd',
      distance: '1.2 km away',
      status: 'Open 9 AM - 5 PM',
      priority: 'Medical Care',
      color: '#0D9488', // Teal
      lat: 12.8850,
      lng: 80.2100,
      iconType: 'health',
    },
    {
      id: 'pin-4',
      type: 'worker',
      category: 'employment',
      title: 'Arun M (Verified Electrician)',
      area: 'Online • 350m nearby',
      distance: '350m away',
      status: 'Available',
      priority: 'Rating 4.9',
      color: '#7C3AED', // Purple
      lat: 12.8750,
      lng: 80.2240,
      iconType: 'worker',
    },
    {
      id: 'pin-5',
      type: 'issue',
      category: 'emergency',
      title: 'Emergency Medical SOS',
      area: 'Semmancherry Sector 2',
      distance: '0.2 km away',
      status: 'Ambulance En Route',
      priority: 'Emergency',
      color: '#DC2626', // Red
      lat: 12.8725,
      lng: 80.2215,
      iconType: 'sos',
    },
  ];

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // already initialized

    try {
      const map = L.map(mapContainerRef.current, {
        center: defaultCenter,
        zoom: 14,
        zoomControl: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      // Add custom circle marker pins
      mapItems.forEach((item) => {
        const customIcon = L.divIcon({
          className: 'custom-leaflet-pin',
          html: `
            <div style="
              width: 34px;
              height: 34px;
              background-color: ${item.color};
              border: 3px solid white;
              border-radius: 50%;
              box-shadow: 0 4px 10px rgba(0,0,0,0.3);
              display: flex;
              align-items: center;
              justify-content: center;
              color: white;
              font-weight: bold;
              font-size: 13px;
              cursor: pointer;
            ">
              <span>●</span>
            </div>
          `,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        });

        const marker = L.marker([item.lat, item.lng], { icon: customIcon }).addTo(map);
        marker.on('click', () => {
          setSelectedPin(item);
        });
      });

      mapInstanceRef.current = map;
    } catch (e) {
      console.warn('Map initialization notice:', e);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const activeIssue = selectedPin || mapItems[0];

  return (
    <div className="flex-1 flex flex-col bg-slate-100 relative h-full select-none">
      {/* Top Map Header & Filters */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-white via-white/90 to-transparent">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 leading-tight">
              {t('map.title')}
            </h2>
            <p className="text-[11px] text-slate-500">
              {t('map.subtitle')}
            </p>
          </div>
          <button
            onClick={() => {
              if (mapInstanceRef.current) {
                mapInstanceRef.current.setView(defaultCenter, 14);
              }
            }}
            className="w-8 h-8 rounded-full bg-white shadow-md border border-slate-200 flex items-center justify-center text-blue-600 hover:bg-blue-50"
          >
            <Navigation size={14} />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {(['all', 'issues', 'workers', 'facilities'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setFilter(mode)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shadow-sm transition-all ${
                filter === mode
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/95 text-slate-700 hover:bg-white border border-slate-200'
              }`}
            >
              {t(`map.filters.${mode}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Map View Container */}
      <div className="w-full flex-1 min-h-[460px] relative z-10" ref={mapContainerRef}>
        {/* Fallback visual preview in case network tiles load slowly */}
        <div className="absolute inset-0 bg-blue-50 flex items-center justify-center pointer-events-none opacity-40">
          <Layers size={40} className="text-blue-300 animate-pulse" />
        </div>
      </div>

      {/* Floating Bottom Card: Nearby Issues */}
      <div className="absolute bottom-16 left-3 right-3 z-20">
        <div
          onClick={() => openService(activeIssue.category)}
          className="bg-white rounded-2xl p-3.5 shadow-xl border border-slate-200/90 cursor-pointer hover:shadow-2xl transition-all"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <MapPin size={12} className="text-blue-600" />
              {t('map.nearby_count')}
            </span>
            <span
              className="text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: `${activeIssue.color}15`,
                color: activeIssue.color,
                border: `1px solid ${activeIssue.color}40`,
              }}
            >
              {activeIssue.priority}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-white shadow-sm"
              style={{ backgroundColor: activeIssue.color }}
            >
              {activeIssue.category === 'waste' ? (
                <Trash2 size={20} />
              ) : activeIssue.category === 'emergency' ? (
                <AlertTriangle size={20} />
              ) : activeIssue.category === 'healthcare' ? (
                <HeartPulse size={20} />
              ) : (
                <MapPin size={20} />
              )}
            </div>

            <div className="flex-1">
              <h4 className="text-xs font-bold text-slate-900 leading-snug">
                {activeIssue.title}
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {activeIssue.area} • <span className="text-slate-700 font-medium">{activeIssue.distance}</span>
              </p>
              <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                <span>Status:</span>
                <span className="font-semibold text-slate-700">{activeIssue.status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
