import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Rocket, ShieldCheck, Target, Lightbulb, Users } from 'lucide-react';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { STATS_DATA, INNOVATIONS } from '../data/constants';

const SCIENTISTS = [
  {
    name: "Dr. A. P. J. Abdul Kalam",
    role: "Missile Man of India",
    quote: "“Dream is not that which you see while sleeping, it is something that does not let you sleep. Inspired by this vision, we forged the foundation of India's strategic power.”",
    img: "/leader_kalam.jpg"
  },
  {
    name: "Dr. V. S. Arunachalam",
    role: "Former SA to RM & Director General DRDO",
    quote: "“Self-reliance in defence is not just a technological capability, it is a statement of national sovereignty. We worked to construct a robust ecosystem for indigenous R&D.”",
    img: "/leader_arunachalam.jpg"
  },
  {
    name: "Dr. V. K. Saraswat",
    role: "Former DG DRDO & Member NITI Aayog",
    quote: "“Strategic missile deterrence is the shield that guarantees our nation's peace. Developing Agni was a journey of passion, engineering rigor, and absolute commitment.”",
    img: "/leader_saraswat.jpg"
  },
  {
    name: "Dr. G. Satheesh Reddy",
    role: "Former Chairman DRDO",
    quote: "“Modern warfare demands futuristic technologies. Our scientists are pioneering advanced aerospace systems and hypersonic capabilities to keep India ahead.”",
    img: "/leader_reddy.jpg"
  },
  {
    name: "Dr. M. Natarajan",
    role: "Former Scientific Advisor to Defence Minister",
    quote: "“Engineering heavy combat platforms like the Arjun MBT taught us that true power comes from within. Indigenous manufacturing is key to India's battlefield dominance.”",
    img: "/leader_natarajan.jpg"
  }
];

