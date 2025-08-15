import React from 'react';
import { ServiceCategory } from '../types';

interface ServiceCardProps {
  category: ServiceCategory;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ category }) => {
  return (
    <div className="bg-surface p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center cursor-pointer">
      {category.icon}
      <h3 className="mt-4 text-xl font-semibold text-on-surface">{category.name}</h3>
    </div>
  );
};

export default ServiceCard;