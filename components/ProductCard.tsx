import React from 'react';
import { Equipment } from '../types';
import Button from './Button';
import StarRating from './StarRating';

interface ProductCardProps {
  equipment: Equipment;
}

const ProductCard: React.FC<ProductCardProps> = ({ equipment }) => {
  return (
    <div className="bg-surface rounded-lg shadow-md border border-gray-200 flex flex-col justify-between overflow-hidden transition-shadow hover:shadow-lg">
        <div className="p-4 bg-white flex-shrink-0">
             <img 
                src={equipment.image} 
                alt={equipment.name}
                className="w-full h-48 object-contain"
            />
        </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-base font-medium text-on-surface hover:text-link-hover cursor-pointer line-clamp-2 flex-grow">
          {equipment.name}
        </h3>
        <div className="flex items-center mt-2">
          <StarRating rating={equipment.rating} />
          <span className="ml-2 text-sm text-link hover:underline cursor-pointer">
            {equipment.reviewCount}
          </span>
        </div>
        <div className="mt-2">
            <span className="text-sm align-top">$</span>
            <span className="text-2xl font-bold text-on-surface">{Math.floor(equipment.price)}</span>
            <span className="text-sm align-top">{equipment.price.toFixed(2).split('.')[1]}</span>
        </div>
        <Button className="w-full mt-4" size="sm" variant="primary">
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
