import React, { useState, useCallback, useEffect } from 'react';
import { Section, User, UserRole, SocialPage } from './types';
import Header from './components/Header';
import LoginPage from './components/pages/LoginPage';
import RegisterPage from './components/pages/RegisterPage';
import ProfilePage from './components/pages/ProfilePage';
import SocialFeedPage from './components/pages/social/SocialFeedPage';
import StoreHomePage from './components/pages/store/StoreHomePage';
import ServiceFinderPage from './components/pages/services/ServiceFinderPage';
import BottomNavBar from './components/BottomNavBar';
import VideoCallPage from './components/pages/VideoCallPage';
import SplashScreen from './components/SplashScreen';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState<Section>(Section.Social);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [viewedUser, setViewedUser] = useState<User | null>(null);
  const [isCalling, setIsCalling] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Show splash screen for 2 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleNavigate = useCallback((section: Section) => {
    if (section === Section.Profile) {
      setViewedUser(null); // Clicking profile tab always goes to current user's profile
    }
    setActiveSection(section);
    window.scrollTo(0, 0);
  }, []);

  const handleViewProfile = useCallback((userToView: User) => {
    setViewedUser(userToView);
    setActiveSection(Section.Profile);
    window.scrollTo(0, 0);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    handleNavigate(Section.Social);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setViewedUser(null);
    setIsCalling(false);
    handleNavigate(Section.Social);
  };
  
  const handleRegister = (user: User) => {
    // In a real app, this would add the user to the user list
    setCurrentUser(user);
    handleNavigate(Section.Social);
  };
  
  const handleStartCall = () => {
    if (viewedUser) {
      setIsCalling(true);
    }
  };
    
  const handleEndCall = () => {
      setIsCalling(false);
  };

  if (isLoading) {
    return <SplashScreen />;
  }

  if (!currentUser) {
    return isLogin ? 
      <LoginPage onLogin={handleLogin} onSwitchToRegister={() => setIsLogin(false)} /> : 
      <RegisterPage onRegister={handleRegister} onSwitchToLogin={() => setIsLogin(true)} />;
  }

  if (isCalling && viewedUser) {
    return <VideoCallPage userToCall={viewedUser} onEndCall={handleEndCall} />;
  }

  const renderPage = () => {
    switch (activeSection) {
      case Section.Social:
        return <SocialFeedPage onViewProfile={handleViewProfile} />;
      case Section.Store:
        return <StoreHomePage />;
      case Section.Services:
        return <ServiceFinderPage onViewProfile={handleViewProfile} />;
      case Section.Profile:
        const profileUser = viewedUser || currentUser;
        return <ProfilePage 
                  user={profileUser} 
                  onLogout={handleLogout} 
                  isCurrentUser={!viewedUser || viewedUser.id === currentUser.id}
                  onStartVideoCall={handleStartCall}
                />;
      default:
        return <SocialFeedPage onViewProfile={handleViewProfile} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans pb-16">
      <Header section={activeSection} viewedUsername={viewedUser?.username} />
      <main className="flex-grow container mx-auto px-4 py-4">
        {renderPage()}
      </main>
      <BottomNavBar activeSection={activeSection} setSection={handleNavigate} />
    </div>
  );
};

export default App;
