import React, { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { INNOVATIONS } from '../data/constants';
import { callGemini } from '../utils/gemini';

export default function InnovationsPage() {
  const [simplifiedDesc, setSimplifiedDesc] = useState({});
  const [loadingId, setLoadingId] = useState(null);

  const handleSimplify = async (id, title, desc) => {
    if (simplifiedDesc[id]) {
      // Toggle back to original
      const newDesc = { ...simplifiedDesc };
      delete newDesc[id];
      setSimplifiedDesc(newDesc);
      return;
    }

    setLoadingId(id);
    const prompt = `You are a technical communicator. Take the following defense technology description and rewrite it in 1 or 2 short sentences so a civilian or high school student can easily understand it. \nTitle: ${title}\nDescription: ${desc}`;
    const result = await callGemini(prompt);
    setSimplifiedDesc(prev => ({ ...prev, [id]: result }));
    setLoadingId(null);
  };

  return (
    <div className="pt-32 pb-20 bg-[#F4F4F5] min-h-screen">
      <section className="py-12 px-6 md:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <RevealOnScroll>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight uppercase text-[#111]">BREAKTHROUGH INNOVATIONS</h1>
            <p className="text-gray-500 font-light text-xl max-w-2xl mx-auto mb-16">
             Discover a selection of pioneering technologies developed to strengthen national security and drive scientific advancement.
            </p>
            
            <div className="relative w-full max-w-3xl mx-auto mb-16">
              <img src="/strategic_collage.jpg" alt="Main Product" className="w-full object-contain drop-shadow-2xl rounded-[40px]" />
            </div>
            
            <div className="flex justify-center gap-4 mb-20">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className={`w-20 h-20 bg-white rounded-xl p-1.5 border transition-all duration-300 ${i===0 ? 'border-[#2C5E43] scale-105 shadow-md' : 'border-gray-200 hover:scale-105 hover:border-[#2C5E43]'} shadow-sm cursor-pointer overflow-hidden`}>
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80" alt="Thumb" className="w-full h-full object-cover rounded-lg" />
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-24 px-6 md:px-16 bg-white overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <RevealOnScroll className="mb-20 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight uppercase text-[#111]">ALL INNOVATIONS</h2>
            <p className="text-gray-500 font-light">Premium systems carefully crafted for exceptional performance.</p>
          </RevealOnScroll>

          {/* --- ALTERNATING STEM LAYOUT --- */}
          <div className="relative max-w-6xl mx-auto mt-10">
            
            {/* The Central Stem Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#2C5E43]/20 via-[#C5A059]/40 to-[#2C5E43]/20 transform md:-translate-x-1/2 rounded-full z-0"></div>

            {INNOVATIONS.map((item, i) => {
              const isEven = i % 2 === 0;
              return (
                <RevealOnScroll key={item.id} delay={100} animation={isEven ? "fade-right" : "fade-left"}>
                  <div className={`relative flex flex-col md:flex-row items-center justify-between w-full mb-16 md:mb-24 ${isEven ? 'md:flex-row-reverse' : ''} group`}>
                    
                    {/* Spacer for the opposite side */}
                    <div className="hidden md:block w-5/12"></div>
                    
                    {/* The Node on the Stem */}
                    <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-6 h-6 bg-[#2C5E43] border-4 border-white shadow-md rounded-full z-20 flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
                      <div className="w-2 h-2 bg-[#C5A059] rounded-full animate-pulse"></div>
                    </div>

                    {/* Horizontal Connector Line (Desktop only) */}
                    <div className={`hidden md:block absolute top-1/2 transform -translate-y-1/2 h-[2px] bg-gray-200 z-10 transition-colors duration-300 group-hover:bg-[#2C5E43] ${isEven ? 'right-1/2 w-[8.333%]' : 'left-1/2 w-[8.333%]'}`}></div>

                    {/* Content Card */}
                    <div className="w-full md:w-5/12 pl-20 md:pl-0 relative z-30">
                      
                      <div className="bg-white rounded-3xl p-6 flex flex-col group border border-gray-200 hover:border-[#2C5E43] hover:shadow-2xl transition-all duration-500">
                        <div className="h-[220px] flex items-center justify-center overflow-hidden rounded-xl relative">
                          <img src={item.img} alt={item.title} className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-700" />
                          <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
                        </div>
                        
                        <div className="mt-6 flex-grow flex flex-col">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <span className="text-[10px] font-bold tracking-widest uppercase text-[#C5A059] mb-1 block">{item.category}</span>
                              <h3 className="text-2xl font-bold text-[#111] tracking-tight group-hover:text-[#2C5E43] transition-colors duration-300">{item.title}</h3>
                            </div>
                            <span className="font-bold text-xs px-3 py-1 bg-[#F4F4F5] rounded-full text-[#111] uppercase tracking-wider whitespace-nowrap">{item.status}</span>
                          </div>
                          
                          <p className="text-sm text-gray-500 mb-8 leading-relaxed flex-grow">
                            {simplifiedDesc[item.id] ? simplifiedDesc[item.id] : (item.desc || `Advanced ${item.category.toLowerCase()} platform engineered for absolute superiority across multi-domain operational theaters.`)}
                          </p>
                          
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleSimplify(item.id, item.title, item.category); }}
                            disabled={loadingId === item.id}
                            className={`btn-tactical mt-auto self-start text-xs font-semibold px-5 py-2.5 rounded-full border transition-all duration-300 flex items-center gap-2 ${simplifiedDesc[item.id] ? 'bg-[#2C5E43] text-white border-[#2C5E43] shadow-md hover:scale-105 active:scale-95' : 'bg-white text-black border-gray-300 hover:border-[#2C5E43] hover:text-[#2C5E43] hover:scale-105 active:scale-95'}`}
                          >
                            {loadingId === item.id ? (
                              <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</>
                            ) : (
                              <><Sparkles className="w-4 h-4 text-[#C5A059]" /> {simplifiedDesc[item.id] ? 'Show Original' : '✨ Simplify Specs'}</>
                            )}
                          </button>
                        </div>
                      </div>
                      
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cinematic Transition Section */}
      <section className="relative py-24 px-6 md:px-16 bg-gradient-to-b from-white via-[#2C5E43]/5 to-[#EAEAEA] overflow-hidden text-center">
        {/* Soft background light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-[#C5A059]/10 blur-[80px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <Sparkles className="w-8 h-8 text-[#C5A059] mx-auto mb-4 animate-pulse" />
          <span className="text-[#2C5E43] text-xs font-bold tracking-[0.25em] uppercase mb-4 block">
            SHAPING THE FUTURE
          </span>
          <p className="text-gray-700 font-light text-base md:text-xl lg:text-2xl leading-relaxed tracking-wide italic max-w-3xl mx-auto drop-shadow-sm">
            "And many more technologies, systems, and research programs continue to shape the future of India’s defence ecosystem."
          </p>
          <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto mt-8"></div>
        </div>
      </section>
    </div>
  );
}
