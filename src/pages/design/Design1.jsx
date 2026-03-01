import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, ChevronRight, Play, ArrowRight, Shield, Anchor, TrendingUp, Users, Eye, Building, Award } from 'lucide-react';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Theme Constants ---
  const goldText = "text-[#c2a675]";
  const goldBorder = "border-[#c2a675]";
  const goldBg = "bg-[#c2a675]";
  const darkBg = "bg-[#0c0c0c]";
  const sectionBg = "bg-[#111111]";

  // --- Components ---
  const Button = ({ children, onClick, className = "", primary = true }) => (
    <button
      onClick={onClick}
      className={`group relative inline-flex items-center justify-center px-8 py-4 text-sm tracking-[0.2em] uppercase transition-all duration-500 overflow-hidden ${
        primary 
          ? `${goldBg} text-black hover:bg-white` 
          : 'bg-transparent text-white border border-white/30 hover:border-[#c2a675] hover:text-[#c2a675]'
      } ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </button>
  );

  const RegistrationModal = () => (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isModalOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
      <div className={`${darkBg} border border-white/10 relative z-10 w-full max-w-lg p-8 md:p-12 transform transition-transform duration-300 ${isModalOpen ? 'translate-y-0 scale-100' : 'translate-y-8 scale-95'}`}>
        <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors">
          <X size={24} />
        </button>
        <h3 className="font-serif text-3xl text-white mb-2">Private Investor Briefing</h3>
        <p className="text-white/60 mb-8">Limited access. Registration required.</p>
        
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Registration functionality would connect to your CRM here."); setIsModalOpen(false); }}>
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Full Name</label>
            <input type="text" required className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-[#c2a675] focus:outline-none transition-colors" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Email Address</label>
            <input type="email" required className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-[#c2a675] focus:outline-none transition-colors" placeholder="john@example.com" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Investment Capital Availability</label>
            <select className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-[#c2a675] focus:outline-none transition-colors appearance-none">
              <option value="" className="bg-[#111] text-white">Select Range</option>
              <option value="100k-250k" className="bg-[#111] text-white">€100,000 - €250,000</option>
              <option value="250k-500k" className="bg-[#111] text-white">€250,000 - €500,000</option>
              <option value="500k+" className="bg-[#111] text-white">€500,000+</option>
            </select>
          </div>
          <Button type="submit" className="w-full mt-6">Secure My Access</Button>
          <p className="text-[10px] text-white/30 text-center mt-4">By registering, you confirm your interest in learning more about Van Maaren's investment models. Minimum participation from €100,000.</p>
        </form>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${darkBg} text-white font-sans selection:bg-[#c2a675] selection:text-black`}>
      {/* Import Fonts */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Montserrat:wght@300;400;500;600&display=swap');
        .font-serif { font-family: 'Cormorant Garamond', serif; }
        .font-sans { font-family: 'Montserrat', sans-serif; }
      `}} />

      {/* Sticky Header */}
      <header className={`fixed top-0 w-full z-40 transition-all duration-500 ${scrolled ? 'bg-[#0c0c0c]/90 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="text-2xl font-serif tracking-widest uppercase text-white hover:opacity-80 transition-opacity">
            Van Maaren
          </Link>
          <button onClick={() => setIsModalOpen(true)} className={`text-xs uppercase tracking-[0.2em] transition-colors ${scrolled ? goldText : 'text-white hover:text-white/70'}`}>
            Reserve Seat
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-[#0c0c0c] z-10" />
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80" 
            alt="Luxury Ibiza Property" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="container mx-auto px-6 relative z-20 flex flex-col items-center text-center max-w-4xl">
          <span className={`${goldText} text-xs md:text-sm tracking-[0.3em] uppercase mb-8 flex items-center gap-4`}>
            <span className="w-12 h-px bg-[#c2a675]"></span>
            Private Investor Briefing
            <span className="w-12 h-px bg-[#c2a675]"></span>
          </span>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-tight mb-8">
            Discover How Van Maaren Has Built a <span className="italic">40+ Property Portfolio</span> in Ibiza — Without Bank Financing
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-light mb-12 max-w-2xl leading-relaxed">
            And how you can participate in the next phase through a structured, transparent investment model from €100,000.
          </p>
          <div className="space-y-4">
            <Button onClick={() => setIsModalOpen(true)}>Reserve My Seat</Button>
            <p className="text-xs tracking-widest uppercase text-white/40">Limited access. Registration required.</p>
          </div>
        </div>
      </section>

      {/* SECTION 1 – WHO THIS IS FOR */}
      <section className={`py-24 ${sectionBg} border-t border-white/5`}>
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-5xl mb-8">Who this is for</h2>
              <p className="text-white/60 leading-relaxed mb-8">This webinar is designed for a specific caliber of investor. It is for you if:</p>
              <ul className="space-y-4 mb-8">
                {[
                  "You want to put capital to work rather than let it sit idle",
                  "You are considering real estate exposure in Ibiza",
                  "You value transparency and long-term consistency",
                  "You are interested in both financial return and social impact",
                  "You prefer structured clarity over speculation"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <Check className={`shrink-0 ${goldText} mt-1`} size={20} />
                    <span className="text-white/90 font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#1a1a1a] p-10 md:p-14 border border-white/5">
              <div className="flex items-center gap-4 mb-6">
                <Shield className="text-white/40" size={32} />
                <h3 className="font-serif text-2xl">Who this is <span className="italic text-white/50">not</span> for</h3>
              </div>
              <p className="text-white/60 font-light leading-relaxed mb-8">
                This is not for short-term traders or high-risk speculation seekers.
              </p>
              <div className={`p-6 border-l-2 ${goldBorder} bg-[#0c0c0c]`}>
                <p className={`${goldText} text-lg font-serif italic`}>"Van Maaren operates with discipline, not speed."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – THE REAL PROBLEM */}
      <section className="py-24 bg-[#0c0c0c]">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <span className={`${goldText} text-xs tracking-[0.3em] uppercase mb-4 block`}>The Challenge</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-16">The Real Problem</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-20 text-left">
            {[
              { title: "Idle Capital", desc: "Capital sitting in low-yield accounts losing purchasing power." },
              { title: "Opaque Markets", desc: "Real estate opportunities that feel opaque or overleveraged." },
              { title: "Bank Dependency", desc: "Developers dependent on bank financing and market timing." }
            ].map((item, i) => (
              <div key={i} className="bg-white/5 p-8 border border-white/5 hover:border-white/20 transition-colors">
                <span className="text-5xl font-serif text-white/10 block mb-4">0{i+1}</span>
                <h3 className="text-xl mb-3">{item.title}</h3>
                <p className="text-white/50 font-light text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <h3 className="font-serif text-3xl mb-8">Van Maaren has taken a different route.</h3>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-12 text-sm tracking-widest uppercase text-white/70">
              <span className="flex items-center gap-2"><X size={16} className={goldText}/> No banks involved</span>
              <span className="flex items-center gap-2"><X size={16} className={goldText}/> No mortgage exposure</span>
            </div>
            <p className="mt-8 text-xl font-light">Every acquisition independently funded.</p>
          </div>
        </div>
      </section>

      {/* SECTION 3 – THE VAN MAAREN STORY */}
      <section className="py-24 bg-[#111111] overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className={`absolute -inset-4 border border-[#c2a675]/30 translate-x-4 translate-y-4`} />
              <img 
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80" 
                alt="Sa Penya Ibiza" 
                className="relative z-10 w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div>
              <span className={`${goldText} text-xs tracking-[0.3em] uppercase mb-4 block`}>Our Origins</span>
              <h2 className="font-serif text-4xl md:text-5xl mb-8">The Van Maaren Story</h2>
              
              <div className="space-y-6 text-white/70 font-light leading-relaxed mb-12">
                <p>In 2012, several cars and boats were exchanged for a property in Sa Penya — a neglected neighbourhood in Ibiza.</p>
                <p>Where others saw decline, Van Maaren saw potential. From one house to an entire neighbourhood.</p>
              </div>

              <div className="grid grid-cols-2 gap-8 mb-12">
                {[
                  { value: "40+", label: "Properties Acquired" },
                  { value: "200+", label: "Investors" },
                  { value: "150+", label: "Fully Repaid" },
                  { value: "Zero", label: "Missed/Delayed Payments" }
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="font-serif text-4xl mb-2">{stat.value}</div>
                    <div className="text-xs uppercase tracking-widest text-white/40">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="border-l border-white/20 pl-6 space-y-2">
                <p className="text-white/80">Growth built step-by-step.</p>
                <p className="text-white/80">No large capital injections.</p>
                <p className="text-white/80 italic">Just creativity and smart decisions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – HOW THE MODEL WORKS */}
      <section className="py-24 bg-[#0c0c0c]">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-6">Investing With Van Maaren</h2>
            <p className="text-xl text-white/60 font-light max-w-2xl mx-auto">
              Participation starts from €100,000. You do not invest in a single project.
            </p>
          </div>

          <div className="bg-[#111] p-8 md:p-12 text-center mb-12 border border-white/5">
            <p className="text-lg md:text-xl font-light text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
              Your capital flows into the collective engine — enabling acquisitions, renovations and strategic opportunities.
            </p>
            
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
              {[
                "Rental income exposure",
                "Capital appreciation",
                "Transparent updates",
                "Agreed exit structure"
              ].map((benefit, i) => (
                <div key={i} className="flex flex-col items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${goldBg}`}></div>
                  <span className="text-sm font-light text-white/70">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <div className="inline-block border border-white/10 px-8 py-6 bg-white/5">
              <p className="text-sm tracking-widest uppercase text-white/50 mb-2">Historical Performance</p>
              <p className="font-serif text-2xl">Project returns range between <span className={goldText}>5% and 18% annually</span></p>
              <p className="text-xs text-white/40 mt-2">*Depending on project type</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 – HOW VALUE IS CREATED */}
      <section className="py-24 bg-[#111111]">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="font-serif text-4xl md:text-5xl text-center mb-16">The Van Maaren Method</h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Eye, title: "Spotting Value", desc: "Identifying projects others overlook." },
              { icon: Building, title: "Value Creation", desc: "In-house acquisition, renovation and optimisation." },
              { icon: TrendingUp, title: "Returning Value", desc: "Rental yield and capital growth." },
              { icon: Anchor, title: "Anchoring Value", desc: "\"A promise is a promise.\" No games. No detours." }
            ].map((step, i) => (
              <div key={i} className="relative group">
                {i !== 3 && <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-white/10" />}
                <div className={`w-16 h-16 rounded-full bg-[#0c0c0c] border border-white/10 flex items-center justify-center mb-6 group-hover:border-[#c2a675] transition-colors relative z-10`}>
                  <step.icon size={24} className={goldText} />
                </div>
                <h3 className="text-lg font-serif mb-3">{step.title}</h3>
                <p className="text-sm text-white/50 font-light leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 – REAL PROJECT EXAMPLES */}
      <section className="py-24 bg-[#0c0c0c]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className={`${goldText} text-xs tracking-[0.3em] uppercase mb-4 block`}>Track Record</span>
              <h2 className="font-serif text-4xl md:text-5xl">Real Project Examples</h2>
            </div>
            <p className="text-white/50 font-light md:text-right max-w-sm">
              Full breakdown of these acquisitions and numbers will be explained during the live webinar.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Casa Antonio",
                img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80",
                inv: "€115,000",
                sell: "€285,000",
                inc: "€170,000"
              },
              {
                name: "Casa Silvia",
                img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80",
                inv: "€455,000",
                sell: "€1,000,000",
                inc: "€545,000"
              },
              {
                name: "Villa Cas Mut",
                img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
                inv: "€1,810,000",
                sell: "€4,500,000",
                inc: "€2,690,000"
              }
            ].map((project, i) => (
              <div key={i} className="group bg-[#111] border border-white/5 overflow-hidden hover:border-white/20 transition-all duration-500">
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all z-10" />
                  <img src={project.img} alt={project.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <h3 className="font-serif text-2xl mb-6">{project.name}</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-xs uppercase tracking-wider text-white/40">Total Investment</span>
                      <span className="font-medium text-white/90">{project.inv}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-xs uppercase tracking-wider text-white/40">Possible Selling Price</span>
                      <span className="font-medium text-white/90">{project.sell}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-xs uppercase tracking-wider text-[#c2a675]">Value Increase</span>
                      <span className="font-serif text-xl text-[#c2a675]">{project.inc}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 & 8 – SOCIAL IMPACT & INNER CIRCLE */}
      <section className="py-24 bg-[#111111]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Impact Track */}
            <div className="bg-[#0c0c0c] p-10 md:p-14 border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Users size={120} />
              </div>
              <h2 className="font-serif text-3xl mb-8 relative z-10">Social Impact + Luxury Segment</h2>
              <p className="text-white/60 font-light mb-8 relative z-10">Van Maaren operates two parallel tracks:</p>
              <ul className="space-y-6 relative z-10 mb-8">
                <li className="flex items-start gap-4">
                  <div className={`mt-1 w-1.5 h-1.5 rounded-full ${goldBg} shrink-0`} />
                  <span className="text-white/80">Long-term community-focused rental in Sa Penya</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className={`mt-1 w-1.5 h-1.5 rounded-full ${goldBg} shrink-0`} />
                  <span className="text-white/80">High-end Horizon Projects generating stronger returns</span>
                </li>
              </ul>
              <div className="mt-8 pt-8 border-t border-white/10 relative z-10">
                <p className="font-serif text-xl italic text-white/90">Social impact and luxury segment go hand in hand.</p>
              </div>
            </div>

            {/* Inner Circle */}
            <div className="p-10 md:p-14 border border-[#c2a675]/30 relative flex flex-col justify-center">
              <span className={`${goldText} text-xs tracking-[0.3em] uppercase mb-4 block`}>Exclusive Network</span>
              <h2 className="font-serif text-3xl mb-6">The Inner Circle</h2>
              <p className="text-white/70 font-light mb-8">All investors become part of the Van Maaren Inner Circle. This includes:</p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Early access to off-market deals",
                  "Direct access to the team",
                  "Invitations to exclusive gatherings",
                  "A network built on vision, trust and quality"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <Check size={16} className={goldText} />
                    <span className="text-sm text-white/80 font-light">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div>
                <p className="text-sm tracking-widest uppercase text-white/50 mb-1">Not mass participation.</p>
                <p className={`font-serif text-2xl ${goldText}`}>A select group.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 9 – WHAT YOU WILL DISCOVER */}
      <section className="py-24 bg-[#0c0c0c]">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="font-serif text-4xl md:text-5xl mb-6">What You Will Discover</h2>
          <p className="text-white/60 font-light mb-16">In this private session, you will learn:</p>
          
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 text-left">
            {[
              "How Van Maaren structures capital deployment",
              "How risk is managed without bank leverage",
              "How returns are generated and distributed",
              "How the Inner Circle works in practice",
              "Current pipeline opportunities",
              "Whether this fits your personal financial goals"
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                <Play size={16} className={`mt-1 shrink-0 ${goldText}`} />
                <span className="text-white/80 font-light">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 – AUTHORITY & TRUST */}
      <section className="py-24 bg-[#111111]">
        <div className="container mx-auto px-6 max-w-6xl text-center">
          <Award size={48} className={`mx-auto mb-6 ${goldText} opacity-80`} />
          <h2 className="font-serif text-3xl md:text-4xl mb-16">Over 20 years of trusted investing.</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16 text-left">
            {[
              "Every agreement was delivered exactly as promised.",
              "The passive income changed how I live.",
              "Clear updates. No banks. I always know where I stand."
            ].map((quote, i) => (
              <div key={i} className="bg-white/5 p-10 relative">
                <span className="absolute top-6 left-6 text-6xl font-serif text-white/10 leading-none">"</span>
                <p className="font-serif text-lg text-white/80 relative z-10 mt-4 leading-relaxed italic">
                  {quote}
                </p>
                <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Users size={14} className="text-white/50" />
                  </div>
                  <span className="text-xs uppercase tracking-wider text-white/40">Inner Circle Member</span>
                </div>
              </div>
            ))}
          </div>

          <p className={`${goldText} tracking-[0.3em] uppercase text-sm`}>Reputation is the brand.</p>
        </div>
      </section>

      {/* SECTION 11 – RESERVE YOUR PLACE (FINAL CTA) */}
      <section className="py-32 bg-[#0c0c0c] relative overflow-hidden">
        {/* Decorative background element */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-[#c2a675]/10 opacity-50 pointer-events-none`} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#c2a675]/20 opacity-50 pointer-events-none`} />
        
        <div className="container mx-auto px-6 max-w-3xl text-center relative z-10">
          <h2 className="font-serif text-4xl md:text-6xl mb-8">Reserve Your Place</h2>
          <p className="text-xl text-white/70 font-light mb-12 leading-relaxed">
            If you are considering putting capital to work in Ibiza real estate, and value clarity, discipline and long-term stability:
          </p>
          <div className="mb-12">
            <span className="inline-block border border-white/10 px-6 py-2 text-sm tracking-widest uppercase text-white/60 bg-white/5">
              Minimum participation from €100,000
            </span>
          </div>
          
          <Button onClick={() => setIsModalOpen(true)} className="px-12 py-6 text-lg w-full md:w-auto">
            Reserve My Seat
          </Button>
        </div>
      </section>

      {/* FOOTER & DISCLAIMER */}
      <footer className="py-12 bg-black border-t border-white/5 text-center">
        <div className="container mx-auto px-6 max-w-4xl text-white/30 text-xs font-light leading-relaxed">
          <p className="mb-4">VAN MAAREN</p>
          <p>
            This webinar is intended solely for individuals who have expressed interest and received communication directly from Van Maaren. It does not constitute a public offering or guarantee of returns. Past results do not guarantee future performance.
          </p>
        </div>
      </footer>

      <RegistrationModal />
    </div>
  );
};

export default App;