import React from 'react';
import { useApp } from './context/AppContext';
import { MobileFrame } from './components/MobileFrame';
import { BottomNav } from './components/BottomNav';
import { SplashScreen } from './screens/SplashScreen';
import { LanguageSelectScreen } from './screens/LanguageSelectScreen';
import { RoleSelectScreen } from './screens/RoleSelectScreen';
import { ResidentHomeScreen } from './screens/ResidentHomeScreen';
import { ServicesHubScreen } from './screens/ServicesHubScreen';
import { CommunityMapScreen } from './screens/CommunityMapScreen';
import { ServiceDetailScreen } from './screens/ServiceDetailScreen';
import { ActivityScreen } from './screens/ActivityScreen';
import { WorkerView } from './screens/WorkerView';
import { AdminView } from './screens/AdminView';

export const MainContent: React.FC = () => {
  const { role, currentScreen } = useApp();

  // If Worker Role is selected
  if (role === 'worker') {
    return <WorkerView />;
  }

  // If Admin Role is selected
  if (role === 'admin') {
    return <AdminView />;
  }

  // Resident App Screens
  return (
    <div className="flex-1 flex flex-col relative h-full">
      {currentScreen === 'splash' && <SplashScreen />}
      {currentScreen === 'language' && <LanguageSelectScreen />}
      {currentScreen === 'role' && <RoleSelectScreen />}
      {currentScreen === 'home' && <ResidentHomeScreen />}
      {currentScreen === 'services' && <ServicesHubScreen />}
      {currentScreen === 'map' && <CommunityMapScreen />}
      {currentScreen === 'activity' && <ActivityScreen />}
      {currentScreen === 'service_detail' && <ServiceDetailScreen />}

      {/* Persistent Bottom Nav for primary resident tabs */}
      {currentScreen !== 'splash' &&
        currentScreen !== 'language' &&
        currentScreen !== 'role' && <BottomNav />}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <MobileFrame>
      <MainContent />
    </MobileFrame>
  );
};

export default App;
