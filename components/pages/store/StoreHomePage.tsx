import React, { useState } from 'react';
import { EquipmentCategory } from '../../../types';
import { MOCK_EQUIPMENT, EQUIPMENT_CATEGORIES } from '../../../constants';
import ProductCard from '../../ProductCard';

const StoreHomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<EquipmentCategory | null>(null);

  const filteredEquipment = selectedCategory
    ? MOCK_EQUIPMENT.filter(item => item.category === selectedCategory)
    : MOCK_EQUIPMENT;
  
  const handleCategoryClick = (category: EquipmentCategory | null) => {
    setSelectedCategory(category);
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar for Filters */}
      <aside className="w-full md:w-1/4 lg:w-1/5">
        <div className="bg-surface p-4 rounded-lg shadow-sm border border-gray-200 sticky top-20">
            <h3 className="text-xl font-bold mb-4">Categories</h3>
            <ul className="space-y-2">
                <li>
                    <a
                        onClick={() => handleCategoryClick(null)}
                        className={`cursor-pointer block px-2 py-1 rounded hover:bg-gray-100 ${!selectedCategory ? 'font-bold text-primary' : 'text-on-surface'}`}
                    >
                        All
                    </a>
                </li>
                {EQUIPMENT_CATEGORIES.map(category => (
                    <li key={category}>
                         <a
                            onClick={() => handleCategoryClick(category)}
                            className={`cursor-pointer block px-2 py-1 rounded hover:bg-gray-100 ${selectedCategory === category ? 'font-bold text-primary' : 'text-on-surface'}`}
                        >
                            {category}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
      </aside>

      {/* Main Content for Products */}
      <main className="w-full md:w-3/4 lg:w-4/5">
        <h1 className="text-3xl font-extrabold mb-6">Equipment & Supplies Store</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredEquipment.map(equipment => (
            <ProductCard key={equipment.id} equipment={equipment} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default StoreHomePage;