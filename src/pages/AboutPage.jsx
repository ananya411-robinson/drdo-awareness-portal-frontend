import React, { useState } from 'react';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { TIMELINE_DATA } from '../data/constants';
import { Shield, Settings, UserCheck, Award, Cpu, BookOpen, Layers, Zap, Calendar } from 'lucide-react';

const TECHNICAL_DGS = [
  { name: "Dr. B K Das", cluster: "Electronics and Communication Systems", design: "Distinguished Scientist & Director General" },
  { name: "Sh. Ummalaneni Raja Babu", cluster: "Missiles and Strategic Systems", design: "Distinguished Scientist & Director General" },
  { name: "Dr. Upendra Kumar Singh", cluster: "Soldier Support System", design: "Distinguished Scientist & Director General" },
  { name: "Dr. K Rajalakshmi Menon", cluster: "Aeronautical Systems", design: "Distinguished Scientist & Director General" },
  { name: "Sh. RVH Prasad", cluster: "Naval Systems and Materials", design: "Distinguished Scientist & Director General" },
  { name: "Sh. Prateek Kishore", cluster: "Armament & Combat Engineering Systems", design: "Distinguished Scientist & Director General" },
  { name: "Ms Sheena Rani R", cluster: "Micro Electronic Devices, Computational Systems & Cyber Security", design: "Distinguished Scientist & Director General" }
];

const CORPORATE_DGS = [
  { name: "Sh. Mangal Lal Chand", cluster: "Technology Management", design: "Distinguished Scientist & Director General" },
  { name: "Dr. (Smt) Chandrika Kaushik", cluster: "Production Coordination & Services Interaction", design: "Distinguished Scientist & Director General" },
  { name: "Dr. Mayank Dwivedi", cluster: "Human Resources", design: "Outstanding Scientist & Director General" },
  { name: "Dr. Jaiteerth R. Joshi", cluster: "BrahMos", design: "Outstanding Scientist & Director General" },
  { name: "Dr. Ravindra Singh", cluster: "Resource & Management", design: "Outstanding Scientist & Director General" }
];

const MATRIX_NODES = [
  { 
    name: "Corporate Clusters", 
    desc: "Governs corporate planning, technology management, transfer of technology (ToT), human resource development, and international collaborations.",
    icon: Layers
  },
  { 
    name: "Technical Clusters", 
    desc: "Drives research and development in aeronautics, armaments, electronics, missiles, naval systems, and combat engineering.",
    icon: Zap
  },
  { 
    name: "Labs", 
    desc: "Comprises 52 state-of-the-art research laboratories across India specializing in specific disciplines of defense science.",
    icon: Shield
  },
  { 
    name: "DYSLs", 
    desc: "DRDO Young Scientist Laboratories focused on Artificial Intelligence, Quantum Technologies, Asymmetric Tech, Cognitive Systems, and Smart Materials.",
    icon: Cpu
  },
  { 
    name: "CEMILAC", 
    desc: "Nodal agency responsible for the airworthiness certification of military aircraft, helicopters, UAVs, and airborne systems.",
    icon: Award
  },
  { 
    name: "IFA (R&D)", 
    desc: "Integrated Financial Advisor. Provides financial advisory services to optimize resources and accelerate implementation of developmental programs.",
    icon: BookOpen
  }
];

