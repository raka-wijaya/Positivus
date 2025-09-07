import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa'; 
import { useNavigate } from 'react-router-dom';

import Icon from '../assets/image/Icon.png'; 
import Positivus from '../assets/image/Positivus.svg';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigate = useNavigate();

  const HandleNavigation = () => { 
    navigate('/request');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white container mx-auto py-6 px-4 md:py-6 md:px-4"> 
      <div className="flex justify-between items-center">
        <div className="flex flex-row items-center gap-3">
          <img src={Icon} alt="Icon" className="h-8 md:h-10" />
          <img src={Positivus} alt="Positivus Logo" className="h-6 md:h-8" />
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-black text-2xl"
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className="hidden lg:flex flex-row items-center gap-5">
          <ul className="flex gap-10">
            <li className="font-khusus text-lg text-black hover:text-gray-700 transition-colors">
              <a href="/about">About us</a>
            </li>
            <li className="font-khusus text-lg text-black hover:text-gray-700 transition-colors">
              <a href="/services">Services</a>
            </li>
            <li className="font-khusus text-lg text-black hover:text-gray-700 transition-colors">
              <a href="/use-cases">Use Cases</a>
            </li>
            <li className="font-khusus text-lg text-black hover:text-gray-700 transition-colors">
              <a href="/pricing">Pricing</a>
            </li>
            <li className="font-khusus text-lg text-black hover:text-gray-700 transition-colors">
              <a href="/blog">Blog</a>
            </li>
          </ul>
          <button onClick={HandleNavigation}
            className="bg-white border border-[#191A23] w-[200px] h-[50px] rounded-full text-black text-lg font-khusus hover:bg-gray-100 transition-colors"
            type="button"
          >
            Request a quote
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="absolute top-20 left-0 right-0 bg-white shadow-lg lg:hidden z-50 py-6 px-4 rounded-b-xl animate-fade-in-down">
          <ul className="flex flex-col gap-6 items-center">
            <li className="font-khusus text-xl text-black py-2">
              <a href="/about" onClick={() => setIsMenuOpen(false)}>About us</a>
            </li>
            <li className="font-khusus text-xl text-black py-2">
              <a href="/services" onClick={() => setIsMenuOpen(false)}>Services</a>
            </li>
            <li className="font-khusus text-xl text-black py-2">
              <a href="/use-cases" onClick={() => setIsMenuOpen(false)}>Use Cases</a>
            </li>
            <li className="font-khusus text-xl text-black py-2">
              <a href="/pricing" onClick={() => setIsMenuOpen(false)}>Pricing</a>
            </li>
            <li className="font-khusus text-xl text-black py-2">
              <a href="/blog" onClick={() => setIsMenuOpen(false)}>Blog</a>
            </li>
            <li className="w-full mt-4">
              <button
                className="bg-white border border-[#191A23] w-full py-3 rounded-full text-black text-lg font-khusus hover:bg-gray-100 transition-colors"
                type="button"
                onClick={() => {
                HandleNavigation();
                setIsMenuOpen(false);
                }}
              >
                Request a quote
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;