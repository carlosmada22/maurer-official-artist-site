import React from 'react';
import { Instagram, Music, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-top border-neutral-900 border-t">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-white font-[Oswald] text-2xl tracking-widest">MAURER</div>

        <div className="flex space-x-6">
          <a href="#" className="text-neutral-500 hover:text-white transition-colors" aria-label="Instagram">
            <Instagram size={20} />
          </a>
          <a href="#" className="text-neutral-500 hover:text-white transition-colors" aria-label="SoundCloud">
            <Music size={20} />
          </a>
          <a href="#" className="text-neutral-500 hover:text-white transition-colors" aria-label="Website">
            <Globe size={20} />
          </a>
        </div>

        <div className="text-neutral-600 text-xs uppercase tracking-widest">
          (c) {new Date().getFullYear()} Maurer Music. Berlin.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
