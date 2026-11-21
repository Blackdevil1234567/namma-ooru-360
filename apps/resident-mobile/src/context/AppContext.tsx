import React, { createContext, useContext, useState, useEffect } from 'react';
import { SERVICE_THEMES, PLATFORM_THEME, ServiceTheme } from '@namma-ooru/design-tokens';
import { getTranslation, SupportedLanguage } from '@namma-ooru/translations';
import { CivicComplaint, EmergencyReport } from '@namma-ooru/shared-types';

export type ScreenType =
  | 'splash'
  | 'language'
  | 'role'
  | 'home'
  | 'services'
  | 'sos'
  | 'map'
  | 'activity'
  | 'profile'
  | 'service_detail';

interface AppContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  role: 'resident' | 'worker' | 'admin';
  setRole: (role: 'resident' | 'worker' | 'admin') => void;
  currentScreen: ScreenType;
  setCurrentScreen: (screen: ScreenType) => void;
  activeServiceId: string | null;
  openService: (serviceId: string) => void;
  activeTheme: ServiceTheme | null;
  t: (key: string) => string;
  complaints: CivicComplaint[];
  addComplaint: (data: Partial<CivicComplaint>) => void;
  activeEmergency: EmergencyReport | null;
  triggerEmergency: (type?: 'SOS' | 'WOMEN_CHILD' | 'AMBULANCE') => void;
  cancelEmergency: () => void;
  workerOnline: boolean;
  setWorkerOnline: (val: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [role, setRole] = useState<'resident' | 'worker' | 'admin'>('resident');
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home'); // Default directly into home dashboard for immediate usability, or splash
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [workerOnline, setWorkerOnline] = useState<boolean>(true);

  // Complaints State
  const [complaints, setComplaints] = useState<CivicComplaint[]>([
    {
      id: 'CMP-10001',
      category: 'WASTE',
      title: 'Garbage accumulation near Perumbakkam main road',
      description: 'Solid waste uncollected for 3 days near bus shelter.',
      location: {
        area: 'Perumbakkam Main Rd',
        latitude: 12.8988,
        longitude: 80.2014,
      },
      status: 'PENDING',
      priority: 'HIGH',
      mediaUrls: [],
      reportedBy: 'Kavin J',
      createdAt: '2 hours ago',
      updatedAt: '2 hours ago',
    },
    {
      id: 'CMP-10002',
      category: 'DRAINAGE',
      title: 'Monsoon waterlogging & overflow',
      description: 'Stormwater drain blocked by debris in Tsunami Nagar.',
      location: {
        area: 'Semmancherry Tsunami Nagar',
        latitude: 12.8711,
        longitude: 80.2223,
      },
      status: 'IN_PROGRESS',
      priority: 'URGENT',
      mediaUrls: [],
      reportedBy: 'Devi S',
      createdAt: '5 hours ago',
      updatedAt: '1 hour ago',
    },
    {
      id: 'CMP-10003',
      category: 'STREETLIGHT',
      title: 'Streetlight non-functional on 4th cross road',
      description: 'High safety risk for night commuters.',
      location: {
        area: 'Sholinganallur Junction',
        latitude: 12.9010,
        longitude: 80.2279,
      },
      status: 'RESOLVED',
      priority: 'MEDIUM',
      mediaUrls: [],
      reportedBy: 'Ramesh K',
      createdAt: '1 day ago',
      updatedAt: '3 hours ago',
    },
  ]);

  // Emergency Alert State
  const [activeEmergency, setActiveEmergency] = useState<EmergencyReport | null>(null);

  const t = (key: string) => getTranslation(key, language);

  const openService = (serviceId: string) => {
    setActiveServiceId(serviceId);
    setCurrentScreen('service_detail');
  };

  const addComplaint = (data: Partial<CivicComplaint>) => {
    const newComplaint: CivicComplaint = {
      id: `CMP-${Math.floor(10000 + Math.random() * 90000)}`,
      category: (data.category as any) || 'WASTE',
      title: data.title || 'New Community Issue',
      description: data.description || '',
      location: data.location || {
        area: 'Semmancherry Sector 2, Chennai',
        latitude: 12.8715,
        longitude: 80.2218,
      },
      status: 'PENDING',
      priority: (data.priority as any) || 'HIGH',
      mediaUrls: data.mediaUrls || [],
      reportedBy: 'Kavin J',
      createdAt: 'Just now',
      updatedAt: 'Just now',
    };
    setComplaints((prev) => [newComplaint, ...prev]);
  };

  const triggerEmergency = (type: 'SOS' | 'WOMEN_CHILD' | 'AMBULANCE' = 'SOS') => {
    const report: EmergencyReport = {
      id: `EMG-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: 'USR-101',
      type,
      location: {
        area: 'Semmancherry Sector 2',
        latitude: 12.8725,
        longitude: 80.2215,
      },
      status: 'ACTIVE',
      timestamp: new Date().toLocaleTimeString(),
      details: 'Instant Panic SOS Activated. Ward Ambulance & Emergency Contacts notified.',
    };
    setActiveEmergency(report);
  };

  const cancelEmergency = () => {
    setActiveEmergency(null);
  };

  const activeTheme = activeServiceId ? SERVICE_THEMES[activeServiceId] || null : null;

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        role,
        setRole,
        currentScreen,
        setCurrentScreen,
        activeServiceId,
        openService,
        activeTheme,
        t,
        complaints,
        addComplaint,
        activeEmergency,
        triggerEmergency,
        cancelEmergency,
        workerOnline,
        setWorkerOnline,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
