import React from 'react';
import CompanyLogo1 from '../assets/image/Company/Company logo.svg';
import CompanyLogo2 from '../assets/image/Company/Company logo (1).svg';
import CompanyLogo3 from '../assets/image/Company/Company logo (2).svg';
import CompanyLogo4 from '../assets/image/Company/Company logo (3).svg';
import CompanyLogo5 from '../assets/image/Company/Company logo (4).svg';
import CompanyLogo6 from '../assets/image/Company/Company logo (5).svg';

const CompanyLogos = () => {
  const logos = [
    { src: CompanyLogo1, alt: 'Company Logo 1' },
    { src: CompanyLogo2, alt: 'Company Logo 2' },
    { src: CompanyLogo3, alt: 'Company Logo 3' },
    { src: CompanyLogo4, alt: 'Company Logo 4' },
    { src: CompanyLogo5, alt: 'Company Logo 5' },
    { src: CompanyLogo6, alt: 'Company Logo 6' },
  ];

  return (
    <div className="py-10 px-4 md:px-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 items-center justify-items-center">
        {logos.map((logo, index) => (
          <img
            key={index}
            src={logo.src}
            alt={logo.alt}
            className="w-24 sm:w-32 lg:w-full h-auto max-h-16"
          />
        ))}
      </div>
    </div>
  );
};

export default CompanyLogos;