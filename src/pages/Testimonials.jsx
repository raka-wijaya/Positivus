import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from '../assets/image/Testimoni/pexels-danxavier-1239291.jpg'
import Image1 from '../assets/image/Testimoni/pexels-olly-774909.jpg'
import Image2 from '../assets/image/Testimoni/pexels-simon-robben-55958-614810.jpg'

const testimonialsData = [
  {
    quote: "Working with them was a game-changer for our business. Their digital marketing strategies helped us reach a wider audience and significantly boosted our online presence.",
    name: 'John Smith',
    title: 'Marketing Director at XYZ Corp',
    imageUrl: Image,
  },
  {
    quote: "I was impressed by the creativity and expertise of the team. They delivered outstanding results that exceeded our expectations. Highly recommend their services!",
    name: 'Jane Doe',
    title: 'CEO of Company ABC',
    imageUrl: Image1,
  },
  {
    quote: "The team's professionalism and attention to detail are second to none. They took the time to understand our goals and created a custom plan that delivered measurable success.",
    name: 'Michael Brown',
    title: 'Founder of Tech Solutions',
    imageUrl: Image2,
  },
];

const TestimonialSection = () => {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const handleNext = () => {
    setCurrentTestimonialIndex((prevIndex) =>
      prevIndex === testimonialsData.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrev = () => {
    setCurrentTestimonialIndex((prevIndex) =>
      prevIndex === 0 ? testimonialsData.length - 1 : prevIndex - 1
    );
  };

  const currentTestimonial = testimonialsData[currentTestimonialIndex];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col space-y-10 p-3">

        <div className="flex flex-col md:flex-row p-3 gap-4 md:gap-9 items-start">
          <h1 className="font-khusus font-medium text-2xl md:text-4xl bg-[#B9FF66] rounded-md p-1">
            Testimonials
          </h1>
          <p className="font-khusus text-base sm:text-lg md:text-xl text-black leading-relaxed max-w-lg">
            Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services
          </p>
        </div>

        <div className="relative w-full bg-[#191A23] rounded-3xl p-8 md:p-16 flex flex-col justify-center items-center">
          <div className="bg-white rounded-3xl p-8 flex flex-col items-center text-center max-w-lg mb-8 md:mb-16">
            <p className="font-khusus text-lg text-black leading-relaxed mb-4">
              "{currentTestimonial.quote}"
            </p>
            <div className="flex items-center space-x-4">
              <img
                src={currentTestimonial.imageUrl}
                alt={`${currentTestimonial.name} profile picture`}
                className="rounded-full border-2 border-black w-16 h-16 object-cover"
              />
              <div className="flex flex-col items-start">
                <h3 className="font-khusus font-medium text-lg text-black">{currentTestimonial.name}</h3>
                <p className="font-khusus text-sm text-gray-600">{currentTestimonial.title}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between w-full max-w-sm items-center space-y-4 md:space-y-0">
            <button
              onClick={handlePrev}
              className="bg-[#191A23] w-12 h-12 rounded-full text-white flex justify-center items-center transition-colors duration-300 hover:bg-gray-800"
              type="button"
            >
              <ChevronLeft size={24} color="#B9FF66" />
            </button>

            <div className="flex space-x-2">
              {testimonialsData.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-opacity duration-300 ${
                    index === currentTestimonialIndex ? 'bg-[#B9FF66] opacity-100' : 'bg-[#B9FF66] opacity-50'
                  }`}
                ></div>
              ))}
            </div>

            <button
              onClick={handleNext}
              className="bg-[#191A23] w-12 h-12 rounded-full text-white flex justify-center items-center transition-colors duration-300 hover:bg-gray-800"
              type="button"
            >
              <ChevronRight size={24} color="#B9FF66" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSection;
