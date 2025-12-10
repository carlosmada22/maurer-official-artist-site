import React from 'react';
import Section from './ui/Section';

const VideoSection: React.FC = () => {
  return (
    <Section className="bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-[Oswald] uppercase text-white mb-2">Live Sessions</h2>
          <div className="w-16 h-1 bg-red-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group cursor-pointer">
            <div className="aspect-video bg-neutral-900 relative overflow-hidden border border-neutral-800">
              <img
                src="https://picsum.photos/id/336/800/450"
                alt="HOR Berlin set"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 border-2 border-white rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-white group-hover:text-black transition-all">
                  <span className="font-bold text-xl">PLAY</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-between items-start">
              <h3 className="text-white text-xl font-[Oswald]">HOR BERLIN</h3>
              <span className="text-neutral-500 text-sm">AUG 2023</span>
            </div>
          </div>

          <div className="group cursor-pointer">
            <div className="aspect-video bg-neutral-900 relative overflow-hidden border border-neutral-800">
              <img
                src="https://picsum.photos/id/449/800/450"
                alt="Club Ost"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 border-2 border-white rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-white group-hover:text-black transition-all">
                  <span className="font-bold text-xl">PLAY</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-between items-start">
              <h3 className="text-white text-xl font-[Oswald]">RSO CLOSING SET</h3>
              <span className="text-neutral-500 text-sm">DEC 2022</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default VideoSection;
