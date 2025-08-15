import React from 'react';
import { MOCK_POSTS, MOCK_STORIES } from '../../../constants';
import PostCard from '../../social/PostCard';
import Story from '../../social/Story';
import { User } from '../../../types';

interface SocialFeedPageProps {
  onViewProfile: (user: User) => void;
}

const SocialFeedPage: React.FC<SocialFeedPageProps> = ({ onViewProfile }) => {
  return (
    <div className="max-w-2xl mx-auto">
      {/* Stories Section */}
      <div className="bg-surface border border-gray-200 rounded-lg mb-4">
        <div className="p-3 flex space-x-4 overflow-x-auto">
          {MOCK_STORIES.map(story => (
            <Story key={story.id} story={story} onViewProfile={onViewProfile} />
          ))}
        </div>
      </div>

      {/* Posts Feed Section */}
      <div className="space-y-4">
        {MOCK_POSTS.map(post => (
          <PostCard key={post.id} post={post} onViewProfile={onViewProfile} />
        ))}
      </div>
    </div>
  );
};

export default SocialFeedPage;