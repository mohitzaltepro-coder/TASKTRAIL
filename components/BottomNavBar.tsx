import React from 'react';
import { Section } from '../types';
import { HomeIcon, StoreIcon, ServicesIcon, ProfileIconNav } from './Icons';

interface BottomNavBarProps {
  activeSection: Section;
  setSection: (section: Section) => void;
}

const NavItem: React.FC<{
  section: Section;
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ section, isActive, onClick, children }) => {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${
        isActive ? 'text-primary' : 'text-gray-400 hover:text-gray-200'
      }`}
    >
      {children}
    </button>
  );
};

const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeSection, setSection }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-dark-surface border-t border-gray-700 flex justify-around items-center shadow-top z-50">
      <NavItem section={Section.Social} isActive={activeSection === Section.Social} onClick={() => setSection(Section.Social)}>
        <HomeIcon active={activeSection === Section.Social} />
      </NavItem>
      <NavItem section={Section.Store} isActive={activeSection === Section.Store} onClick={() => setSection(Section.Store)}>
        <StoreIcon active={activeSection === Section.Store} />
      </NavItem>
      <NavItem section={Section.Services} isActive={activeSection === Section.Services} onClick={() => setSection(Section.Services)}>
        <ServicesIcon active={activeSection === Section.Services} />
      </NavItem>
      <NavItem section={Section.Profile} isActive={activeSection === Section.Profile} onClick={() => setSection(Section.Profile)}>
        <ProfileIconNav active={activeSection === Section.Profile} />
      </NavItem>
    </nav>
  );
};

export default BottomNavBar;