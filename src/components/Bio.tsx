import React from 'react';
import Section from './ui/Section';
import { BIO_TEXT } from '../constants';

const Bio: React.FC = () => {
  return (
    <Section id="bio" className="bg-neutral-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <div className="relative">
             <div className="absolute -inset-4 bg-neutral-800 rotate-3 z-0"></div>
             <img 
              src="https://picsum.photos/id/338/800/1000" 
              alt="DJ MAURER Portrait" 
              className="relative z-10 w-full h-auto grayscale contrast-125 brightness-90 shadow-2xl"
             />
             <div className="absolute bottom-4 left-4 z-20 bg-black/80 px-4 py-2 text-xs uppercase tracking-widest border border-white/20">
               Photo: Resident Advisor
             </div>
          </div>

          {/* Text */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-[Oswald] uppercase text-white leading-none">
              Raw Rhythm <br/>
              <span className="text-neutral-500">From the Roots.</span>
            </h2>
            <div className="w-24 h-1 bg-white"></div>
            
            <div className="space-y-6 text-neutral-300 font-light leading-relaxed text-lg">
              <p>{BIO_TEXT.paragraph1}</p>
              <p>{BIO_TEXT.paragraph2}</p>
              <p>{BIO_TEXT.paragraph3}</p>
            </div>

            <div className="flex space-x-4 pt-4">
              <span className="px-4 py-1 border border-neutral-700 rounded-full text-xs uppercase tracking-wide text-neutral-400">Hard Groove</span>
              <span className="px-4 py-1 border border-neutral-700 rounded-full text-xs uppercase tracking-wide text-neutral-400">Techno</span>
              <span className="px-4 py-1 border border-neutral-700 rounded-full text-xs uppercase tracking-wide text-neutral-400">Sampling</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Bio;