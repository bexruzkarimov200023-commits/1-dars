import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HiOutlineSearch,
  HiOutlineUser,
  HiOutlineShoppingBag,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineHeart,
} from 'react-icons/hi';

const Navbar = ({ cartCount, favCount, darkMode, setDarkMode }) => {
  const [val, setVal] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (val.trim()) navigate(`/search?q=${val}`);
  };

  return (
    <nav className="sticky top-0 z-50 w-full transition-all">
      <div className="bg-white dark:bg-gray-900 shadow-md py-4 transition-colors duration-300">
        <div className="container mx-auto px-4 flex items-center gap-4 lg:gap-8">

          <Link to="/" className="flex-shrink-0">
            <h1 className="text-3xl font-bold text-green-600 dark:text-green-500">Makro</h1>
          </Link>

          <form onSubmit={handleSearch} className="flex-1 relative">
            <input
              type="text"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              placeholder="Mahsulotlarni izlash..."
              className="w-full bg-gray-100 dark:bg-gray-800 dark:text-white border-2 border-transparent focus:border-green-600 focus:bg-white dark:focus:bg-gray-700 rounded-full py-2.5 px-6 pl-12 outline-none transition-all"
            />
            <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-xl" />
          </form>

          <div className="flex items-center gap-2 md:gap-5">

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all shadow-sm"
            >
              {darkMode ? <HiOutlineSun size={24} /> : <HiOutlineMoon size={24} />}
            </button>

            <Link to="/favorite" className="flex flex-col items-center text-gray-600 dark:text-gray-300 hover:text-green-600 transition relative">
              <HiOutlineHeart size={24} className={favCount > 0 ? 'text-red-500' : ''} />
              <span className="text-[10px] font-bold hidden md:block uppercase">Sevimlilar</span>
              {favCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-900">
                  {favCount}
                </span>
              )}
            </Link>

            <Link to="/login" className="flex flex-col items-center text-gray-600 dark:text-gray-300 hover:text-green-600 transition">
              <HiOutlineUser size={24} />
              <span className="text-[10px] font-bold hidden md:block">PROFIL</span>
            </Link>

            <Link to="/cart" className="flex flex-col items-center text-gray-600 dark:text-gray-300 hover:text-green-600 transition relative">
              <HiOutlineShoppingBag size={24} />
              <span className="text-[10px] font-bold hidden md:block">SAVAT</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-900">
                  {cartCount}
                </span>
              )}
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
