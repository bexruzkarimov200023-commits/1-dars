import React from 'react'; 
import { useLocation } from 'react-router-dom'; 
import { allProducts } from '../data'; 
import ProductCard from '../components/ProductCard';

const SearchResults = ({ addToCart, toggleFavorite, favorites }) => { 
  // URL'dan qidiruv so'zini olish
  const query = new URLSearchParams(useLocation().search).get('q')?.toLowerCase() || ""; 

  // Qidiruv so'zi bo'yicha mahsulotlarni filtrlash
  const filtered = allProducts.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.category.toLowerCase().includes(query)
  ); 

  return ( 
    <div className="container mx-auto px-4 py-10 min-h-[60vh]"> 
      <h2 className="text-2xl font-bold mb-8 dark:text-white transition-colors"> 
        Qidiruv natijalari: <span className="text-green-600">"{query}"</span> 
        <span className="text-gray-400 text-lg ml-4">({filtered.length} ta mahsulot)</span>
      </h2> 

      {filtered.length > 0 ? ( 
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6"> 
          {filtered.map(p => (
            <ProductCard 
              key={p.id} 
              product={p} // Butun ob'ektni yuboramiz
              onAdd={() => addToCart(p)} 
              onFav={toggleFavorite} // Sevimlilarga qo'shish funksiyasi
              isFavorite={favorites.some(f => f.id === p.id)} // Sevimlilarda bor-yo'qligini tekshirish
            />
          ))} 
        </div> 
      ) : ( 
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="text-6xl mb-4">😕</div>
          <h3 className="text-2xl font-bold dark:text-white">Hech narsa topilmadi</h3>
          <p className="text-gray-500 mt-2">Boshqa so'z bilan qidirib ko'ring yoki kategoriyalardan foydalaning.</p>
        </div> 
      )} 
    </div> 
  ); 
}; 

export default SearchResults;
