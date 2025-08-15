import React from 'react';
import { Worker } from '../types';
import Button from './Button';
import StarRating from './StarRating';

interface WorkerCardProps {
  worker: Worker;
  onViewProfile: (worker: Worker) => void;
}

const WorkerCard: React.FC<WorkerCardProps> = ({ worker, onViewProfile }) => {
  return (
    <div className="bg-surface rounded-lg shadow-md border border-gray-200 flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      <div className="p-4 flex items-center space-x-4 border-b">
        <img
          src={worker.profilePictureUrl}
          alt={worker.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <h3 className="text-lg font-bold text-on-surface">{worker.name}</h3>
          <p className="text-sm text-link">{worker.skills[0]}</p>
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center">
            <StarRating rating={worker.rating} />
            <span className="ml-2 text-sm text-subtle">
                {worker.rating.toFixed(1)}
            </span>
        </div>
        <p className="text-xs text-subtle mt-2">{worker.location}</p>
        
        <div className="mt-4 pt-4 border-t flex-grow flex flex-col justify-end">
            <div className="text-right mb-4">
                <span className="text-xl font-bold text-on-surface">${worker.hourlyRate.toFixed(2)}</span>
                <span className="text-sm text-subtle">/hr</span>
            </div>
            <Button onClick={() => onViewProfile(worker)} className="w-full" size="sm" variant="secondary">
                View Profile
            </Button>
        </div>
      </div>
    </div>
  );
};

export default WorkerCard;