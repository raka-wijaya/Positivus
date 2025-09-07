import React from 'react';

const ServiceCard = ({ service }) => {
  const { title1, title2, bgColor, titleBgColor, textColor, illustration } = service;

  return (
    <div
      className={`border-b-4 border border-[#191A23] rounded-3xl p-6 md:p-10 ${bgColor}`}
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div className="flex flex-col space-y-8 md:space-y-28 mb-4 md:mb-0">
          <div className="flex flex-col">
            <h3
              className={`font-khusus font-medium text-3xl text-black flex items-center w-fit h-10 ${titleBgColor} rounded-lg p-1`}
            >
              {title1}
            </h3>
            <h3
              className={`font-khusus font-medium text-3xl text-black flex items-center w-fit h-10 ${titleBgColor} rounded-lg p-1 mt-2`}
            >
              {title2}
            </h3>
          </div>
          <div className="flex flex-row items-center gap-3">
            <button
              className={`w-10 h-10 flex items-center justify-center rounded-full text-white text-base font-bold ${bgColor === 'bg-[#191A23]' ? 'bg-white' : 'bg-[#191A23]'}`}
              type="button"
            >
              <svg
                className="size-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                style={{ color: bgColor === 'bg-[#191A23]' ? '#191A23' : '#b9ff66' }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </button>
            <h1 className={`font-khusus text-xl ${textColor}`}>Learn more</h1>
          </div>
        </div>
        <div className="w-full md:w-1/2 flex justify-center items-center mt-6 md:mt-0">
          <img src={illustration} alt={`Illustration for ${title1} ${title2}`} className="w-full h-auto max-w-[200px]" />
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;