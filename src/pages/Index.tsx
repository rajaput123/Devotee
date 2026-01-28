import { useState } from 'react';
import { Temple, Seva } from '@/types/temple';
import { Header } from '@/components/Header';
import { BottomNav } from '@/components/BottomNav';
import { HomeScreen } from '@/components/HomeScreen';
import { ExploreScreen } from '@/components/ExploreScreen';
import { TempleDetail } from '@/components/TempleDetail';
import { BookingFlow } from '@/components/BookingFlow';
import { BookingsScreen } from '@/components/BookingsScreen';
import { RewardsScreen } from '@/components/RewardsScreen';
import { ProfileScreen } from '@/components/ProfileScreen';

type Screen = 'home' | 'search' | 'bookings' | 'rewards' | 'profile' | 'temple-detail' | 'booking-flow';

const Index = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedTemple, setSelectedTemple] = useState<Temple | null>(null);
  const [selectedSeva, setSelectedSeva] = useState<Seva | null>(null);

  const handleSelectTemple = (temple: Temple) => {
    setSelectedTemple(temple);
    setCurrentScreen('temple-detail');
  };

  const handleBookSeva = (seva: Seva) => {
    setSelectedSeva(seva);
    setCurrentScreen('booking-flow');
  };

  const handleBack = () => {
    if (currentScreen === 'booking-flow') {
      setCurrentScreen('temple-detail');
      setSelectedSeva(null);
    } else if (currentScreen === 'temple-detail') {
      setCurrentScreen(activeTab as Screen);
      setSelectedTemple(null);
    }
  };

  const handleBookingComplete = () => {
    setCurrentScreen('home');
    setActiveTab('home');
    setSelectedTemple(null);
    setSelectedSeva(null);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentScreen(tab as Screen);
    setSelectedTemple(null);
    setSelectedSeva(null);
  };

  // Render full-screen flows without nav
  if (currentScreen === 'temple-detail' && selectedTemple) {
    return (
      <TempleDetail 
        temple={selectedTemple} 
        onBack={handleBack}
        onBookSeva={handleBookSeva}
      />
    );
  }

  if (currentScreen === 'booking-flow' && selectedTemple && selectedSeva) {
    return (
      <BookingFlow 
        temple={selectedTemple}
        seva={selectedSeva}
        onBack={handleBack}
        onComplete={handleBookingComplete}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Show header only on home */}
      {activeTab === 'home' && <Header />}

      {/* Main Content */}
      <main>
        {activeTab === 'home' && (
          <HomeScreen onSelectTemple={handleSelectTemple} />
        )}
        {activeTab === 'search' && (
          <ExploreScreen onSelectTemple={handleSelectTemple} />
        )}
        {activeTab === 'bookings' && <BookingsScreen />}
        {activeTab === 'rewards' && <RewardsScreen />}
        {activeTab === 'profile' && <ProfileScreen />}
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
};

export default Index;
