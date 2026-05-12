import React from 'react';
import { HiOutlineShoppingBag, HiOutlineHeart, HiHeart } from 'react-icons/hi';

const ProductCard = ({ product, onAdd, onFav, isFavorite }) => {
  
  // Agar product kelmasa, xato bermasligi uchun
  if (!product) return null;

  return (
    <div className="relative bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-4 hover:shadow-xl transition-all duration-300 group">
      
      {/* Yurakcha tugmasi */}
      <button 
        onClick={() => onFav(product)} 
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm shadow-sm hover:scale-110 active:scale-90 transition-all"
      >
        {isFavorite ? (
          <HiHeart size={22} className="text-red-500" />
        ) : (
          <HiOutlineHeart size={22} className="text-gray-400 hover:text-red-500" />
        )}
      </button>

      {/* Mahsulot rasmi */}
      <div className="h-40 flex items-center justify-center p-2 bg-gray-50 dark:bg-gray-300 rounded-xl overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="max-h-full object-contain group-hover:scale-110 transition duration-300" 
        />
      </div>

      {/* Mahsulot nomi */}
      <h3 className="text-sm font-medium mt-4 h-10 line-clamp-2 text-gray-800 dark:text-white">
        {product.name}
      </h3>

      {/* Narx va Savatga qo'shish */}
      <div className="flex items-center justify-between mt-4">
        <span className="font-bold text-gray-900 dark:text-white text-sm">
          {product.price?.toLocaleString()} so'm
        </span>
        <button 
          onClick={onAdd} 
          className="bg-green-600 text-white p-2.5 rounded-xl hover:scale-110 active:scale-95 transition shadow-md"
        >
          <HiOutlineShoppingBag size={20} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
