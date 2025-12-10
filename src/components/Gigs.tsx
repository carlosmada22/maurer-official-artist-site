import React from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { UPCOMING_GIGS } from '../constants';
import Section from './ui/Section';
import Button from './ui/Button';

const Gigs: React.FC = () => {
  return (
    <Section id="dates" className="bg-neutral-950">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row gap-12">
        <div className="md:w-1/3 space-y-8">
          <h2 className="text-5xl md:text-7xl font-[Oswald] text-white uppercase leading-none">
            Tour <br /> Dates
          </h2>
          <p className="text-neutral-400">Incoming transmissions across Europe.</p>

          <div className="w-full aspect-square bg-neutral-900 rounded-lg relative overflow-hidden border border-neutral-800">
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full animate-ping"></div>
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-red-500 rounded-full"></div>
            <div className="absolute top-[40%] left-[55%] w-1.5 h-1.5 bg-neutral-600 rounded-full"></div>
            <div className="absolute top-[60%] left-[45%] w-1.5 h-1.5 bg-neutral-600 rounded-full"></div>

            <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            <div className="absolute bottom-4 left-4 text-xs font-mono text-neutral-500">
              LAT: 52.5200 deg N
              <br />
              LON: 13.4050 deg E
            </div>
          </div>
        </div>

        <div className="md:w-2/3">
          <div className="divide-y divide-neutral-800 border-t border-neutral-800">
            {UPCOMING_GIGS.map((gig) => {
              const date = new Date(gig.date);
              const formattedDate = Number.isNaN(date.getTime())
                ? gig.date
                : date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

              return (
                <div
                  key={gig.id}
                  className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between hover:bg-neutral-900 transition-colors px-4 group"
                >
                  <div className="flex-1">
                    <div className="text-xs font-mono text-red-500 mb-1">{formattedDate}</div>
                    <h3 className="text-2xl font-[Oswald] text-white uppercase">{gig.venue}</h3>
                  </div>

                  <div className="flex items-center space-x-2 text-neutral-400 mt-2 sm:mt-0 sm:mr-8">
                    <MapPin size={16} />
                    <span className="uppercase text-sm tracking-wider">
                      {gig.city}, {gig.country}
                    </span>
                  </div>

                  <div className="mt-4 sm:mt-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    {gig.ticketLink ? (
                      <a href={gig.ticketLink} target="_blank" rel="noreferrer">
                        <Button variant="outline" className="px-4 py-2 text-xs">
                          Tickets <ArrowUpRight size={14} className="ml-2" />
                        </Button>
                      </a>
                    ) : (
                      <span className="text-neutral-600 text-xs uppercase tracking-widest">Details soon</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-8 text-center sm:text-left">
            <a
              href="#archive"
              className="text-neutral-500 hover:text-white uppercase text-sm tracking-widest border-b border-transparent hover:border-white transition-all pb-1"
            >
              View Archive
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Gigs;
