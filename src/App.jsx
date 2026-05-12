import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Cart from './pages/Cart';
import SearchResults from './pages/SearchResults';
import Favorite from './pages/Fovorite';
import Login from './pages/Login';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

  const addToCart = (product) => {
    setCartItems((prev) => {
      const isExist = prev.find((item) => item.id === product.id);
      if (isExist) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, action) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          if (action === 'plus') return { ...item, qty: item.qty + 1 };
          if (action === 'minus' && item.qty > 1) return { ...item, qty: item.qty - 1 };
        }
        return item;
      })
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      const isFav = prev.find((item) => item.id === product.id);
      if (isFav) return prev.filter((item) => item.id !== product.id);
      return [...prev, product];
    });
  };

  const totalQty = cartItems.reduce((acc, item) => acc + item.qty, 0);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-500 flex flex-col font-sans">
        <Navbar
          cartCount={totalQty}
          favCount={favorites.length}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
        <div className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={<Home addToCart={addToCart} toggleFavorite={toggleFavorite} favorites={favorites} />}
            />
            <Route
              path="/cart"
              element={<Cart cartItems={cartItems} updateQty={updateQty} removeItem={removeItem} />}
            />
            <Route
              path="/search"
              element={<SearchResults addToCart={addToCart} toggleFavorite={toggleFavorite} favorites={favorites} />}
            />
            <Route
              path="/favorite"
              element={<Favorite items={favorites} toggleFavorite={toggleFavorite} addToCart={addToCart} />}
            />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
