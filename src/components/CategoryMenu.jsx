import React from 'react';

// Kategoriyalar ro'yxati (filtrlash uchun qulay qilib)
const categories = [
  { id: "All", name: "Barchasi", icon: "📦" },
  { id: "Aksiyalar", name: "Aksiyalar", icon: "🔥" },
  { id: "Mevalar", name: "Mevalar va sabzavotlar", icon: "🍎" },
  { id: "Sut", name: "Sut mahsulotlari", icon: "🥛" },
  { id: "Go'sht", name: "Go'sht va kolbasalar", icon: "🥩" },
  { id: "Non", name: "Non mahsulotlari", icon: "🍞" },
  { id: "Ichimliklar", name: "Ichimliklar", icon: "🥤" }
];

const CategoryMenu = ({ activeCategory, setActiveCategory }) => {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm sticky top-24">
      {/* Katalog sarlavhasi */}
      <div className="bg-green-600 p-4 text-white font-bold flex items-center gap-2">
        Katalog
      </div>
      
      <ul>
        {categories.map((item) => (
          <li 
            key={item.id} 
            onClick={() => setActiveCategory(item.id)} // Bosilganda kategoriya o'zgaradi
            className={`p-3 border-b border-gray-50 dark:border-gray-800 cursor-pointer transition text-sm font-medium flex items-center gap-3
              ${activeCategory === item.id 
                ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400 border-r-4 border-r-green-600' 
                : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
          >
            <span className="text-lg">{item.icon}</span>
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryMenu;
