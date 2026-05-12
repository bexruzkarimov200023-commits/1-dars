import React from 'react';
import { HiOutlineTrash, HiPlus, HiMinus } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const Cart = ({ cartItems, updateQty, removeItem }) => {
  // Savatdagi barcha mahsulotlarning umumiy summasini hisoblash
  const totalAmount = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  return (
    <div className="container mx-auto px-4 py-10 min-h-[70vh]">
      <h1 className="text-3xl font-black mb-10 dark:text-white">Savat</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-500 mb-6">Savatingiz hozircha bo'sh 😕</p>
          <Link to="/" className="bg-green-600 text-white px-8 py-3 rounded-full font-bold">
            Xaridni boshlash
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Mahsulotlar ro'yxati */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between bg-white dark:bg-gray-900 p-6 rounded-[24px] shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-contain bg-gray-50 rounded-xl p-2" />
                  <div>
                    <h3 className="font-bold text-gray-800 dark:text-white">{item.name}</h3>
                    <p className="text-green-600 font-bold">{item.price.toLocaleString()} so'm</p>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  {/* + va - Tugmalari */}
                  <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-full p-1 border dark:border-gray-700">
                    <button 
                      onClick={() => updateQty(item.id, 'minus')}
                      className="w-8 h-8 flex items-center justify-center bg-white dark:bg-gray-700 rounded-full shadow-sm hover:bg-gray-50 active:scale-90 transition"
                    >
                      <HiMinus size={16} className="text-gray-600 dark:text-white" />
                    </button>
                    
                    <span className="px-4 font-black dark:text-white w-10 text-center">
                      {item.qty}
                    </span>

                    <button 
                      onClick={() => updateQty(item.id, 'plus')}
                      className="w-8 h-8 flex items-center justify-center bg-white dark:bg-gray-700 rounded-full shadow-sm hover:bg-gray-50 active:scale-90 transition"
                    >
                      <HiPlus size={16} className="text-gray-600 dark:text-white" />
                    </button>
                  </div>

                  {/* O'chirish tugmasi */}
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-600 font-bold text-sm flex items-center gap-1 transition"
                  >
                    <HiOutlineTrash size={20} />
                    <span className="hidden md:inline text-[13px]">O'chirish</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Umumiy hisob-kitob qismi */}
          <div className="bg-white dark:bg-gray-900 p-8 rounded-[32px] shadow-lg border border-gray-100 dark:border-gray-800 h-fit sticky top-24">
            <h3 className="text-xl font-black mb-6 dark:text-white border-b pb-4 dark:border-gray-800">Buyurtma tafsiloti</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-500 dark:text-gray-400">
                <span>Mahsulotlar soni:</span>
                <span className="font-bold text-gray-800 dark:text-white">{cartItems.length} ta</span>
              </div>
              <div className="flex justify-between text-xl">
                <span className="font-bold dark:text-white">Jami summa:</span>
                <span className="font-black text-green-600">{totalAmount.toLocaleString()} so'm</span>
              </div>
            </div>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-black shadow-lg shadow-green-100 dark:shadow-none transition-all active:scale-95">
              To'lovga o'tish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