export default function HomePage({ setCurrentPage }) {
  const [activeScientist, setActiveScientist] = useState(0);

  const handlePrevScientist = () => {
    setActiveScientist((prev) => (prev === 0 ? SCIENTISTS.length - 1 : prev - 1));
  };

  const handleNextScientist = () => {
    setActiveScientist((prev) => (prev === SCIENTISTS.length - 1 ? 0 : prev + 1));
  };
  return (
    <>
      {/* --- 1. HERO SECTION (CINEMATIC & ROYAL) --- */}
      <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-[#0a100d]">
        
        {/* Layered Cinematic Tri-Services Background Collage */}
        <div className="absolute inset-0 z-0">
          
          {/* Base: Indian Flag Cinematic Fade */}
          <img 
            src="https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&q=80" 
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity saturate-[1.5] contrast-[1.2]" 
            alt="Flag Background"
          />

          {/* Tri-services blended overlays */}
          <div className="absolute inset-0 opacity-40 mix-blend-screen saturate-0 transition-all duration-1000">
             {/* Air Force (Top Right) */}
             <img 
               src="https://images.unsplash.com/photo-1544281679-e4a646c0d8df?auto=format&fit=crop&q=80" 
               className="absolute top-0 right-0 w-3/4 h-3/4 object-cover" 
               style={{ maskImage: 'linear-gradient(to bottom left, black, transparent 80%)', WebkitMaskImage: 'linear-gradient(to bottom left, black, transparent 80%)' }} 
               alt="Air Force"
             />
             
             {/* Navy Ship (Bottom Left) */}
             <img 
               src="https://images.unsplash.com/photo-1590076233261-24b91712a20b?auto=format&fit=crop&q=80" 
               className="absolute bottom-0 left-0 w-2/3 h-2/3 object-cover" 
               style={{ maskImage: 'radial-gradient(circle at bottom left, black, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle at bottom left, black, transparent 70%)' }} 
               alt="Navy"
             />
             
             {/* Ground/Army (Bottom Right) */}
             <img 
               src="https://images.unsplash.com/photo-1605333454747-0e6d61d1985c?auto=format&fit=crop&q=80" 
               className="absolute bottom-0 right-0 w-2/3 h-2/3 object-cover" 
               style={{ maskImage: 'radial-gradient(circle at bottom right, black, transparent 80%)', WebkitMaskImage: 'radial-gradient(circle at bottom right, black, transparent 80%)' }} 
               alt="Army"
             />
          </div>

          {/* Heavy gradient for text legibility and deep royal look */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a100d] via-[#0a100d]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a100d]/80 via-transparent to-transparent"></div>
        </div>

        {/* Rotating Ashok Chakra Watermark */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-15 pointer-events-none z-0">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/1/17/Ashoka_Chakra.svg" 
            alt="Ashok Chakra" 
            className="w-[600px] h-[600px] md:w-[900px] md:h-[900px] animate-[spin_120s_linear_infinite] animate-ashoka-glow"
          />
        </div>
        
        <div className="relative z-10 text-center px-4 w-full flex flex-col items-center mt-16">
          <RevealOnScroll animation="fade-up">
            
            {/* Satyameva Jayate Emblem */}
            <div className="mb-6 flex justify-center hover:scale-105 transition-transform duration-500 cursor-pointer">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" 
                alt="Satyameva Jayate" 
                className="h-28 md:h-40 object-contain drop-shadow-[0_0_20px_rgba(212,175,55,0.5)] brightness-0 invert" 
              />
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-[80px] font-bold text-white leading-[1.05] tracking-tight mb-4 uppercase drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
              GOVERNMENT OF INDIA
            </h1>
            
            <p className="text-[#D4AF37] text-sm md:text-xl lg:text-2xl font-bold tracking-[0.25em] uppercase max-w-4xl mx-auto drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Defence Research and Development Organisation
            </p>

          </RevealOnScroll>
        </div>
      </section>

      {/* --- 2. NEW STATS SECTION --- */}
      <section className="py-20 px-6 md:px-16 bg-white border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
          {STATS_DATA.map((stat, i) => (
            <RevealOnScroll key={i} delay={i * 100} className="flex flex-col items-center md:items-start text-center md:text-left border-l-4 border-[#2C5E43] pl-6 transition-all duration-300 hover:border-[#C5A059] hover:translate-x-2 cursor-default group">
              <h4 className="text-4xl md:text-5xl font-bold tracking-tight text-[#111] mb-2 group-hover:text-[#2C5E43] transition-colors duration-300">{stat.value}</h4>
              <p className="text-gray-500 font-medium uppercase text-sm tracking-wider group-hover:text-gray-700 transition-colors duration-300">{stat.label}</p>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* --- 3. OVERLAPPING FEATURE --- */}
      <section className="py-32 px-6 md:px-16 bg-[#F4F4F5]">
        <div className="max-w-[1400px] mx-auto">
          {/* Main Overlapping Feature Content */}
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="w-full lg:w-1/2 relative h-[500px] md:h-[600px]">
              <RevealOnScroll className="absolute top-0 right-0 w-[80%] h-[72%] rounded-3xl overflow-hidden shadow-2xl bg-gray-200 hover:scale-[1.02] transition-transform duration-500">
                <img src="/strategic_missile_system.jpg" alt="Strategic Missile System" className="w-full h-full object-cover" />
              </RevealOnScroll>
              
              <RevealOnScroll delay={200} className="absolute bottom-0 left-0 w-[72%] h-[55%] rounded-3xl overflow-hidden shadow-2xl border-[12px] border-white bg-white hover:scale-105 transition-transform duration-500">
                <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-2xl overflow-hidden">
                   <img src="/advanced_combat_vehicle.jpg" alt="Advanced Combat Vehicle" className="w-full h-full object-cover" />
                </div>
              </RevealOnScroll>
            </div>

            <div className="w-full lg:w-1/2 lg:pl-12">
              <RevealOnScroll>
                <span className="text-[#2C5E43]/80 text-xs font-bold tracking-[0.2em] uppercase mb-3 block">
                  ADVANCED DEFENCE SYSTEMS
                </span>
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#132219] leading-tight tracking-tight mb-6">
                  Built for Today.<br />Securing Tomorrow.
                </h2>
                <p className="text-gray-600 text-base leading-relaxed font-light mb-8">
                  DRDO's Advanced Combat System and Strategic Missile System represent India's commitment to self-reliance, innovation, and operational excellence.
                </p>

                {/* Feature Items */}
                <div className="space-y-6">
                  {/* Feature 1 */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#2C5E43] flex items-center justify-center text-white flex-shrink-0 shadow-md">
                      <Rocket className="w-5 h-5 transform -rotate-45" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[#132219] mb-1">Strategic Missile System</h4>
                      <p className="text-gray-600 text-sm leading-relaxed font-light">
                        A next-generation missile platform with precision strike capability, rapid deployment, and all-weather operational readiness. Designed to ensure strategic deterrence and national security.
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-[1px] bg-gray-200/80 my-6"></div>

                  {/* Feature 2 */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#2C5E43] flex items-center justify-center text-white flex-shrink-0 shadow-md">
                      <svg 
                        viewBox="0 0 24 24" 
                        fill="currentColor" 
                        className="w-6 h-6 text-white"
                      >
                        <path d="M14 8h7v2h-7z" />
                        <path d="M7 6h6v4H7z" />
                        <rect x="2" y="10" width="16" height="5" rx="2.5" />
                        <circle cx="5" cy="12.5" r="1" fill="#2C5E43" />
                        <circle cx="10" cy="12.5" r="1" fill="#2C5E43" />
                        <circle cx="15" cy="12.5" r="1" fill="#2C5E43" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[#132219] mb-1">Advanced Combat System</h4>
                      <p className="text-gray-600 text-sm leading-relaxed font-light">
                        A state-of-the-art combat vehicle with superior mobility, firepower, and survivability. Engineered for multi-domain operations and dynamic battlefield scenarios.
                      </p>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>

          {/* Bottom Grid Panel */}
          <RevealOnScroll delay={300} className="mt-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-8 rounded-2xl bg-[#EBECEF]/80 backdrop-blur-sm border border-gray-200/50">
              {/* Badge 1 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                  <ShieldCheck className="w-7 h-7 text-[#2C5E43]" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 text-sm">Self-Reliant</h5>
                  <p className="text-xs text-gray-600 mt-0.5 leading-snug">Indigenous design and development</p>
                </div>
              </div>

              {/* Badge 2 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                  <Target className="w-7 h-7 text-[#2C5E43]" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 text-sm">Mission Ready</h5>
                  <p className="text-xs text-gray-600 mt-0.5 leading-snug">Tested for diverse operational conditions</p>
                </div>
              </div>

              {/* Badge 3 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                  <Lightbulb className="w-7 h-7 text-[#2C5E43]" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 text-sm">Future-Forward</h5>
                  <p className="text-xs text-gray-600 mt-0.5 leading-snug">Built with cutting-edge technology</p>
                </div>
              </div>

              {/* Badge 4 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                  <Users className="w-7 h-7 text-[#2C5E43]" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 text-sm">Nation First</h5>
                  <p className="text-xs text-gray-600 mt-0.5 leading-snug">Strengthening India's defence capabilities</p>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* --- 4. MULTI-DOMAIN GRID --- */}
      <section className="py-32 px-6 md:px-16 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <RevealOnScroll className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-[#111] uppercase">DEFENDING THE NATION ON EVERY FRONT</h2>
            <p className="text-gray-500 font-light text-lg">Built for long hours of strategic operations across land, sea, and air.</p>
          </RevealOnScroll>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              "/domain_tank.jpg", // Cinematic Advanced Combat Vehicle / Tank
              "/domain_jet.jpg",  // Cinematic Aviation
              "/domain_ship.jpg"  // Naval Destroyer Ship
            ].map((img, i) => (
              <RevealOnScroll key={i} delay={i * 150}>
                <div className="rounded-xl overflow-hidden h-[400px] bg-[#F4F4F5] relative group cursor-pointer border border-transparent hover:border-[#2C5E43] transition-all duration-500 hover:shadow-2xl">
                  <img src={img} alt={`Domain ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <span className="text-white font-bold tracking-widest text-xs uppercase flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse"></span>
                      Tactical Domain: {i === 0 ? 'Land Command' : i === 1 ? 'Aerospace Defence' : 'Maritime Command'}
                    </span>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* --- 5. ELITE TECH COLLECTION --- */}
      <section className="py-32 px-6 md:px-16 bg-[#F4F4F5]">
        <div className="max-w-[1400px] mx-auto">
          <RevealOnScroll className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight uppercase">ADVANCING NATIONAL SECURITY</h2>
              <p className="text-gray-500 font-light">Transforming research and innovation into mission ready capabilities.</p>
            </div>
            <button onClick={() => setCurrentPage('innovations')} className="btn-tactical hidden md:block bg-[#2C5E43] text-white font-semibold px-6 py-2.5 rounded-full hover:bg-[#1E3F2E] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 text-sm">
              View All
            </button>
          </RevealOnScroll>

          <div className="flex gap-6 overflow-x-auto pb-12 scrollbar-hide snap-x relative">
            {INNOVATIONS.map((item, i) => (
              <div key={i} className="min-w-[280px] md:min-w-[320px] snap-start">
                <div className="bg-[#F4F4F5] rounded-2xl p-6 h-[320px] flex items-center justify-center mb-6 relative group cursor-pointer border border-gray-100 hover:border-[#2C5E43] hover:shadow-xl transition-all duration-500">
                  <img src={item.img} alt={item.title} className="max-h-[200px] w-auto object-contain rounded-xl group-hover:scale-105 transition-transform duration-500" />
                  
                  {/* Tactical dashboard target indicator on hover */}
                  <div className="absolute inset-0 bg-[#2C5E43]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl flex items-center justify-center pointer-events-none">
                    <div className="w-16 h-16 border border-[#C5A059]/40 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
                      <div className="w-8 h-8 border border-dashed border-[#C5A059]/60 rounded-full"></div>
                    </div>
                  </div>

                  {i === 2 && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#2C5E43] rounded-full flex items-center justify-center shadow-lg group-hover:bg-[#1E3F2E] hover:scale-110 active:scale-95 transition-all duration-300">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>
                <div className="flex justify-between items-center px-1 group">
                  <h3 className="font-bold text-[#111] group-hover:text-[#2C5E43] transition-colors duration-300">{item.title}</h3>
                  <span className="font-bold text-xs px-2.5 py-0.5 bg-[#EAEAEA] rounded-full text-[#111]">{item.status}</span>
                </div>
                <div className="flex gap-1 mt-2 px-1">
                  <div className="w-2 h-2 rounded-full bg-gray-800"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                  <div className="w-2 h-2 rounded-full bg-[#2C5E43] animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 6. CRAFTED BY PEOPLE BENTO GRID --- */}
      <section className="py-32 px-6 md:px-16 bg-white border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-5/12">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase tracking-tight text-[#111]">
                DRIVEN BY SCIENCE. <br/> INSPIRED BY SERVICE.
              </h2>
              <p className="text-gray-500 mb-8 font-light text-lg leading-relaxed max-w-md">
                Behind every breakthrough is a dedicated team of scientists, engineers, and researchers working to strengthen India’s defence capabilities through innovation, precision, and technological excellence.
              </p>
              <button onClick={() => setCurrentPage('about')} className="btn-tactical bg-[#2C5E43] text-white font-semibold px-8 py-3.5 rounded-full hover:bg-[#1E3F2E] hover:scale-[1.03] active:scale-[0.97] hover:shadow-[0_4px_15px_rgba(44,94,67,0.3)] transition-all duration-300 text-sm shadow-sm">
                Learn Our Story
              </button>
            </RevealOnScroll>
          </div>
          
          <div className="w-full lg:w-7/12 flex justify-center lg:justify-end gap-4">
            <RevealOnScroll delay={100} className="flex flex-col gap-4 mt-20">
              <div 
                onClick={() => setActiveScientist(0)}
                className={`w-32 h-40 md:w-40 md:h-48 rounded-xl overflow-hidden bg-[#F4F4F5] shadow-sm border transition-all duration-500 cursor-pointer ${
                  activeScientist === 0 ? 'border-4 border-[#2C5E43] scale-105 shadow-lg' : 'border-gray-100 hover:border-[#2C5E43]/50 hover:scale-105'
                }`}
              >
                <img src={SCIENTISTS[0].img} alt={SCIENTISTS[0].name} className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>
            
            <RevealOnScroll delay={200} className="flex flex-col gap-4">
              <div 
                onClick={() => setActiveScientist(1)}
                className={`w-32 h-40 md:w-40 md:h-48 rounded-xl overflow-hidden bg-[#F4F4F5] shadow-sm border transition-all duration-500 cursor-pointer ${
                  activeScientist === 1 ? 'border-4 border-[#2C5E43] scale-105 shadow-lg' : 'border-gray-100 hover:border-[#2C5E43]/50 hover:scale-105'
                }`}
              >
                <img src={SCIENTISTS[1].img} alt={SCIENTISTS[1].name} className="w-full h-full object-cover" />
              </div>
              <div 
                onClick={() => setActiveScientist(2)}
                className={`w-32 h-40 md:w-40 md:h-48 rounded-xl overflow-hidden bg-[#F4F4F5] shadow-sm border transition-all duration-500 cursor-pointer ${
                  activeScientist === 2 ? 'border-4 border-[#2C5E43] scale-105 shadow-lg' : 'border-gray-100 hover:border-[#2C5E43]/50 hover:scale-105'
                }`}
              >
                <img src={SCIENTISTS[2].img} alt={SCIENTISTS[2].name} className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>
            
            <RevealOnScroll delay={300} className="flex flex-col gap-4 mt-10">
              <div 
                onClick={() => setActiveScientist(3)}
                className={`w-40 h-48 md:w-48 md:h-64 rounded-xl overflow-hidden bg-[#F4F4F5] shadow-sm border transition-all duration-500 cursor-pointer ${
                  activeScientist === 3 ? 'border-4 border-[#2C5E43] scale-105 shadow-lg' : 'border-gray-100 hover:border-[#2C5E43]/50 hover:scale-105'
                }`}
              >
                <img src={SCIENTISTS[3].img} alt={SCIENTISTS[3].name} className="w-full h-full object-cover" />
              </div>
              <div 
                onClick={() => setActiveScientist(4)}
                className={`w-40 h-32 md:w-48 md:h-40 rounded-xl overflow-hidden bg-[#F4F4F5] shadow-sm border transition-all duration-500 cursor-pointer ${
                  activeScientist === 4 ? 'border-4 border-[#2C5E43] scale-105 shadow-lg' : 'border-gray-100 hover:border-[#2C5E43]/50 hover:scale-105'
                }`}
              >
                <img src={SCIENTISTS[4].img} alt={SCIENTISTS[4].name} className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>
          </div>
          
        </div>
      </section>

      {/* --- 7. QUOTE/TESTIMONIAL --- */}
      <section className="py-32 px-6 md:px-16 bg-[#F4F4F5]">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
            <RevealOnScroll>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-[#111] leading-tight mb-12 min-h-[220px] flex items-center italic">
                {SCIENTISTS[activeScientist].quote}
              </h2>
              <div className="flex items-center gap-4">
                <button 
                  onClick={handlePrevScientist}
                  className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white hover:border-gray-400 hover:scale-110 active:scale-95 transition-all duration-350 shadow-sm"
                >
                  <ArrowLeft className="w-4 h-4 text-gray-500" />
                </button>
                <button 
                  onClick={handleNextScientist}
                  className="w-10 h-10 rounded-full bg-[#2C5E43] flex items-center justify-center hover:bg-[#1E3F2E] hover:scale-110 active:scale-95 transition-all duration-350 shadow-sm"
                >
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </RevealOnScroll>
          </div>
          
          <div className="w-full md:w-1/2 relative">
            <RevealOnScroll key={activeScientist} className="rounded-xl overflow-hidden h-[500px] border border-gray-200 shadow-md">
              <img src={SCIENTISTS[activeScientist].img} alt={SCIENTISTS[activeScientist].name} className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/85 via-black/55 to-transparent text-white flex justify-between items-end">
                <div>
                  <h3 className="text-2xl font-bold">{SCIENTISTS[activeScientist].name}</h3>
                  <p className="text-white/80 text-sm mt-1">{SCIENTISTS[activeScientist].role}</p>
                </div>
                <div className="flex gap-1 text-[#D4AF37] tracking-widest text-lg animate-pulse">
                  ★★★★★
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* --- 8. LARGE CTA SECTION --- */}
      <section className="py-40 px-6 md:px-16 bg-[#111] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <RevealOnScroll>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 uppercase leading-[1.05]">
              READY TO EXPERIENCE <br/> <span className="text-[#C5A059] drop-shadow-[0_0_20px_rgba(197,160,89,0.3)]">TRUE RELIABILITY?</span>
            </h2>
            <p className="text-gray-400 font-light text-xl max-w-2xl mx-auto mb-12">
              Join the network of defense agencies and global partners relying on indigenous engineering for modern security.
            </p>
            <button onClick={() => setCurrentPage('divisions')} className="btn-tactical bg-[#2C5E43] text-white font-semibold px-10 py-4 rounded-full hover:bg-[#1E3F2E] hover:scale-[1.03] active:scale-[0.97] hover:shadow-[0_4px_25px_rgba(44,94,67,0.4)] transition-all duration-300 text-lg shadow-lg">
              View All Divisions
            </button>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
