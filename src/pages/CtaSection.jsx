import React from 'react';
import Image from '../assets/image/CtaSection/Illustration (5).svg'
import { useNavigate } from 'react-router-dom';

const CtaSection = () => {
  const navigate = useNavigate();

  const HandleProposalClick = () => {
    navigate('/proposal');
  }
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-[#F3F3F3] rounded-2xl w-full p-8 md:p-12 lg:p-16 flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 md:space-x-12">
        <div className="flex flex-col space-y-6 md:space-y-10 text-center md:text-left">
          <h1 className="font-khusus font-medium text-2xl md:text-3xl lg:text-4xl text-black">
            Let’s make things happen
          </h1>
          <p className="font-khusus font-medium text-base md:text-lg text-gray-700 max-w-lg">
            Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
          </p>
          <button onClick={HandleProposalClick}
            className="bg-[#191A23] w-full md:w-auto h-16 rounded-xl text-white text-lg md:text-xl font-khusus px-8 transition-colors duration-300 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            type="button"
          >
            Get your free proposal
          </button>
        </div>
        <div className="w-full max-w-sm md:w-auto">
          <img
            src={Image}
            className="w-full h-auto hidden md:flex"
            alt="Illustration of a person ready to make things happen"
          />
        </div>
      </div>
    </div>
  );
};

export default CtaSection;
