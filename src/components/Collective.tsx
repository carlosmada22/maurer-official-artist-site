import React from 'react';
import Section from './ui/Section';
import { COLLECTIVE_DATA } from '../constants';

const Collective: React.FC = () => {
  return (
    <Section className="bg-white text-black py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-center">
            
            <div className="md:w-1/2 order-2 md:order-1">
                 <h2 className="text-5xl md:text-8xl font-[Oswald] uppercase leading-none mb-6">
                    The<br/>Scene
                 </h2>
                 {COLLECTIVE_DATA.map((item, idx) => (
                     <div key={idx} className="mb-8 border-l-4 border-black pl-6">
                         <h3 className="text-2xl font-bold uppercase mb-2">{item.name}</h3>
                         <p className="text-lg leading-relaxed font-medium text-neutral-700">
                             {item.description}
                         </p>
                     </div>
                 ))}
                 <p className="text-neutral-600">
                     MAURER is deeply embedded in the Berlin collective scene, organizing warehouse raves and intimate club nights that focus on the community aspect of techno culture.
                 </p>
            </div>

            <div className="md:w-1/2 order-1 md:order-2">
                <div className="grid grid-cols-2 gap-2">
                    <img src="https://picsum.photos/id/164/400/400" className="w-full h-auto grayscale" alt="Scene 1" />
                    <img src="https://picsum.photos/id/234/400/400" className="w-full h-auto grayscale mt-8" alt="Scene 2" />
                </div>
            </div>

        </div>
      </div>
    </Section>
  );
};

export default Collective;