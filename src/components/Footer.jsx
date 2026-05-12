import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 py-10 mt-20 transition-colors">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Makro</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          © {new Date().getFullYear()} Makro Online Supermarket. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
