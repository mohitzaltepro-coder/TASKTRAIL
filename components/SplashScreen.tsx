import React from 'react';
import Logo from './Logo';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-dark-surface flex items-center justify-center z-50">
      <div className="animate-pulse">
        <Logo className="h-20 w-20" />
      </div>
    </div>
  );
};

export default SplashScreen;
