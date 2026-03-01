import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  PlayCircle, 
  TrendingUp, 
  Building2, 
  Users, 
  ShieldCheck, 
  ChevronRight,
  Quote,
  ArrowRight,
  Lock,
  Calendar
} from 'lucide-react';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for bottom sticky CTA
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Shared Button Component
  const CTAButton = ({ text, onClick, className = "" }) => (
    <button 
      onClick={onClick}
      className={`group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-gradient-to-r from-yellow-600 to-amber-500 rounded-md hover:from-yellow-500 hover:to-amber-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900 focus:ring-yellow-500 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(217,119,6,0.4)] hover:shadow-[0_0_30px_rgba(217,119,6,0.6)] text-lg sm:text-xl w-full sm:w-auto ${className}`}
    >
      {text}
      <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
    </button>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-300 font-sans selection:bg-amber-500 selection:text-white">
      
      {/* HEADER */}
      <header className="py-6 px-4 md:px-8 border-b border-zinc-800/50 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="text-2xl tracking-widest font-serif text-white font-bold uppercase">
            Van Maaren <span className="text-amber-500">.</span>
          </div>
          <div className="hidden sm:flex items-center space-x-2 text-sm text-zinc-400 font-medium">
            <Lock className="w-4 h-4 text-amber-500" />
            <span>Private Investor Briefing</span>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-32 px-4 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-900/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase mb-8">
            <Calendar className="w-4 h-4" />
            <span>Exclusive Webclass • Registration Required</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white font-bold leading-tight mb-6">
            Discover How Van Maaren Has Built a 40+ Property Portfolio in Ibiza — <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-600 underline decoration-amber-500/30 underline-offset-8">Without Bank Financing</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-400 mb-10 max-w-3xl mx-auto leading-relaxed">
            And how you can participate in the next phase through a structured, transparent investment model from €100,000.
          </p>

          <div className="flex flex-col items-center space-y-4">
            <CTAButton text="Reserve My Seat" onClick={openModal} />
            <p className="text-sm text-zinc-500 flex items-center mt-4">
              <ShieldCheck className="w-4 h-4 mr-2" />
              Limited access. Secure your spot now.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1 – WHO THIS IS FOR */}
      <section className="py-20 bg-zinc-950 px-4 border-y border-zinc-900">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            {/* The "For You" Column */}
            <div className="space-y-6 bg-[#0f0f0f] p-8 md:p-10 rounded-2xl border border-zinc-800 shadow-xl">
              <h2 className="text-2xl md:text-3xl font-serif text-white mb-8 border-b border-zinc-800 pb-4">
                This webinar is for you if:
              </h2>
              <ul className="space-y-4 text-lg">
                {[
                  "You want to put capital to work rather than let it sit idle",
                  "You are considering real estate exposure in Ibiza",
                  "You value transparency and long-term consistency",
                  "You are interested in both financial return and social impact",
                  "You prefer structured clarity over speculation"
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-amber-500 mr-4 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* The "Not For You" Column */}
            <div className="space-y-6 p-8 md:p-10 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-serif text-zinc-500 mb-4">
                This is <span className="text-red-400">not</span> for:
              </h2>
              <ul className="space-y-4 text-lg text-zinc-500">
                <li className="flex items-start">
                  <XCircle className="w-6 h-6 text-red-900 mr-4 shrink-0 mt-0.5" />
                  <span>Short-term traders or high-risk speculation seekers.</span>
                </li>
              </ul>
              <div className="mt-8 p-6 bg-zinc-900 border border-zinc-800 rounded-lg">
                <p className="text-xl font-medium text-white italic">
                  "Van Maaren operates with discipline, not speed."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – THE REAL PROBLEM */}
      <section className="py-24 px-4 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-12">The Real Problem</h2>
          <p className="text-xl text-zinc-400 mb-12">Many investors face one of three frustrations:</p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              "Capital sitting in low-yield accounts losing purchasing power",
              "Real estate opportunities that feel opaque or overleveraged",
              "Developers dependent on bank financing and market timing"
            ].map((problem, i) => (
              <div key={i} className="p-6 bg-zinc-900/50 rounded-xl border border-zinc-800 hover:border-amber-500/30 transition-colors text-left">
                <div className="w-10 h-10 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center font-bold text-xl mb-4">{i+1}</div>
                <p className="text-lg">{problem}</p>
              </div>
            ))}
          </div>

          <div className="bg-amber-900/10 border border-amber-500/20 p-8 md:p-12 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-amber-500"></div>
            <h3 className="text-2xl md:text-4xl font-serif text-amber-500 mb-6">Van Maaren has taken a different route.</h3>
            <ul className="space-y-3 text-xl md:text-2xl text-white font-medium flex flex-col items-center">
              <li className="flex items-center"><ChevronRight className="w-6 h-6 text-amber-500 mr-2" /> No banks involved.</li>
              <li className="flex items-center"><ChevronRight className="w-6 h-6 text-amber-500 mr-2" /> No mortgage exposure.</li>
              <li className="flex items-center"><ChevronRight className="w-6 h-6 text-amber-500 mr-2" /> Every acquisition independently funded.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 3 – THE VAN MAAREN STORY */}
      <section className="py-24 px-4 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">The Van Maaren Story</h2>
              <div className="space-y-6 text-lg text-zinc-300">
                <p>
                  In 2012, several cars and boats were exchanged for a property in Sa Penya — a neglected neighbourhood in Ibiza.
                </p>
                <p className="font-semibold text-xl text-white">
                  Where others saw decline, Van Maaren saw potential.
                </p>
                <p>
                  From one house to an entire neighbourhood. Growth built step-by-step. No large capital injections. Just creativity and smart decisions.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Properties Acquired", value: "40+" },
                { label: "Investors", value: "200+" },
                { label: "Fully Repaid", value: "150+" },
                { label: "Missed/Delayed Payments", value: "ZERO", highlight: true },
              ].map((stat, i) => (
                <div key={i} className={`p-6 rounded-xl border ${stat.highlight ? 'bg-amber-500/10 border-amber-500/30' : 'bg-[#0f0f0f] border-zinc-800'} text-center flex flex-col justify-center items-center h-40`}>
                  <div className={`text-4xl md:text-5xl font-bold font-serif mb-2 ${stat.highlight ? 'text-amber-500' : 'text-white'}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-zinc-400 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 & 5 – HOW THE MODEL WORKS & VALUE CREATION */}
      <section className="py-24 px-4 bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">Investing With Van Maaren</h2>
          <p className="text-xl md:text-2xl text-amber-500 font-medium mb-10">Participation starts from €100,000.</p>
          <p className="text-lg text-zinc-400 max-w-3xl mx-auto">
            You do not invest in a single project. Your capital flows into the collective engine — enabling acquisitions, renovations and strategic opportunities.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* What you receive */}
          <div className="bg-zinc-900/50 p-10 rounded-2xl border border-zinc-800">
            <h3 className="text-2xl font-serif text-white mb-8 flex items-center">
              <ShieldCheck className="w-8 h-8 text-amber-500 mr-4" />
              What You Receive
            </h3>
            <ul className="space-y-6">
              {[
                { title: "Rental income exposure", icon: <Building2 className="text-zinc-500 w-6 h-6"/> },
                { title: "Capital appreciation", icon: <TrendingUp className="text-zinc-500 w-6 h-6"/> },
                { title: "Transparent updates", icon: <ShieldCheck className="text-zinc-500 w-6 h-6"/> },
                { title: "Agreed exit structure", icon: <Lock className="text-zinc-500 w-6 h-6"/> }
              ].map((item, i) => (
                <li key={i} className="flex items-center text-lg">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center mr-4">
                    {item.icon}
                  </div>
                  <span className="text-white font-medium">{item.title}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 p-4 border border-zinc-800 rounded-lg bg-[#0a0a0a]">
              <p className="text-zinc-400 text-sm">Historically, project returns have ranged between</p>
              <p className="text-2xl font-bold text-amber-500 mt-1">5% and 18% annually</p>
              <p className="text-zinc-500 text-xs mt-1">depending on project type.</p>
            </div>
          </div>

          {/* Value Creation Method */}
          <div className="bg-zinc-900/50 p-10 rounded-2xl border border-zinc-800">
            <h3 className="text-2xl font-serif text-white mb-8">The Van Maaren Method</h3>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-amber-500 before:via-zinc-800 before:to-transparent">
              {[
                { title: "Spotting Value", desc: "Identifying projects others overlook." },
                { title: "Value Creation", desc: "In-house acquisition, renovation and optimisation." },
                { title: "Returning Value", desc: "Rental yield and capital growth." },
                { title: "Anchoring Value", desc: `"A promise is a promise." No games. No detours.` }
              ].map((step, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[#0a0a0a] bg-amber-500 text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    {i+1}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-[#0f0f0f] p-5 rounded-lg border border-zinc-800 ml-4 md:ml-0 shadow-lg">
                    <h4 className="text-lg font-bold text-white mb-1">{step.title}</h4>
                    <p className="text-zinc-400 text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 – REAL PROJECT EXAMPLES */}
      <section className="py-24 px-4 bg-zinc-950 border-y border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Real Project Examples</h2>
            <p className="text-xl text-zinc-400">Full breakdown of these properties explained during the webinar.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Casa Antonio", inv: "€115,000", sell: "€285,000", inc: "€170,000" },
              { name: "Casa Silvia", inv: "€455,000", sell: "€1,000,000", inc: "€545,000" },
              { name: "Villa Cas Mut", inv: "€1,810,000", sell: "€4,500,000", inc: "€2,690,000", highlight: true },
            ].map((project, i) => (
              <div key={i} className={`rounded-2xl overflow-hidden border ${project.highlight ? 'border-amber-500/50 shadow-[0_0_30px_rgba(217,119,6,0.1)] relative transform md:-translate-y-4' : 'border-zinc-800'} bg-[#0a0a0a]`}>
                {project.highlight && <div className="bg-amber-500 text-white text-xs font-bold uppercase tracking-wider text-center py-2 absolute top-0 w-full">Flagship Example</div>}
                <div className={`p-8 ${project.highlight ? 'pt-12' : ''}`}>
                  <h3 className="text-2xl font-serif text-white mb-6 border-b border-zinc-800 pb-4">{project.name}</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-500">Total Investment:</span>
                      <span className="text-white font-medium">{project.inv}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-500">Possible Selling Price:</span>
                      <span className="text-white font-medium">{project.sell}</span>
                    </div>
                    <div className="pt-4 mt-4 border-t border-zinc-800 flex justify-between items-center">
                      <span className="text-amber-500 font-semibold">Value Increase:</span>
                      <span className="text-amber-500 font-bold text-xl">{project.inc}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 & 8 – SOCIAL IMPACT & INNER CIRCLE */}
      <section className="py-24 px-4 bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Social Impact */}
          <div>
            <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-6">
              <Building2 className="w-8 h-8 text-amber-500" />
            </div>
            <h2 className="text-3xl font-serif text-white mb-6">Social Impact + Luxury Segment</h2>
            <p className="text-lg text-zinc-400 mb-6">Van Maaren operates two parallel tracks:</p>
            <ul className="space-y-4 mb-8 text-white">
              <li className="flex items-start">
                <div className="w-2 h-2 rounded-full bg-amber-500 mt-2.5 mr-3 shrink-0"></div>
                <span>Long-term community-focused rental in Sa Penya</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 rounded-full bg-amber-500 mt-2.5 mr-3 shrink-0"></div>
                <span>High-end Horizon Projects generating stronger returns</span>
              </li>
            </ul>
            <p className="text-xl font-serif italic text-zinc-300 border-l-4 border-amber-500 pl-4">
              "Social impact and luxury segment go hand in hand."
            </p>
          </div>

          {/* Inner Circle */}
          <div>
            <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-amber-500" />
            </div>
            <h2 className="text-3xl font-serif text-white mb-6">The Inner Circle</h2>
            <p className="text-lg text-zinc-400 mb-6">All investors become part of the Van Maaren Inner Circle. This includes:</p>
            <ul className="space-y-4 mb-8 text-white">
              {[
                "Early access to off-market deals",
                "Direct access to the team",
                "Invitations to exclusive gatherings",
                "A network built on vision, trust and quality"
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-amber-500 mr-3 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800 inline-block">
              <p className="font-bold text-white uppercase tracking-wider text-sm">Not mass participation.</p>
              <p className="text-amber-500 font-serif text-2xl mt-1">A select group.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 – WHAT YOU WILL DISCOVER */}
      <section className="py-24 px-4 bg-zinc-950 border-y border-zinc-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-900/5 to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-12 text-center">What You Will Discover In This Webinar</h2>
          
          <div className="bg-[#0f0f0f] border border-zinc-800 rounded-2xl p-8 md:p-12 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-8">
              {[
                "How Van Maaren structures capital deployment",
                "How risk is managed without bank leverage",
                "How returns are generated and distributed",
                "How the Inner Circle works in practice",
                "Current pipeline opportunities",
                "Whether this fits your personal financial goals"
              ].map((item, i) => (
                <div key={i} className="flex items-start">
                  <PlayCircle className="w-6 h-6 text-amber-500 mr-4 shrink-0 mt-0.5" />
                  <span className="text-lg text-white">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <CTAButton text="Reserve My Seat Now" onClick={openModal} className="w-full md:w-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 – AUTHORITY & TRUST */}
      <section className="py-24 px-4 bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Over 20 Years of Trusted Investing</h2>
          <p className="text-xl text-amber-500 font-medium mb-16 tracking-widest uppercase text-sm">Reputation is the brand.</p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Every agreement was delivered exactly as promised.",
              "The passive income changed how I live.",
              "Clear updates. No banks. I always know where I stand."
            ].map((quote, i) => (
              <div key={i} className="bg-zinc-900/50 p-8 rounded-xl border border-zinc-800 relative text-left">
                <Quote className="w-10 h-10 text-zinc-800 absolute top-6 left-6" />
                <p className="text-lg text-white relative z-10 pt-8 italic">"{quote}"</p>
                <div className="mt-6 flex items-center">
                  <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center mr-3">
                    <span className="text-amber-500 font-bold text-sm">VI</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Verified Investor</p>
                    <p className="text-xs text-zinc-500">Van Maaren Inner Circle</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 – FINAL CTA */}
      <section className="py-32 px-4 bg-zinc-950 border-t border-zinc-900 text-center relative">
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">Ready to secure your place?</h2>
          <p className="text-xl text-zinc-400 mb-12 leading-relaxed">
            If you are considering putting capital to work in Ibiza real estate, and value clarity, discipline and long-term stability: Reserve your private seat today.
          </p>
          
          <div className="bg-[#0f0f0f] border border-amber-500/30 p-8 rounded-2xl inline-block w-full md:w-auto">
            <p className="text-amber-500 font-bold uppercase tracking-widest mb-6">Minimum participation from €100,000</p>
            <CTAButton text="Reserve My Seat" onClick={openModal} className="w-full" />
            <p className="text-sm text-zinc-500 mt-6 flex items-center justify-center">
              <Lock className="w-4 h-4 mr-2" />
              Your information is secure.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER / DISCLAIMER */}
      <footer className="py-12 px-4 bg-[#050505] border-t border-zinc-900 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="text-2xl tracking-widest font-serif text-zinc-700 font-bold uppercase mb-8">
            Van Maaren <span className="text-amber-900">.</span>
          </div>
          <p className="text-xs md:text-sm text-zinc-600 leading-relaxed text-justify md:text-center">
            <strong>DISCLAIMER:</strong> This webinar is intended solely for individuals who have expressed interest and received communication directly from Van Maaren. It does not constitute a public offering or guarantee of returns. Past results do not guarantee future performance. Real estate investments carry inherent risks. Please consult with your financial advisor before making any investment decisions.
          </p>
          <p className="text-xs text-zinc-700 mt-8">
            © {new Date().getFullYear()} Van Maaren. All rights reserved.
          </p>
        </div>
      </footer>

      {/* STICKY BOTTOM CTA (Mobile/Desktop optimization) */}
      <div className={`fixed bottom-0 left-0 w-full bg-[#0a0a0a]/95 backdrop-blur-md border-t border-zinc-800 p-4 transform transition-transform duration-300 z-40 flex justify-center items-center ${scrolled ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="max-w-4xl w-full flex justify-between items-center px-2">
          <div className="hidden md:block">
            <p className="text-white font-serif font-bold">Private Investor Briefing</p>
            <p className="text-amber-500 text-sm">Starts from €100,000</p>
          </div>
          <CTAButton text="Reserve My Seat" onClick={openModal} className="py-3 px-6 text-sm w-full md:w-auto" />
        </div>
      </div>

      {/* REGISTRATION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0f0f0f] border border-zinc-800 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
            >
              <XCircle className="w-6 h-6" />
            </button>
            
            <div className="p-8">
              <h3 className="text-2xl font-serif text-white mb-2">Secure Your Access</h3>
              <p className="text-zinc-400 text-sm mb-6">Enter your details to register for the private briefing.</p>
              
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Form submission simulation. In production, this hooks to your CRM/Webinar platform."); closeModal(); }}>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1 uppercase tracking-wider">Full Name</label>
                  <input type="text" required className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1 uppercase tracking-wider">Email Address</label>
                  <input type="email" required className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1 uppercase tracking-wider">Phone Number (Optional)</label>
                  <input type="tel" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500" placeholder="+1 (555) 000-0000" />
                </div>
                <div className="pt-4">
                  <button type="submit" className="w-full bg-gradient-to-r from-yellow-600 to-amber-500 text-white font-bold py-4 rounded-lg hover:from-yellow-500 hover:to-amber-400 transition-colors shadow-lg shadow-amber-900/20">
                    Register Now
                  </button>
                </div>
                <p className="text-xs text-zinc-500 text-center mt-4">
                  By registering, you confirm you meet the €100,000 minimum participation requirement.
                </p>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;