import React from 'react';
import Section from './ui/Section';
import Button from './ui/Button';

const Contact: React.FC = () => {
  return (
    <Section id="contact" className="bg-neutral-900">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-[Oswald] text-white uppercase mb-4">
            Booking & Contact
        </h2>
        <p className="text-neutral-400 mb-12 uppercase tracking-widest">
            For worldwide bookings, press, and remixes.
        </p>

        <form className="bg-black p-8 md:p-12 border border-neutral-800 space-y-6 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-xs uppercase text-neutral-500 mb-2">Name / Promoter</label>
                    <input type="text" className="w-full bg-neutral-900 border border-neutral-800 text-white p-3 focus:outline-none focus:border-red-500 transition-colors" />
                </div>
                <div>
                    <label className="block text-xs uppercase text-neutral-500 mb-2">Email Address</label>
                    <input type="email" className="w-full bg-neutral-900 border border-neutral-800 text-white p-3 focus:outline-none focus:border-red-500 transition-colors" />
                </div>
            </div>
            
            <div>
                <label className="block text-xs uppercase text-neutral-500 mb-2">Subject (Date/City/Venue)</label>
                <input type="text" className="w-full bg-neutral-900 border border-neutral-800 text-white p-3 focus:outline-none focus:border-red-500 transition-colors" />
            </div>

            <div>
                <label className="block text-xs uppercase text-neutral-500 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-neutral-900 border border-neutral-800 text-white p-3 focus:outline-none focus:border-red-500 transition-colors"></textarea>
            </div>

            <div className="text-right">
                <Button variant="primary" type="button">Send Request</Button>
            </div>
        </form>

        <div className="mt-12">
            <p className="text-neutral-500">Direct Contact:</p>
            <a href="mailto:booking@maurer-techno.com" className="text-xl text-white hover:text-red-500 transition-colors">booking@maurer-techno.com</a>
        </div>
      </div>
    </Section>
  );
};

export default Contact;