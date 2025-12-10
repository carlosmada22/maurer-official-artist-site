import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Bio from './components/Bio';
import Music from './components/Music';
import Gallery from './components/Gallery';
import VideoSection from './components/VideoSection';
import Gigs from './components/Gigs';
import Collective from './components/Collective';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-white selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Bio />
        <Music />
        <Gallery />
        <VideoSection />
        <Gigs />
        <Collective />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
