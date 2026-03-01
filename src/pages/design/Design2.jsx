import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  ShieldCheck, 
  MapPin, 
  Users, 
  ArrowRight,
  ChevronRight,
  PlayCircle,
  Building,
  Lock
} from 'lucide-react';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for sticky elements or subtle animations if needed
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-amber-700 selection:text-white">
      
      {/* --- MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 transition-colors"
            >
              <XCircle size={24} />
            </button>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">Reserve Your Seat</h3>
              <p className="text-slate-600 text-sm">Enter your details to register for the private briefing.</p>
            </div>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-700 focus:border-amber-700 outline-none transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-700 focus:border-amber-700 outline-none transition-all" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number (Optional)</label>
                <input type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-700 focus:border-amber-700 outline-none transition-all" placeholder="+1 (555) 000-0000" />
              </div>
              <button 
                onClick={closeModal}
                className="w-full bg-slate-900 text-white font-bold py-4 rounded-lg hover:bg-amber-800 transition-colors mt-4 flex justify-center items-center gap-2 group"
              >
                Confirm Registration <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-xs text-center text-slate-500 mt-4 flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" /> Your information is secure
              </p>
            </form>
          </div>
        </div>
      )}

      {/* --- HERO SECTION --- */}
      <section className="relative bg-slate-900 text-white overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-40">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Luxury Ibiza Real Estate" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-900/30"></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-900/30 border border-amber-700/50 text-amber-500 text-sm font-semibold tracking-wide uppercase mb-8">
            <PlayCircle className="w-4 h-4" />
            <span>Private Investor Briefing</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
            Discover How Van Maaren Has Built a 40+ Property Portfolio in Ibiza <br className="hidden md:block" />
            <span className="text-amber-500">— Without Bank Financing</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            And how you can participate in the next phase through a structured, transparent investment model from €100,000.
          </p>

          <div className="flex flex-col items-center justify-center space-y-4">
            <button 
              onClick={openModal}
              className="bg-amber-600 hover:bg-amber-500 text-white text-lg md:text-xl font-bold py-5 px-10 rounded-lg shadow-[0_0_40px_rgba(217,119,6,0.4)] hover:shadow-[0_0_60px_rgba(217,119,6,0.6)] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
            >
              Reserve My Seat
            </button>
            <p className="text-slate-400 text-sm font-medium">Limited access. Registration required.</p>
          </div>
        </div>
      </section>

      {/* --- SECTION 1: WHO THIS IS FOR --- */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Is This For You?</h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">This webinar is for you if:</h3>
              {[
                "You want to put capital to work rather than let it sit idle",
                "You are considering real estate exposure in Ibiza",
                "You value transparency and long-term consistency",
                "You are interested in both financial return and social impact",
                "You prefer structured clarity over speculation"
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
                  <p className="text-lg text-slate-700">{text}</p>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-200 rounded-bl-full -z-10 opacity-50"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <XCircle className="w-6 h-6 text-red-500" />
                This is NOT for:
              </h3>
              <p className="text-slate-700 mb-8 italic">
                Short-term traders or high-risk speculation seekers.
              </p>
              <div className="pt-6 border-t border-slate-200">
                <p className="text-lg font-serif font-bold text-slate-900">
                  "Van Maaren operates with discipline, not speed."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: THE REAL PROBLEM --- */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">The Real Problem</h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto"></div>
            <p className="text-xl text-slate-300 mt-6 max-w-2xl mx-auto">Many investors face one of three frustrations:</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { title: "Idle Capital", desc: "Capital sitting in low-yield accounts losing purchasing power." },
              { title: "Opaque Markets", desc: "Real estate opportunities that feel opaque or overleveraged." },
              { title: "Bank Dependency", desc: "Developers dependent on bank financing and market timing." }
            ].map((item, i) => (
              <div key={i} className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-amber-600/50 transition-colors">
                <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center mb-6">
                  <XCircle className="w-6 h-6 text-amber-500" />
                </div>
                <p className="text-slate-300 font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-amber-900/20 border border-amber-700/30 p-10 rounded-2xl text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-amber-500 mb-6">Van Maaren has taken a different route.</h3>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-12 text-lg font-medium">
              <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-amber-500"/> No banks involved.</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-amber-500"/> No mortgage exposure.</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-amber-500"/> Independently funded.</div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: THE STORY --- */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-amber-600 translate-x-4 translate-y-4 rounded-xl -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Ibiza Property" 
                className="rounded-xl shadow-xl w-full object-cover aspect-[4/3]"
              />
            </div>
            
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-2">The Van Maaren Story</h2>
              <div className="w-16 h-1 bg-amber-600 mb-8"></div>
              
              <p className="text-lg text-slate-700 leading-relaxed">
                In 2012, several cars and boats were exchanged for a property in Sa Penya — a neglected neighbourhood in Ibiza.
              </p>
              <p className="text-lg text-slate-700 font-bold">
                Where others saw decline, Van Maaren saw potential.
              </p>
              <p className="text-lg text-amber-700 font-serif italic border-l-4 border-amber-600 pl-4 py-2">
                "From one house to an entire neighbourhood."
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-200 mt-8">
                <div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">40+</div>
                  <div className="text-sm text-slate-500 uppercase tracking-wide">Properties Acquired</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">200+</div>
                  <div className="text-sm text-slate-500 uppercase tracking-wide">Investors</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">150+</div>
                  <div className="text-sm text-slate-500 uppercase tracking-wide">Fully Repaid</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-600 mb-1">ZERO</div>
                  <div className="text-sm text-slate-500 uppercase tracking-wide">Missed Payments</div>
                </div>
              </div>

              <div className="pt-6 bg-slate-100 p-6 rounded-lg mt-6">
                <p className="text-slate-800 font-medium">Growth built step-by-step. No large capital injections. Just creativity and smart decisions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 4 & 5: HOW IT WORKS & VALUE CREATION --- */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">How The Model Works</h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Column: Investing */}
            <div className="bg-slate-50 p-10 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <Building className="text-amber-600" /> Investing With Van Maaren
              </h3>
              <p className="text-xl font-serif text-slate-800 mb-6">Participation starts from <span className="font-bold text-amber-700">€100,000</span>.</p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                You do not invest in a single project. Your capital flows into the collective engine — enabling acquisitions, renovations and strategic opportunities.
              </p>
              <h4 className="font-bold text-slate-900 mb-4">You receive:</h4>
              <ul className="space-y-3 mb-8">
                {['Rental income exposure', 'Capital appreciation', 'Transparent updates', 'Agreed exit structure'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-600"></div>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="bg-white p-4 rounded-lg border border-amber-200 shadow-inner">
                <p className="text-slate-800 font-medium text-center">
                  Historically, project returns range between <span className="text-amber-700 font-bold">5% and 18% annually</span>, depending on project type.
                </p>
              </div>
            </div>

            {/* Right Column: Value Creation */}
            <div className="bg-slate-900 p-10 rounded-2xl shadow-xl text-white">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <TrendingUp className="text-amber-500" /> The Van Maaren Method
              </h3>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-900/50 flex items-center justify-center shrink-0 border border-amber-700/50">1</div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-amber-400">Spotting Value</h4>
                    <p className="text-slate-400">Identifying projects others overlook.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-900/50 flex items-center justify-center shrink-0 border border-amber-700/50">2</div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-amber-400">Value Creation</h4>
                    <p className="text-slate-400">In-house acquisition, renovation and optimisation.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-900/50 flex items-center justify-center shrink-0 border border-amber-700/50">3</div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-amber-400">Returning Value</h4>
                    <p className="text-slate-400">Rental yield and capital growth.</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-800 text-center">
                <h4 className="text-xl font-serif font-bold text-white mb-2">Anchoring Value</h4>
                <p className="text-amber-500 italic mb-2">“A promise is a promise.”</p>
                <p className="text-slate-400">No games. No detours.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 6: PROJECT EXAMPLES --- */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Real Project Examples</h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto mb-6"></div>
            <p className="text-slate-600 max-w-2xl mx-auto">Full breakdown and exact strategies explained during the live webinar.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Casa Antonio", invest: "€115,000", sell: "€285,000", profit: "€170,000" },
              { name: "Casa Silvia", invest: "€455,000", sell: "€1,000,000", profit: "€545,000" },
              { name: "Villa Cas Mut", invest: "€1,810,000", sell: "€4,500,000", profit: "€2,690,000", featured: true }
            ].map((project, i) => (
              <div key={i} className={`rounded-xl overflow-hidden bg-white shadow-lg border ${project.featured ? 'border-amber-500 shadow-amber-900/10' : 'border-slate-200'}`}>
                {project.featured && <div className="bg-amber-600 text-white text-xs font-bold uppercase tracking-wider text-center py-2">Flagship Example</div>}
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mb-6 text-center border-b border-slate-100 pb-4">{project.name}</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 text-sm uppercase">Total Investment</span>
                      <span className="font-medium text-slate-900">{project.invest}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 text-sm uppercase">Possible Sale Price</span>
                      <span className="font-medium text-slate-900">{project.sell}</span>
                    </div>
                    <div className="pt-4 mt-4 border-t border-slate-100 flex justify-between items-center bg-amber-50 p-3 rounded-lg">
                      <span className="text-amber-900 font-bold uppercase text-sm">Value Increase</span>
                      <span className="text-xl font-bold text-amber-700">{project.profit}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 7 & 8: SOCIAL IMPACT & INNER CIRCLE --- */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          
          {/* Social Impact */}
          <div>
            <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6">
              <MapPin className="text-slate-700 w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Social Impact + Luxury Segment</h3>
            <p className="text-slate-600 mb-6">Van Maaren operates two parallel tracks:</p>
            <ul className="space-y-4 mb-8">
              <li className="flex gap-3">
                <ChevronRight className="text-amber-600 shrink-0" />
                <span className="text-slate-700">Long-term community-focused rental in Sa Penya</span>
              </li>
              <li className="flex gap-3">
                <ChevronRight className="text-amber-600 shrink-0" />
                <span className="text-slate-700">High-end Horizon Projects generating stronger returns</span>
              </li>
            </ul>
            <div className="inline-block px-4 py-2 bg-slate-900 text-white rounded font-medium text-sm">
              Social impact and luxury segment go hand in hand.
            </div>
          </div>

          {/* Inner Circle */}
          <div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-6">
              <Users className="text-amber-700 w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">The Inner Circle</h3>
            <p className="text-slate-600 mb-6">All investors become part of the Van Maaren Inner Circle. This includes:</p>
            <ul className="space-y-4 mb-8">
              {['Early access to off-market deals', 'Direct access to the team', 'Invitations to exclusive gatherings', 'A network built on vision, trust and quality'].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <CheckCircle2 className="text-amber-600 shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-lg font-serif font-bold text-slate-900 italic">Not mass participation. A select group.</p>
          </div>

        </div>
      </section>

      {/* --- SECTION 9: WHAT YOU WILL DISCOVER --- */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-amber-600/10 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-slate-600/20 blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">What You Will Discover</h2>
            <p className="text-xl text-amber-500">In this private session, you will learn:</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 md:p-12 rounded-2xl shadow-2xl">
            <ul className="space-y-6">
              {[
                "How Van Maaren structures capital deployment",
                "How risk is managed without bank leverage",
                "How returns are generated and distributed",
                "How the Inner Circle works in practice",
                "Current pipeline opportunities",
                "Whether this fits your personal financial goals"
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-4 text-lg md:text-xl text-slate-200">
                  <div className="w-8 h-8 rounded-full bg-amber-600/20 flex items-center justify-center shrink-0 border border-amber-500/50">
                    <CheckCircle2 className="w-5 h-5 text-amber-500" />
                  </div>
                  {text}
                </li>
              ))}
            </ul>

            <div className="mt-12 text-center">
              <button 
                onClick={openModal}
                className="bg-amber-600 hover:bg-amber-500 text-white text-lg font-bold py-5 px-10 rounded-lg shadow-lg hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
              >
                Register For The Briefing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 10: AUTHORITY & TRUST --- */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <ShieldCheck className="w-16 h-16 text-slate-800" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Over 20 Years of Trusted Investing</h2>
            <p className="text-xl text-slate-600 font-serif italic mb-10">Reputation is the brand.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Every agreement was delivered exactly as promised.",
              "The passive income changed how I live.",
              "Clear updates. No banks. I always know where I stand."
            ].map((quote, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 relative">
                <div className="text-amber-300 text-6xl font-serif absolute top-4 left-4 opacity-50">"</div>
                <p className="text-slate-700 font-medium relative z-10 pt-4 text-lg italic">"{quote}"</p>
                <div className="mt-6 flex items-center gap-2">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Verified Investor</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 11: FINAL CTA --- */}
      <section className="py-24 bg-white text-center px-6">
        <div className="max-w-3xl mx-auto bg-slate-900 text-white rounded-3xl p-10 md:p-16 shadow-2xl relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-400 via-transparent to-transparent"></div>
           
           <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Reserve Your Place</h2>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                If you are considering putting capital to work in Ibiza real estate, and value clarity, discipline and long-term stability:
              </p>
              
              <div className="bg-slate-800/80 inline-block px-6 py-3 rounded-full border border-slate-700 mb-10">
                <p className="font-bold text-amber-500 tracking-wide">Minimum participation from €100,000.</p>
              </div>

              <div>
                <button 
                  onClick={openModal}
                  className="bg-amber-600 hover:bg-amber-500 text-white text-xl font-bold py-5 px-12 rounded-lg shadow-[0_0_30px_rgba(217,119,6,0.3)] hover:shadow-[0_0_50px_rgba(217,119,6,0.5)] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
                >
                  Reserve My Seat
                </button>
              </div>
           </div>
        </div>
      </section>

      {/* --- DISCLAIMER FOOTER --- */}
      <footer className="bg-slate-950 text-slate-500 py-12 px-6 border-t border-slate-900">
        <div className="max-w-4xl mx-auto text-center text-sm leading-relaxed space-y-6">
          <p className="font-serif text-2xl text-slate-700 tracking-widest uppercase">Van Maaren</p>
          <div className="w-12 h-px bg-slate-800 mx-auto"></div>
          <p>
            This webinar is intended solely for individuals who have expressed interest and received communication directly from Van Maaren. It does not constitute a public offering or guarantee of returns. Past results do not guarantee future performance.
          </p>
          <p className="text-xs mt-8">
            &copy; {new Date().getFullYear()} Van Maaren. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}