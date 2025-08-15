import React from 'react';
import { User } from '../../types';
import Button from '../Button';
import { SettingsIcon, GridIcon, VideoCameraIcon } from '../Icons';

interface ProfilePageProps {
  user: User;
  onLogout: () => void;
  isCurrentUser: boolean;
  onStartVideoCall?: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onLogout, isCurrentUser, onStartVideoCall }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <header className="flex items-start md:items-center p-4">
        <div className="w-1/4 flex justify-center">
          <img
            src={user.profilePictureUrl}
            alt={user.name}
            className="w-20 h-20 md:w-36 md:h-36 rounded-full object-cover"
          />
        </div>
        <div className="w-3/4 ml-4">
          <div className="flex flex-col md:flex-row md:items-center mb-4">
            <h2 className="text-2xl font-light">{user.username}</h2>
            <div className="flex items-center mt-2 md:mt-0 md:ml-4 space-x-2">
                {isCurrentUser ? (
                    <>
                        <Button variant="secondary" size="sm">Edit Profile</Button>
                        <button onClick={onLogout} className="p-2"><SettingsIcon /></button>
                    </>
                ) : (
                    <>
                        <Button variant="primary" size="sm">Follow</Button>
                        <Button variant="secondary" size="sm">Message</Button>
                        <Button onClick={onStartVideoCall} variant="secondary" size="sm" className="!p-2">
                            <VideoCameraIcon />
                        </Button>
                    </>
                )}
            </div>
          </div>
          <div className="hidden md:flex space-x-8 mb-4">
            <div><span className="font-semibold">{user.posts.length}</span> posts</div>
            <div><span className="font-semibold">{user.followers}</span> followers</div>
            <div><span className="font-semibold">{user.following}</span> following</div>
          </div>
          <div>
            <h1 className="font-semibold">{user.name}</h1>
            <p className="text-subtle text-sm">{user.role === 'WORKER' && user.skills ? user.skills[0] : ''}</p>
            <p className="text-sm mt-1">{user.bio}</p>
          </div>
        </div>
      </header>
      
      <div className="flex justify-around text-center p-2 border-y md:hidden">
          <div><span className="font-semibold block">{user.posts.length}</span><span className="text-subtle text-xs">posts</span></div>
          <div><span className="font-semibold block">{user.followers}</span><span className="text-subtle text-xs">followers</span></div>
          <div><span className="font-semibold block">{user.following}</span><span className="text-subtle text-xs">following</span></div>
      </div>

      <div className="border-t border-gray-200">
        <div className="flex justify-center border-b">
           <button className="p-3 border-t-2 border-on-surface flex items-center space-x-1">
                <GridIcon />
                <span className="uppercase text-xs font-semibold">Posts</span>
           </button>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {user.posts.map(post => (
            <div key={post.id} className="aspect-square bg-gray-100">
              <img src={post.imageUrl} alt={post.caption} className="w-full h-full object-cover" />
            </div>
          ))}
          {user.posts.length === 0 && (
            <div className="col-span-3 text-center p-10">
              <p className="text-subtle">No posts yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;