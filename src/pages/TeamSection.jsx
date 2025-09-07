import React, { useState } from 'react';
import { Linkedin } from 'lucide-react';
import Team from '../assets/image/Team/Picture.png';
import Team1 from '../assets/image/Team/Picture (1).png';
import Team2 from '../assets/image/Team/Picture (2).png';
import Team3 from '../assets/image/Team/Picture (3).png';
import Team4 from '../assets/image/Team/Picture (4).png';
import Team5 from '../assets/image/Team/Picture (5).png';


const teamMembers = [
  {
    name: 'John Smith',
    title: 'CEO and Founder',
    bio: '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy.',
    imageUrl: Team,
    linkedinUrl: 'https://www.linkedin.com/login',
  },
  {
    name: 'Jane Doe',
    title: 'Director of Operations',
    bio: '7+ years of experience in project management and team leadership. Strong organizational and communication skills.',
    imageUrl: Team1,
    linkedinUrl: 'https://www.linkedin.com/login',
  },
  {
    name: 'Michael Brown',
    title: 'Senior SEO Specialist',
    bio: '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization.',
    imageUrl: Team2,
    linkedinUrl: 'https://www.linkedin.com/login',
  },
  {
    name: 'Emily Johnson',
    title: 'PPC Manager',
    bio: '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis.',
    imageUrl: Team3,
    linkedinUrl: 'https://www.linkedin.com/login',
  },
  {
    name: 'Brian Williams',
    title: 'Social Media Specialist',
    bio: '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement.',
    imageUrl: Team4,
    linkedinUrl: 'https://www.linkedin.com/login',
  },
  {
    name: 'Sarah Kim',
    title: 'Content Creator',
    bio: '2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries.',
    imageUrl: Team5,
    linkedinUrl: 'https://www.linkedin.com/login',
  },
];

const INITIAL_DISPLAY_COUNT = 3;

const TeamSection = () => {
  const [showAllMembers, setShowAllMembers] = useState(false);

  const visibleMembers = showAllMembers ? teamMembers : teamMembers.slice(0, INITIAL_DISPLAY_COUNT);

  const handleToggleMembers = () => {
    setShowAllMembers(!showAllMembers);
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col space-y-10">
        <div className="flex flex-col md:flex-row p-3 gap-4 md:gap-9 items-start">
          <h1 className="font-khusus font-medium text-2xl md:text-4xl bg-[#B9FF66] rounded-md p-1">
            Team
          </h1>
          <p className="font-khusus text-base sm:text-lg md:text-xl text-black leading-relaxed max-w-lg">
            Meet the skilled and experienced team behind our successful digital marketing strategies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleMembers.map((member, index) => (
            <div
              key={index}
              className="border border-b-4 border-[#191A23] rounded-3xl bg-white shadow-lg p-8 transform transition-transform duration-300 hover:scale-105"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex flex-row gap-4 items-center">
                  <img
                    src={member.imageUrl}
                    width="105.65px"
                    height="102.82"
                    alt={`${member.name} profile picture`}
                    className="rounded-full border-4 border-black"
                  />
                  <div className="flex flex-col">
                    <h4 className="font-khusus font-medium text-lg md:text-xl text-black">
                      {member.name}
                    </h4>
                    <p className="font-khusus text-sm text-gray-600">
                      {member.title}
                    </p>
                  </div>
                </div>
                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-110"
                  aria-label={`LinkedIn profile for ${member.name}`}
                >
                  <Linkedin color="#B9FF66" size={16} />
                </a>
              </div>
              <hr className="border-black mb-6" />
              <p className="font-khusus text-sm md:text-lg text-black">
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        {teamMembers.length > INITIAL_DISPLAY_COUNT && (
          <div className="flex justify-center items-center mt-8">
            <button
              className="bg-[#191A23] w-full md:w-[269px] h-16 rounded-xl text-white text-xl font-khusus transition-colors duration-300 hover:bg-gray-800"
              type="button"
              onClick={handleToggleMembers}
            >
              {showAllMembers ? 'Show Less' : 'View All Teams'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamSection;