import React from 'react';
import { Section } from '../types';
import { SearchIcon, MessageIcon } from './Icons';

interface HeaderProps {
  section: Section;
  viewedUsername?: string;
}

const Header: React.FC<HeaderProps> = ({ section, viewedUsername }) => {
  const getTitle = () => {
    switch (section) {
      case Section.Store:
        return 'Store';
      case Section.Services:
        return 'Services';
      case Section.Profile:
        return viewedUsername || 'Profile';
      case Section.Chat:
        return 'Messages';
      default:
        return ''; // Social feed title is handled by the wordmark
    }
  };
  
  const isSocialFeed = section === Section.Social;

  return (
    <header className="bg-dark-surface sticky top-0 z-50 text-on-dark">
      <div className="container mx-auto px-4 h-14 flex justify-between items-center">
        {isSocialFeed ? (
          <h1 className="font-logo text-2xl font-bold tracking-wider text-on-dark">
            TaskTrail
          </h1>
        ) : (
          <h1 className="text-2xl font-bold">
            {getTitle()}
          </h1>
        )}
        <div className="flex items-center space-x-4">
          <button className="text-gray-300 hover:text-white transition-colors">
            <SearchIcon />
          </button>
          <button className="text-gray-300 hover:text-white transition-colors">
            <MessageIcon />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;