import React from 'react';
import { Story as StoryType, User } from '../../types';
import { MOCK_USERS } from '../../constants';

interface StoryProps {
  story: StoryType;
  onViewProfile: (user: User) => void;
}

const Story: React.FC<StoryProps> = ({ story, onViewProfile }) => {
  const handleProfileClick = () => {
    const user = MOCK_USERS.find(u => u.id === story.userId);
    if (user) {
        onViewProfile(user);
    }
  };

  return (
    <button onClick={handleProfileClick} className="flex-shrink-0 text-center group w-20">
      <div className="relative">
        <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-br from-yellow-400 via-red-500 to-purple-600 mx-auto">
          <div className="bg-white p-0.5 rounded-full">
            <img
              src={story.userProfilePicture}
              alt={story.username}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>
      </div>
      <p className="mt-1 text-xs font-medium text-on-surface truncate">{story.username}</p>
    </button>
  );
};

export default Story;