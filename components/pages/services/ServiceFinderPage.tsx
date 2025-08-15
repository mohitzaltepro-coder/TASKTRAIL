import React, { useState } from 'react';
import { MOCK_WORKERS } from '../../../constants';
import WorkerCard from '../../WorkerCard';
import { User } from '../../../types';

interface ServiceFinderPageProps {
  onViewProfile: (user: User) => void;
}

const ServiceFinderPage: React.FC<ServiceFinderPageProps> = ({ onViewProfile }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const allSkills = Array.from(new Set(MOCK_WORKERS.flatMap(w => w.skills)));

  const filteredWorkers = MOCK_WORKERS.filter(worker => {
    return worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           worker.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar for Filters */}
      <aside className="w-full md:w-1/4 lg:w-1/5">
        <div className="bg-surface p-4 rounded-lg shadow-sm border border-gray-200 sticky top-20">
            <h3 className="text-xl font-bold mb-4">Find a Pro</h3>
            <div className="space-y-4">
                <div>
                    <label htmlFor="search-worker" className="block text-sm font-medium text-subtle">Search by name or skill</label>
                    <input
                        id="search-worker"
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary sm:text-sm"
                        placeholder="e.g., John Doe or Plumbing"
                    />
                </div>
                 <div>
                    <h4 className="text-md font-semibold mb-2">Popular Skills</h4>
                    <ul className="space-y-1 max-h-60 overflow-y-auto">
                        {allSkills.slice(0, 10).map(skill => (
                            <li key={skill}>
                                <label className="flex items-center space-x-2 text-subtle hover:text-on-surface cursor-pointer">
                                    <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                                    <span>{skill}</span>
                                </label>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Content for Worker Listings */}
      <main className="w-full md:w-3/4 lg:w-4/5">
        <h1 className="text-3xl font-extrabold mb-6">Hire Skilled Professionals</h1>
        {filteredWorkers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorkers.map(worker => (
                <WorkerCard key={worker.id} worker={worker} onViewProfile={onViewProfile} />
            ))}
            </div>
        ) : (
            <div className="text-center py-12 bg-surface rounded-lg shadow-md border">
                <h3 className="text-xl font-semibold">No Professionals Found</h3>
                <p className="text-subtle mt-2">Try adjusting your search terms or filters.</p>
            </div>
        )}
      </main>
    </div>
  );
};

export default ServiceFinderPage;