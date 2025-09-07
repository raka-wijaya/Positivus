import React from 'react';
import { useNavigate } from 'react-router-dom';


const CaseStudies = () => {
  const navigate = useNavigate();

  const HandleCaseClick = () => {
    navigate('/case-details');
  }

  const caseStudies = [
    {
      description: 'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.',
      linkText: 'Learn more',
    },
    {
      description: 'For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.',
      linkText: 'Learn more',
    },
    {
      description: 'For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.',
      linkText: 'Learn more',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col space-y-10">
        <div className="flex flex-col md:flex-row p-3 gap-4 md:gap-9 items-start">
          <h1 className="font-khusus font-medium text-2xl md:text-4xl bg-[#B9FF66] rounded-md p-1">
            Case Studies
          </h1>
          <p className="font-khusus text-base sm:text-lg md:text-xl text-black leading-relaxed max-w-lg">
            Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies
          </p>
        </div>

        <div className="bg-[#191A23] w-full rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 lg:gap-16 items-start justify-items-center text-center md:text-left">
            {caseStudies.map((study, index) => (
              <React.Fragment key={index}>
                <div className="flex flex-col space-y-5 justify-start items-center md:items-start text-center md:text-left">
                  <p className="font-khusus text-base md:text-lg text-white max-w-xs">
                    {study.description}
                  </p>
                  <button onClick={HandleCaseClick}
                    className="flex gap-2 items-center text-[#B9FF66] text-lg font-khusus transition-colors duration-300 hover:text-white"
                    type="button"
                  >
                    <span>{study.linkText}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="size-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                      />
                    </svg>
                  </button>
                </div>
                {index < caseStudies.length - 1 && (
                  <div className="hidden md:block w-[1px] h-full bg-white opacity-25"></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudies;
