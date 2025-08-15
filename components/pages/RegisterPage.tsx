import React, { useState } from 'react';
import { User, UserRole } from '../../types';
import Button from '../Button';
import Logo from '../Logo';

interface RegisterPageProps {
  onRegister: (user: User) => void;
  onSwitchToLogin: () => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onRegister, onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.Customer);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mockUser: User =
      role === UserRole.Worker
        ? {
            id: 'worker-456', name, email, phone: '987-654-3210',
            role: UserRole.Worker, skills: ['New Worker'], hourlyRate: 50,
            location: 'Anytown, USA', availability: ['Weekdays'], rating: 0,
            username: name.toLowerCase().replace(' ', '_'), profilePictureUrl: 'https://picsum.photos/seed/newuser/100',
            bio: 'A new skilled worker on TaskTrail!', followers: 0, following: 0, posts: [],
          }
        : {
            id: 'customer-789', name, email, phone: '987-654-3210',
            role: UserRole.Customer, savedAddresses: [], bookingHistory: [],
            username: name.toLowerCase().replace(' ', '_'), profilePictureUrl: 'https://picsum.photos/seed/newuser/100',
            bio: 'A new customer on TaskTrail!', followers: 0, following: 0, posts: [],
          };
    onRegister(mockUser);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="max-w-md w-full bg-surface p-8 rounded-lg shadow-md border border-border">
        <div className="flex justify-center mb-4">
          <Logo className="h-16" />
        </div>
        <h2 className="text-xl font-bold text-center text-on-surface mb-6">Create an Account</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-subtle">I am a...</label>
            <div className="mt-2 flex border border-gray-300 rounded-lg overflow-hidden">
              <button type="button" onClick={() => setRole(UserRole.Customer)} className={`flex-1 px-4 py-2 text-sm font-medium focus:outline-none transition-colors ${role === UserRole.Customer ? 'bg-gray-200 shadow-inner' : 'bg-white hover:bg-gray-50'}`}>
                Customer
              </button>
              <div className="border-l border-gray-300"></div>
              <button type="button" onClick={() => setRole(UserRole.Worker)} className={`flex-1 px-4 py-2 text-sm font-medium focus:outline-none transition-colors ${role === UserRole.Worker ? 'bg-gray-200 shadow-inner' : 'bg-white hover:bg-gray-50'}`}>
                Worker
              </button>
            </div>
          </div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-subtle">Full Name</label>
            <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary sm:text-sm" placeholder="John Doe"/>
          </div>
          <div>
            <label htmlFor="email-reg" className="block text-sm font-medium text-subtle">Email</label>
            <input id="email-reg" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary sm:text-sm" placeholder="you@example.com"/>
          </div>
          <div>
            <label htmlFor="password-reg" className="block text-sm font-medium text-subtle">Password</label>
            <input id="password-reg" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary sm:text-sm" placeholder="••••••••"/>
          </div>
          <Button type="submit" className="w-full" variant="primary" size="md">
            Create Account
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-subtle">
          Already have an account?{' '}
          <button
            onClick={onSwitchToLogin}
            className="font-medium text-link hover:underline"
          >
            Log in
          </button>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
