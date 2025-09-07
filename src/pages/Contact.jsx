import React, { useState } from 'react';
import Image from '../assets/image/Contact/Illustration.png'

const ContactUsSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    contactOption: 'say_hi',
  });

  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form data submitted:', formData);
    setSubmitMessage('Our server is not responding.');
    setTimeout(() => {
      setSubmitMessage('');
    }, 5000);

    setFormData({
      name: '',
      email: '',
      message: '',
      contactOption: 'say_hi',
    });
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col space-y-10 p-3">
        <div className="flex flex-col md:flex-row p-3 gap-4 md:gap-9 items-start">
          <h1 className="font-medium text-2xl md:text-4xl bg-[#B9FF66] rounded-md p-1">
            Contact Us
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-black leading-relaxed max-w-lg">
            Connect with Us: Let's Discuss Your <br className="hidden md:block" />
            Digital Marketing Needs
          </p>
        </div>

        <div className="relative w-full bg-[#F3F3F3] rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          <div className="flex flex-col space-y-8 md:space-y-12 w-full md:w-1/2">
            <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
              <section className="flex flex-col sm:flex-row gap-6 sm:gap-10">
                <label className="flex items-center gap-2 text-black">
                  <input
                    className="w-5 h-5 accent-[#191A23]"
                    type="radio"
                    name="contactOption"
                    value="say_hi"
                    checked={formData.contactOption === 'say_hi'}
                    onChange={handleChange}
                  />
                  <span className="text-lg">Say Hi</span>
                </label>
                <label className="flex items-center gap-2 text-black">
                  <input
                    className="w-5 h-5 accent-[#191A23]"
                    type="radio"
                    name="contactOption"
                    value="get_a_quote"
                    checked={formData.contactOption === 'get_a_quote'}
                    onChange={handleChange}
                  />
                  <span className="text-lg">Get a Quote</span>
                </label>
              </section>

              <section className="flex flex-col space-y-3">
                <label className="text-base font-semibold text-black">Name</label>
                <input
                  className="w-full h-14 rounded-xl p-4 bg-white"
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="name"
                  required
                />
              </section>

              <section className="flex flex-col space-y-3">
                <label className="text-base font-semibold text-black">Email*</label>
                <input
                  className="w-full h-14 rounded-xl p-4 bg-white"
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email"
                  required
                />
              </section>

              <section className="flex flex-col space-y-3">
                <label className="text-base font-semibold text-black">Message*</label>
                <textarea
                  className="w-full h-48 rounded-xl p-4 bg-white resize-none"
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="message"
                  required
                />
              </section>
              
              <button
                type="submit"
                className="w-full bg-[#191A23] text-white py-4 rounded-xl font-medium text-lg hover:bg-gray-800 transition-colors duration-300"
              >
                Send Message
              </button>
            </form>

            {submitMessage && (
              <div className="mt-4 p-4 rounded-xl text-center bg-red-500 text-white">
                {submitMessage}
              </div>
            )}
          </div>

          <div className="hidden md:flex justify-center md:w-1/2">
            <img 
              src= {Image}
              alt="Illustration of a person sending a message" 
              className="w-full max-w-sm rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUsSection;
