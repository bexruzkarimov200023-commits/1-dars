import React from 'react';
import ProductCard from '../components/ProductCard';
import { HiOutlineHeart } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const Favorite = ({ items, toggleFavorite, addToCart }) => {
  return (
    <div className="container mx-auto px-4 py-10 min-h-[70vh]">
      {/* Sarlavha qismi */}
      <div className="flex items-center gap-4 mb-10">
        <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-2xl">
          <HiOutlineHeart className="text-red-500 text-3xl" />
        </div>
        <div>
          <h1 className="text-3xl font-black dark:text-white uppercase tracking-tight">
            Sevimlilar
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Sizga yoqqan barcha mahsulotlar shu yerda
          </p>
        </div>
      </div>

      {/* Mahsulotlar ro'yxati yoki bo'sh holat */}
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-gray-50 dark:bg-gray-900/50 rounded-[40px] border-2 border-dashed border-gray-200 dark:border-gray-800">
          <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
            <HiOutlineHeart size={48} className="text-gray-300" />
          </div>
          <h2 className="text-xl font-bold dark:text-white mb-2">
            Hozircha sevimlilar yo'q
          </h2>
          <p className="text-gray-500 mb-8">
            Mahsulotlardagi yurakcha tugmasini bosib shu yerga qo'shishingiz mumkin
          </p>
          <Link 
            to="/" 
            className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition shadow-lg"
          >
            XARIDNI BOSHLASH
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {items.map((item) => (
            <ProductCard 
              key={item.id} 
              product={item} // MUHIM: Butun obyektni yuboramiz
              onAdd={() => addToCart(item)} 
              onFav={toggleFavorite} // App.jsx dan kelayotgan funksiya nomi
              isFavorite={true} // Bu sahifada hammasi yoqtirilgan bo'ladi
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorite;
