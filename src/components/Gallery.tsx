import React from 'react';
import Section from './ui/Section';

const PHOTOS = [
  'https://picsum.photos/id/117/800/600',
  'https://picsum.photos/id/158/600/800',
  'https://picsum.photos/id/249/800/600',
  'https://picsum.photos/id/342/800/600',
  'https://picsum.photos/id/452/600/800',
  'https://picsum.photos/id/453/800/600',
];

const Gallery: React.FC = () => {
  return (
    <Section id="gallery" className="bg-black">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12">
          <h2 className="text-5xl md:text-8xl font-[Oswald] uppercase text-white tracking-tighter opacity-90">
            Visuals
          </h2>
          <p className="text-neutral-500 uppercase tracking-widest text-sm mb-2">Live / Backstage / Crowd</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PHOTOS.map((url, i) => (
            <div
              key={url}
              className={`group relative overflow-hidden bg-neutral-900 ${i === 1 || i === 4 ? 'row-span-2' : ''}`}
            >
              <div className="absolute inset-0 bg-red-900/0 group-hover:bg-red-900/20 transition-colors duration-500 z-10 pointer-events-none"></div>
              <img
                src={url}
                alt={`Gallery item ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale hover:grayscale-0"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Gallery;
