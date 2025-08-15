import React, { useState } from 'react';
import { User, UserRole } from '../../types';
import Button from '../Button';
import Logo from '../Logo';

interface LoginPageProps {
  onLogin: (user: User) => void;
  onSwitchToRegister: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login logic
    const mockUser: User = {
      id: 'user-1', name: 'Maria Garcia', email: 'maria@example.com', phone: '111-222-3333',
      role: UserRole.Worker, skills: ['Master Electrician', 'Panel Upgrades'], hourlyRate: 75,
      location: 'Miami, FL', availability: ['Weekdays'], rating: 4.9,
      username: 'maria_g', profilePictureUrl: `https://picsum.photos/seed/user-1/100`,
      bio: 'Master Electrician with 15 years of experience.💡', followers: 1258, following: 342, posts: [],
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="max-w-md w-full bg-surface p-8 rounded-lg shadow-md border border-border">
        <div className="flex justify-center mb-4">
          <Logo className="h-16" />
        </div>
        <h2 className="text-xl font-bold text-center text-on-surface mb-6">Welcome Back!</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-subtle">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary sm:text-sm"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-subtle">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary sm:text-sm"
              placeholder="••••••••"
            />
          </div>
          <Button type="submit" className="w-full" variant="primary" size="md">
            Log In
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-subtle">
          Don't have an account?{' '}
          <button
            onClick={onSwitchToRegister}
            className="font-medium text-link hover:underline"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
