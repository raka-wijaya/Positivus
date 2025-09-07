import React, { useState } from 'react';

const WorkingProcess = () => {
  const [expandedStep, setExpandedStep] = useState(1);

  const toggleStep = (stepNumber) => {
    setExpandedStep(expandedStep === stepNumber ? null : stepNumber);
  };

  const steps = [
    {
      number: '01',
      title: 'Consultation',
      description: 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
    {
      number: '02',
      title: 'Research and Strategy Development',
      description: 'We conduct a thorough analysis of your industry, competitors, and target audience to develop a customized digital marketing strategy. This includes identifying key opportunities and creating a roadmap for success.',
    },
    {
      number: '03',
      title: 'Implementation',
      description: 'Our team of experts will execute the strategy, creating and deploying campaigns across various channels, including social media, email, and search engines. We ensure every step is aligned with your business goals.',
    },
    {
      number: '04',
      title: 'Monitoring and Optimization',
      description: 'We continuously monitor the performance of your campaigns, analyzing data and making real-time adjustments to ensure maximum return on investment. Our goal is to consistently improve results.',
    },
    {
      number: '05',
      title: 'Reporting and Communication',
      description: 'We provide regular, detailed reports on campaign performance, along with clear and concise communication. You will always be informed of your progress and results, with full transparency.',
    },
    {
      number: '06',
      title: 'Continual Improvement',
      description: 'Our partnership doesn’t end after a single campaign. We are committed to a process of continual improvement, using insights from past results to refine our strategies and drive long-term growth for your business.',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col space-y-10">
        <div className="flex flex-col md:flex-row p-3 gap-4 md:gap-9 items-start">
          <h1 className="font-khusus font-medium text-2xl md:text-4xl bg-[#B9FF66] rounded-md p-1">
            Our Working Process
          </h1>
          <p className="font-khusus text-base sm:text-lg md:text-xl text-black leading-relaxed max-w-lg">
            Step-by-Step Guide to Achieving Your Business Goals
          </p>
        </div>

        <div className="flex flex-col space-y-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className={`w-full rounded-3xl border-b-4 border border-[#191A23] transition-all duration-300 ease-in-out overflow-hidden
                ${expandedStep === parseInt(step.number) ? 'bg-[#B9FF66]' : 'bg-white'}
              `}
            >
              <div className="flex flex-col p-8 md:p-11">
                <div className="flex justify-between items-center">
                  <div className="flex flex-row gap-4 md:gap-6 items-center">
                    <h1 className="font-khusus font-medium text-4xl sm:text-5xl md:text-6xl text-black">
                      {step.number}
                    </h1>
                    <h2 className="font-khusus font-medium text-lg sm:text-xl md:text-3xl text-black">
                      {step.title}
                    </h2>
                  </div>
                  <button
                    className={`bg-white w-10 h-10 md:w-14 md:h-14 rounded-full border border-black text-black flex items-center justify-center transition-transform duration-300 ease-in-out transform
                      ${expandedStep === parseInt(step.number) ? 'rotate-180' : ''}
                    `}
                    type="button"
                    onClick={() => toggleStep(parseInt(step.number))}
                  >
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
                        d={expandedStep === parseInt(step.number) ? 'M5 12h14' : 'M12 4.5v15m7.5-7.5h-15'}
                      />
                    </svg>
                  </button>
                </div>
                {expandedStep === parseInt(step.number) && (
                  <div className="mt-8 md:mt-10">
                    <hr className="border-black mb-4 md:mb-6" />
                    <p className="font-khusus text-sm sm:text-base md:text-lg text-black">
                      {step.description}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkingProcess;
