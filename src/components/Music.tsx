import React from 'react';
import { Play } from 'lucide-react';
import { PAST_RELEASES } from '../constants';
import Section from './ui/Section';

const Music: React.FC = () => {
  return (
    <Section id="music" className="bg-neutral-950">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-[Oswald] uppercase text-white mb-8 border-l-4 border-white pl-4">
          Latest Transmissions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="w-full aspect-video bg-neutral-900 border border-neutral-800 p-4 flex items-center justify-center relative overflow-hidden group">
              <img
                src="https://picsum.photos/id/39/800/450"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
                alt="SoundCloud cover"
              />
              <button className="relative z-10 w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform">
                <Play fill="currentColor" size={24} className="ml-1" />
              </button>
              <div className="absolute bottom-4 left-4 z-10">
                <p className="text-xs font-bold text-orange-500 uppercase tracking-wide">SoundCloud</p>
                <h4 className="text-xl font-bold text-white">Latest Mix 2025</h4>
              </div>
            </div>
            <iframe
              width="100%"
              height="166"
              scrolling="no"
              frameBorder="0"
              allow="autoplay"
              src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/293&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
              className="opacity-80 hover:opacity-100 transition-opacity"
              title="SoundCloud Player"
            ></iframe>
          </div>

          <div>
            <h3 className="text-xl text-neutral-400 uppercase tracking-widest mb-6">Recent Releases</h3>
            <ul className="space-y-4">
              {PAST_RELEASES.map((track, idx) => (
                <li
                  key={track.id}
                  className="flex items-center justify-between border-b border-neutral-800 pb-4 group hover:bg-white/5 p-2 transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <span className="text-neutral-500 text-sm font-mono">{String(idx + 1).padStart(2, '0')}</span>
                    <div>
                      <p className="text-white font-medium group-hover:text-red-500 transition-colors">{track.title}</p>
                      <p className="text-neutral-500 text-xs uppercase">{track.label}</p>
                    </div>
                  </div>
                  <span className="text-neutral-600 text-sm">{track.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Music;
