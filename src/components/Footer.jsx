import React, { useState } from 'react';
import { Linkedin, Facebook, Twitter } from 'lucide-react';
import Icon from '../assets/image/Icon (1).png'
import Positivus from '../assets/image/Positivus.png'

const Footer = () => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    console.log(`Email untuk langganan: ${email}`);

    setMessage('Our server is not responding.');

    setTimeout(() => {
      setMessage('');
    }, 3000);

    e.target.reset(); 
  };

  return (
    <footer className="mt-16">
      <div className="bg-[#191A23] w-full rounded-t-3xl p-8 md:p-10 lg:p-16">
        <div className="flex flex-col space-y-10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
            <div className="flex flex-row gap-3 items-center">
              <img
                src={Icon}
                width="29px"
                height="29px"
                alt="Positivus Logo Icon"
              />
              <img
                src={Positivus}
                width="139px"
                height="23px"
                alt="Positivus Logo Text"
              />
            </div>
            <ul className="flex gap-4 md:gap-10 text-white flex-wrap justify-center">
              <li className="text-lg underline hover:no-underline transition-all">
                <a href="/about">About Us</a>
              </li>
              <li className="text-lg underline hover:no-underline transition-all">
                <a href="/services">Services</a>
              </li>
              <li className="text-lg underline hover:no-underline transition-all">
                <a href="/use-cases">Use Cases</a>
              </li>
              <li className="text-lg underline hover:no-underline transition-all">
                <a href="/pricing">Pricing</a>
              </li>
              <li className="text-lg underline hover:no-underline transition-all">
                <a href="/blog">Blog</a>
              </li>
            </ul>
            <div className="flex flex-row gap-4">
              <a href="https://www.linkedin.com/login" className="bg-white w-7 h-7 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors" aria-label="LinkedIn">
                <Linkedin size={16} color="#000000" />
              </a>
              <a href="https://www.facebook.com/login/" className="bg-white w-7 h-7 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors" aria-label="Facebook">
                <Facebook size={16} color="#000000" />
              </a>
              <a href="https://x.com/i/flow/login" className="bg-white w-7 h-7 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors" aria-label="Twitter">
                <Twitter size={16} color="#000000" />
              </a>
            </div>
          </div>
          <hr className="border-white opacity-20" />

          <div className="flex flex-col md:flex-row justify-between items-center space-y-10 md:space-y-0">
            <div className="flex flex-col space-y-5 text-center md:text-left">
              <h2 className="font-medium text-xl bg-[#B9FF66] text-[#191A23] rounded-lg px-2 py-1 inline-block self-center md:self-start">
                Contact us:
              </h2>
              <p className="text-lg text-white">
                Email: info@positivus.com
              </p>
              <p className="text-lg text-white">
                Phone: 555-567-8901
              </p>
              <p className="text-lg text-white">
                Address: 1234 Main St <br />
                Moonstone City, Stardust State 12345
              </p>
            </div>
            <div className="bg-[#292A32] w-full md:w-[634px] rounded-2xl p-6 md:p-10">
              <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 justify-center items-center">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  className="bg-[#292A32] placeholder:text-white border border-white rounded-xl w-full md:w-[285px] h-14 px-4 text-white focus:outline-none focus:ring-2 focus:ring-white"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#B9FF66] w-full md:w-[249px] h-14 rounded-xl text-black font-medium text-xl transition-colors duration-300 hover:bg-[#8FFF20]"
                >
                  Subscribe to news
                </button>
              </form>
              {message && (
                <p className="mt-4 text-center text-red-400 font-medium">
                  {message}
                </p>
              )}
            </div>
          </div>

          <hr className="border-white opacity-20" />

          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-4 md:space-y-0">
            <p className="text-xl text-white">
              © 2023 Positivus. All Rights Reserved.
            </p>
            <a href="/privacy" className="text-lg text-white underline hover:no-underline transition-all">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
