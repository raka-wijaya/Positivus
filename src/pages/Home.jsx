import React from 'react';
import Illustration from '../assets/image/Home/Illustration.svg';
import CompanyLogos from './CompanyLogo';
import ServiceSection from './Service/Service';
import CtaSection from './CtaSection';
import CaseStudies from './Case';
import Working from './Working';
import TeamSection from './TeamSection';
import TestimonialSection from './Testimonials';
import ContactSection from './Contact';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();

  const HandleConsultationClick = () => {
    navigate('/book');
  };

  return (
    <>
    <div className="container mx-auto py-20 px-4 md:py-28 md:px-4">
      <div className="flex flex-col md:flex-row justify-between items-center gap-12 md:gap-24">
        <div className="flex flex-col items-center text-center md:items-start md:text-left space-y-8">
          <h1 className="font-khusus font-medium text-4xl sm:text-5xl md:text-6xl text-black leading-tight">
            Navigating the <br className="hidden sm:inline" /> digital landscape <br className="hidden sm:inline" /> for success
          </h1>
          <p className="font-khusus text-base sm:text-lg md:text-xl text-black leading-relaxed max-w-lg">
            Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
          </p>
          <button onClick={HandleConsultationClick}
            className="bg-[#191A23] w-full md:w-[264px] h-[68px] rounded-full text-white text-xl font-khusus hover:bg-gray-800 transition-colors duration-300"
            type="button"
          >
            Book a consultation
          </button>
        </div>
        <div className="flex-shrink-0">
          <img src={Illustration} alt="Digital Marketing Illustration" className="hidden md:flex w-full max-w-md md:max-w-none md:w-[500px] h-auto" />
        </div>
      </div>
    </div>
    <CompanyLogos />
    <ServiceSection /> 
    <CtaSection />
    <CaseStudies />
    <Working /> 
    <TeamSection /> 
    <TestimonialSection />
    <ContactSection />
    </>
  );
};

export default HeroSection;