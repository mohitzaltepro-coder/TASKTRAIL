import React from 'react';
import { Post, User } from '../../types';
import { LikeIcon, CommentIcon, ShareIcon, MoreIcon } from '../Icons';
import { MOCK_USERS } from '../../constants';


interface PostCardProps {
  post: Post;
  onViewProfile: (user: User) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onViewProfile }) => {
  const handleProfileClick = () => {
    const user = MOCK_USERS.find(u => u.id === post.userId);
    if (user) {
        onViewProfile(user);
    }
  };

  return (
    <div className="bg-surface rounded-lg border border-gray-200">
      {/* Post Header */}
      <div className="flex items-center p-3">
        <button onClick={handleProfileClick}>
            <img
                src={post.userProfilePicture}
                alt={post.username}
                className="w-8 h-8 rounded-full object-cover"
            />
        </button>
        <button onClick={handleProfileClick} className="ml-3 font-semibold text-sm hover:underline">{post.username}</button>
        <button className="ml-auto">
            <MoreIcon />
        </button>
      </div>

      {/* Post Image */}
      <div>
        <img src={post.imageUrl} alt={post.caption} className="w-full object-cover" />
      </div>

      {/* Post Actions */}
      <div className="p-3">
        <div className="flex items-center space-x-4">
          <button className="hover:text-red-500 transition-colors"><LikeIcon /></button>
          <button className="hover:text-primary transition-colors"><CommentIcon /></button>
          <button className="hover:text-primary transition-colors"><ShareIcon /></button>
        </div>
        
        <p className="font-semibold text-sm mt-3">{post.likes} likes</p>
        
        <p className="text-sm mt-1">
          <button onClick={handleProfileClick} className="font-semibold">{post.username}</button>{' '}
          {post.caption}
        </p>
        
        <p className="text-xs text-subtle uppercase mt-2">{post.timestamp}</p>
      </div>
    </div>
  );
};

export default PostCard;