export default function AboutPage({ setCurrentPage }) {
  const [activeTab, setActiveTab] = useState('technical');

  return (
    <div className="pt-32 bg-white min-h-screen">
      
      {/* TIMELINE SECTION */}
      <section className="py-12 px-6 md:px-16">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">

          <div className="w-full lg:w-5/12 lg:sticky lg:top-32 h-fit">
            <RevealOnScroll>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-[#111] tracking-tight leading-none uppercase">
                A LEGACY OF INNOVATION
              </h1>
              <p className="text-gray-500 text-xl mb-10 font-light max-w-md">
                Since 1958, DRDO has been driving India’s journey toward technological self-reliance through innovation, research, and indigenous defence development.
              </p>
              <div className="rounded-2xl overflow-hidden h-[450px]">
                <img src="/drdo_office.jpg" alt="DRDO Headquarters Office" className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>
          </div>

          <div className="w-full lg:w-7/12 mt-10 lg:mt-0">
            <div className="space-y-20">
              {TIMELINE_DATA.map((item, i) => (
                <RevealOnScroll key={i} delay={100}>
                  <div className="flex flex-col md:flex-row gap-6 md:gap-12 group cursor-default p-4 rounded-2xl border border-transparent hover:border-gray-200 hover:bg-[#F4F4F5]/40 hover:shadow-sm transition-all duration-300">
                    <div className="md:w-32 flex-shrink-0 relative">
                      <span className="text-2xl font-bold text-[#111] group-hover:text-[#2C5E43] transition-colors duration-300">{item.year}</span>
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#C5A059] opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#111] mb-4 tracking-tight group-hover:text-[#2C5E43] transition-colors duration-300">{item.title}</h3>
                      <p className="text-gray-500 font-light text-lg leading-relaxed whitespace-pre-line">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* LEADERSHIP & ORGANIZATION STRUCTURE SECTION (MINIMALIST & AESTHETIC LIGHT THEME) */}
      <section className="py-24 px-6 md:px-16 bg-[#F9FAFB] text-gray-900 relative overflow-hidden mt-20 border-t border-gray-150">
        
        {/* Soft Decorative Ambient Lights */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#2C5E43]/3 rounded-full blur-[120px] pointer-events-none z-0"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#C5A059]/2 rounded-full blur-[120px] pointer-events-none z-0"></div>

        <div className="max-w-[1400px] mx-auto relative z-10">
          
          {/* Header */}
          <RevealOnScroll className="mb-20 text-center max-w-3xl mx-auto">
            <span className="text-[#C5A059] text-xs font-bold tracking-[0.3em] uppercase block mb-3 font-mono">
              ADMINISTRATION & EXECUTIVE LEADERSHIP
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tight text-gray-900">
              LEADERSHIP & STRUCTURE
            </h2>
            <div className="w-16 h-[2px] bg-[#C5A059] mx-auto"></div>
          </RevealOnScroll>

          {/* Top Leadership Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 items-stretch">
            
            {/* Hon'ble Raksha Rajya Mantri */}
            <RevealOnScroll delay={100} className="flex">
              <div className="bg-white border border-gray-200/80 hover:border-[#C5A059]/30 w-full rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md">
                <div>
                  <span className="text-[#C5A059] text-[9px] font-bold tracking-[0.2em] uppercase block mb-4 font-mono">
                    HON'BLE RAKSHA RAJYA MANTRI
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">
                    Shri Sanjay Seth
                  </h3>
                  <p className="text-gray-500 text-xs tracking-wider uppercase font-mono">
                    Minister of State for Defence
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-gray-100 text-[10px] text-gray-400 tracking-wide font-mono uppercase">
                  Ministry of Defence
                </div>
              </div>
            </RevealOnScroll>

            {/* Hon'ble Raksha Mantri */}
            <RevealOnScroll delay={0} className="flex">
              <div className="bg-white border border-[#C5A059]/40 hover:border-[#C5A059]/75 w-full rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 shadow-[0_4px_30px_rgba(197,160,89,0.05)] hover:shadow-[0_4px_30px_rgba(197,160,89,0.1)]">
                <div>
                  <span className="text-[#C5A059] text-[9px] font-bold tracking-[0.25em] uppercase block bg-[#C5A059]/10 text-[#C5A059] px-3 py-1 rounded-full font-black w-fit mb-4 font-mono border border-[#C5A059]/30">
                    HON'BLE RAKSHA MANTRI
                  </span>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">
                    Shri Rajnath Singh
                  </h3>
                  <p className="text-[#C5A059] text-xs font-bold tracking-widest uppercase font-mono">
                    Union Cabinet Minister of Defence
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-400 tracking-wide font-mono uppercase">
                  <span>Government of India</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>
              </div>
            </RevealOnScroll>

            {/* Secretary DDR&D & Chairman DRDO */}
            <RevealOnScroll delay={200} className="flex">
              <div className="bg-white border border-gray-200/80 hover:border-[#2C5E43]/40 w-full rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md">
                <div>
                  <span className="text-[#2C5E43] text-[9px] font-bold tracking-[0.2em] uppercase block mb-4 font-mono">
                    SECRETARY DDR&D AND CHAIRMAN DRDO
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">
                    Shri Rajesh Kumar Singh, IAS
                  </h3>
                  <p className="text-gray-500 text-xs font-light leading-relaxed">
                    SECRETARY, DEPARTMENT OF DEFENCE HAS ASSUMED THE ADDITIONAL CHARGE OF SECRETARY, DDR&D AND CHAIRMAN, DRDO
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-gray-100 text-[10px] text-gray-400 tracking-wide font-mono uppercase">
                  Department of Defence R&D
                </div>
              </div>
            </RevealOnScroll>

          </div>

          {/* Organizational Matrix Grid */}
          <div className="mb-24">
            <div className="text-center mb-12">
              <span className="text-[#C5A059] text-xs font-bold tracking-[0.25em] uppercase block mb-2 font-mono">
                ORGANIZATIONAL MATRIX
              </span>
              <h3 className="text-3xl font-bold text-gray-900 uppercase tracking-tight">
                Core Structural Divisions
              </h3>
              <div className="w-12 h-[2px] bg-[#C5A059] mx-auto mt-4"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MATRIX_NODES.map((node, idx) => {
                const NodeIcon = node.icon;
                return (
                  <div key={idx} className="bg-white border border-gray-200/80 hover:border-[#2C5E43]/40 rounded-xl p-6 transition-all duration-300 flex items-start gap-4 shadow-sm hover:shadow-md">
                    <div className="p-3 rounded-lg bg-[#2C5E43]/5 text-[#2C5E43] flex-shrink-0">
                      <NodeIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 mb-2 uppercase tracking-wide font-mono">
                        {node.name}
                      </h4>
                      <p className="text-gray-500 text-xs leading-relaxed font-light font-sans">
                        {node.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Directors General Grid */}
          <div className="mb-24">
            <div className="flex flex-col sm:flex-row gap-6 border-b border-gray-250 pb-6 mb-8 justify-between items-start sm:items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 tracking-tight uppercase mb-1">
                  DIRECTORS GENERAL
                </h3>
                <p className="text-[10px] text-gray-400 tracking-widest uppercase font-mono">
                  EXECUTIVE SCIENTIFIC & CLUSTER LEADERSHIP
                </p>
              </div>
              
              <div className="flex gap-2 bg-gray-100 p-1 rounded-full border border-gray-200/60">
                <button 
                  onClick={() => setActiveTab('technical')}
                  className={`px-5 py-2 rounded-full text-[10px] font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    activeTab === 'technical' 
                      ? 'bg-[#2C5E43] text-white shadow-sm' 
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <Shield className="w-3 h-3" /> Technical
                </button>
                
                <button 
                  onClick={() => setActiveTab('corporate')}
                  className={`px-5 py-2 rounded-full text-[10px] font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    activeTab === 'corporate' 
                      ? 'bg-[#2C5E43] text-white shadow-sm' 
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <Settings className="w-3 h-3" /> Corporate
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(activeTab === 'technical' ? TECHNICAL_DGS : CORPORATE_DGS).map((dg, idx) => (
                <div 
                  key={idx} 
                  className="bg-white border border-gray-200/80 hover:border-[#C5A059]/40 rounded-xl p-6 transition-all duration-300 flex flex-col justify-between min-h-[160px] shadow-sm hover:shadow-md"
                >
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#C5A059] block mb-2 font-mono">
                      {dg.cluster}
                    </span>
                    <h4 className="text-base font-bold text-gray-900 tracking-wide">
                      {dg.name}
                    </h4>
                  </div>
                  <p className="text-gray-400 text-xs font-light mt-4 pt-3 border-t border-gray-100">
                    {dg.design}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Nodal & Timestamp Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-200 pt-8 text-[11px] text-gray-500 font-light gap-4">
            <div className="flex items-center gap-2.5">
              <UserCheck className="w-4 h-4 text-[#C5A059]" />
              <span>
                Nodal Officer: <strong className="text-gray-700 font-semibold">Dr. Sanjai K Dwivedi</strong> (Scientist 'G' & Director)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#2C5E43]" />
              <span>Last Update: <strong className="text-gray-700 font-semibold">03 Jun 2026</strong></span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}