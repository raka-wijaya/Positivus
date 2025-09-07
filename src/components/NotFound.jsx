import React from 'react';
import { Link } from 'react-router-dom'; 

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center bg-gray-100 py-20 px-4 md:py-28 md:px-4">
      <div className="bg-white p-10 rounded-xl shadow-lg max-w-md w-full">
        <h1 className="text-7xl font-bold text-red-600">404</h1>
        <h2 className="text-3xl font-semibold text-gray-800 mt-2 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Sorry, the page you're looking for doesn't exist. You may have mistyped the address, or the page has moved.
        </p>
        
        {/* Tombol kembali ke halaman utama, opsional */}
        <Link 
          to="/" 
          className="inline-block bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out hover:bg-blue-700"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;