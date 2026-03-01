import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => (
  <div className="min-h-screen bg-[#0c0c0c] text-white font-sans" style={{ fontFamily: "'Montserrat', sans-serif" }}>
    <header className="border-b border-white/10 py-6">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/1" className="text-2xl tracking-widest uppercase hover:opacity-80 transition-opacity" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Van Maaren</Link>
        <nav className="flex items-center gap-6 text-xs uppercase tracking-[0.2em]">
          <Link to="/1" className="text-white/70 hover:text-white">Design 1</Link>
          <Link to="/2" className="text-white/70 hover:text-white">Design 2</Link>
          <Link to="/3" className="text-white/70 hover:text-white">Design 3</Link>
        </nav>
      </div>
    </header>
    <main className="container mx-auto px-6 py-24 max-w-4xl text-center">
      <h1 className="text-4xl md:text-6xl mb-8" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
        Private Investor Briefing
      </h1>
      <p className="text-white/60 font-light mb-12">
        Landing page. Design variants: <Link to="/1" className="text-[#c2a675] hover:underline">1</Link>, <Link to="/2" className="text-[#c2a675] hover:underline">2</Link>.
      </p>
    </main>
  </div>
);

export default LandingPage;
