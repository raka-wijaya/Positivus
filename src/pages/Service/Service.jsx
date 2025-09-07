import React from 'react';
import ServiceCard from './ServiceCard';
import Illustration1 from '../../assets/image/Serviceimg/Illustration (1).svg';
import Illustration2 from '../../assets/image/Serviceimg/tokyo-selecting-a-value-in-the-browser-window 1.svg';
import Illustration3 from '../../assets/image/Serviceimg/Illustration (2).svg';
import Illustration4 from '../../assets/image/Serviceimg/tokyo-sending-messages-from-one-place-to-another 1.svg';
import Illustration5 from '../../assets/image/Serviceimg/Illustration (3).svg';
import Illustration6 from '../../assets/image/Serviceimg/Illustration (4).svg';

const ServicesSection = () => {
  const services = [
    {
      title1: 'Search engine',
      title2: 'optimization',
      bgColor: 'bg-[#F3F3F3]',
      titleBgColor: 'bg-[#B9FF66]',
      textColor: 'text-black',
      illustration: Illustration1,
    },
    {
      title1: 'Pay-per-click',
      title2: 'advertising',
      bgColor: 'bg-[#B9FF66]',
      titleBgColor: 'bg-white',
      textColor: 'text-black',
      illustration: Illustration2,
    },
    {
      title1: 'Social Media',
      title2: 'Marketing',
      bgColor: 'bg-[#191A23]',
      titleBgColor: 'bg-white',
      textColor: 'text-white',
      illustration: Illustration3,
    },
    {
      title1: 'Email',
      title2: 'Marketing',
      bgColor: 'bg-[#F3F3F3]',
      titleBgColor: 'bg-[#B9FF66]',
      textColor: 'text-black',
      illustration: Illustration4,
    },
    {
      title1: 'Content',
      title2: 'Creation',
      bgColor: 'bg-[#B9FF66]',
      titleBgColor: 'bg-white',
      textColor: 'text-black',
      illustration: Illustration5,
    },
    {
      title1: 'Analytics and',
      title2: 'Tracking',
      bgColor: 'bg-[#191A23]',
      titleBgColor: 'bg-[#B9FF66]',
      textColor: 'text-white',
      illustration: Illustration6,
    },
  ];

  return (
    <div className="container mx-auto py-16 px-4">
      <div className="flex flex-col space-y-10">
        <div className="flex flex-col md:flex-row p-3 gap-4 md:gap-9">
          <h2 className="font-khusus font-medium text-4xl text-black bg-[#B9FF66] rounded-md p-1">
            Services
          </h2>
          <p className="font-khusus text-base sm:text-lg md:text-xl text-black leading-relaxed max-w-lg">
            At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
          </p>
        </div>

        {/* Bagian kartu layanan */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-3">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              service={service}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;