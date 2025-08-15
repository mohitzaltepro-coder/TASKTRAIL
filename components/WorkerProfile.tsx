import React from 'react';
import { Worker } from '../types';
import StarRating from './StarRating';

interface WorkerProfileProps {
  worker: Worker;
}

const WorkerProfile: React.FC<WorkerProfileProps> = ({ worker }) => {
  return (
    <div className="bg-surface p-6 rounded-lg shadow-md border border-gray-200">
      <div className="flex items-center space-x-4 mb-6">
        <img
          src={`https://picsum.photos/seed/${worker.id}/100`}
          alt={worker.name}
          className="w-24 h-24 rounded-full object-cover"
        />
        <div>
          <div className="flex items-center">
            <h2 className="text-2xl font-semibold">{worker.name}</h2>
            <span className="ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-green-100 text-green-800">
              Verified
            </span>
          </div>
          <div className="flex items-center mt-1">
            <StarRating rating={worker.rating} />
            <span className="text-subtle ml-2">({worker.rating.toFixed(1)})</span>
          </div>
          <p className="text-subtle mt-1">{worker.location}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
            <h3 className="text-lg font-semibold border-b pb-2 mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
                {worker.skills.map(skill => (
                    <span key={skill} className="bg-gray-100 text-subtle text-sm font-medium px-3 py-1 rounded-full border border-gray-200">{skill}</span>
                ))}
            </div>
        </div>
        <div>
            <h3 className="text-lg font-semibold border-b pb-2 mb-3">Details</h3>
            <p className="text-on-surface"><strong>Hourly Rate:</strong> ${worker.hourlyRate.toFixed(2)}</p>
            <p className="text-on-surface"><strong>Availability:</strong> {worker.availability.join(', ')}</p>
        </div>
      </div>
    </div>
  );
};

export default WorkerProfile;
