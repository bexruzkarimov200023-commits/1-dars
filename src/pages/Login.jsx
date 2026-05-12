import React, { useState } from 'react';
import { HiOutlinePhone, HiOutlineLockClosed, HiOutlineArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const Login = () => {
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Tizimga kirish so'rovi yuborildi!");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-gray-50 dark:bg-gray-950 transition-colors">
      <div className="max-w-md w-full bg-white dark:bg-gray-900 rounded-[32px] shadow-xl p-8 md:p-10 border border-gray-100 dark:border-gray-800">
        
        {/* Sarlavha */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-green-600 mb-2">MAKRO</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Xush kelibsiz! Shaxsiy kabinetingizga kiring.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Telefon raqam kiritish */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Telefon raqam</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold border-r pr-3 dark:border-gray-700">
                +998
              </span>
              <input 
                type="tel" 
                maxLength="9"
                placeholder="90 123 45 67"
                className="w-full pl-20 pr-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-green-500 dark:text-white rounded-2xl outline-none transition-all font-bold tracking-widest"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Parol kiritish */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Parol</label>
            <div className="relative">
              <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-green-500 dark:text-white rounded-2xl outline-none transition-all"
                required
              />
            </div>
          </div>

          {/* Eslab qolish va parolni tiklash */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer dark:text-gray-400">
              <input type="checkbox" className="w-4 h-4 accent-green-600" />
              Eslab qolish
            </label>
            <a href="#" className="text-green-600 font-bold hover:underline">Parolni unutdingizmi?</a>
          </div>

          {/* Kirish tugmasi */}
          <button 
            type="submit" 
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-bold shadow-lg shadow-green-200 dark:shadow-none flex items-center justify-center gap-2 transition-all transform active:scale-95"
          >
            Kirish <HiOutlineArrowRight size={20} />
          </button>
        </form>

        {/* Ro'yxatdan o'tish */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Akkountingiz yo'qmi? 
            <Link to="/register" className="text-green-600 font-bold ml-2 hover:underline">Ro'yxatdan o'ting</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
  