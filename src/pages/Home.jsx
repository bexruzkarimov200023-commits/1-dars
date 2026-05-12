import React, { useState } from 'react';
import { allProducts } from '../data';
import ProductCard from '../components/ProductCard';
import CategoryMenu from '../components/CategoryMenu';

// Swiper komponentlari va stillari
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Home = ({ addToCart, toggleFavorite, favorites }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  // Carousel uchun ma'lumotlar
  const banners = [
    {
      id: 1,
      title: "Yangi hafta - Yangi chegirmalar!",
      subtitle: "Haftalik aksiya",
      bg: "bg-green-600"
    },
    {
      id: 2,
      title: "Sut mahsulotlariga -20% chegirma",
      subtitle: "Maxsus taklif",
      bg: "bg-blue-600"
    },
    {
      id: 3,
      title: "Sarhal mevalar har kuni!",
      subtitle: "Makro Fresh",
      bg: "bg-orange-500"
    }
  ];

  const filteredProducts = activeCategory === 'All' 
    ? allProducts 
    : allProducts.filter(p => p.category === activeCategory);

  return (
    <main className="container mx-auto px-4 py-8">
      {/* --- CAROUSEL BOSHLANISHI --- */}
      <Swiper
        spaceBetween={20}
        centeredSlides={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="rounded-[32px] mb-10 shadow-2xl overflow-hidden"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div className={`relative w-full h-[250px] md:h-[400px] ${banner.bg} dark:bg-black transition-all duration-500`}>
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
              <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-16 z-10">
                <span className="text-white/80 text-xs md:text-sm font-bold mb-2 uppercase tracking-widest">
                  {banner.subtitle}
                </span>
                <h1 className="text-white text-3xl md:text-5xl font-black leading-tight mb-6 uppercase">
                  {banner.title}
                </h1>
                <button className="bg-white text-black hover:bg-gray-100 w-fit px-8 py-3 rounded-full font-bold shadow-lg transition-transform hover:scale-105 active:scale-95">
                  Xarid qilish
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {/* --- CAROUSEL TUGASHI --- */}

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-1/4">
          <CategoryMenu activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        </aside>

        <div className="w-full lg:w-3/4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold dark:text-white transition-colors">
              {activeCategory === 'All' ? 'Ommabop mahsulotlar' : activeCategory}
            </h2>
            <span className="text-green-600 font-medium cursor-pointer hover:underline">
              Hammasini ko'rish ({filteredProducts.length})
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAdd={() => addToCart(product)} 
                onFav={toggleFavorite} 
                isFavorite={favorites.some(f => f.id === product.id)} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Reklama qismi */}
      <div className="mt-16 p-8 bg-gray-100 dark:bg-gray-900 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-6 transition-colors">
        <div>
          <h3 className="text-xl font-bold dark:text-white">Makro ilovasini yuklab oling</h3>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Barcha aksiyalar va chegirmalar telefoningizda!</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-black text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition">App Store</button>
          <button className="bg-black text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition">Google Play</button>
        </div>
      </div>
    </main>
  );
};

export default Home;
