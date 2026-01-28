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
import { SocialFeed } from '@/components/SocialFeed';
import { CreatePostScreen } from '@/components/CreatePostScreen';
import { GroupPlannerScreen } from '@/components/GroupPlannerScreen';
import { FamilyTreeScreen } from '@/components/FamilyTreeScreen';

type Screen = 'home' | 'search' | 'bookings' | 'rewards' | 'profile' | 'temple-detail' | 'booking-flow' | 'social' | 'create-post' | 'group-planner' | 'family-tree';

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

  const handleCreatePost = () => {
    setCurrentScreen('create-post');
  };

  const handlePostComplete = () => {
    setCurrentScreen('social');
    setActiveTab('social');
  };

  const handleOpenGroupPlanner = () => {
    setCurrentScreen('group-planner');
  };

  const handleOpenFamilyTree = () => {
    setCurrentScreen('family-tree');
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

  if (currentScreen === 'create-post') {
    return (
      <CreatePostScreen 
        onBack={() => setCurrentScreen('social')}
        onPost={handlePostComplete}
      />
    );
  }

  if (currentScreen === 'group-planner') {
    return (
      <GroupPlannerScreen 
        onBack={() => {
          setCurrentScreen(activeTab as Screen);
        }}
      />
    );
  }

  if (currentScreen === 'family-tree') {
    return (
      <FamilyTreeScreen 
        onBack={() => {
          setCurrentScreen('profile');
          setActiveTab('profile');
        }}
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
          <HomeScreen 
            onSelectTemple={handleSelectTemple} 
            onOpenGroupPlanner={handleOpenGroupPlanner}
          />
        )}
        {activeTab === 'search' && (
          <ExploreScreen onSelectTemple={handleSelectTemple} />
        )}
        {activeTab === 'social' && (
          <SocialFeed onCreatePost={handleCreatePost} />
        )}
        {activeTab === 'bookings' && <BookingsScreen />}
        {activeTab === 'rewards' && <RewardsScreen />}
        {activeTab === 'profile' && (
          <ProfileScreen 
            onOpenFamilyTree={handleOpenFamilyTree}
            onOpenGroupPlanner={handleOpenGroupPlanner}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
};

export default Index;
