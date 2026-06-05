import React, { useState } from 'react';
import { ArrowRight, X, Shield, Cpu, Zap, Activity, Anchor } from 'lucide-react';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import ScrollTextReveal from '../components/ScrollTextReveal';

const DIVISIONS = [
  {
    id: 'aeronautics',
    title: "Aeronautics",
    desc: "Dominating the skies with cutting-edge fighter aircraft, UAVs, and airborne early warning systems.",
    img: "/domain_jet.jpg",
    detailImg: "/innov_tejas.jpg",
    fullDesc: "DRDO's Aeronautical Systems division is tasked with the design, development, and system integration of military combat aircraft, unmanned aerial vehicles (UAVs), heavy aerial delivery systems, and airworthiness certification. By bridging advanced research with strategic manufacturing, it equips the Indian Armed Forces with state-of-the-art air platforms that guarantee air superiority in dynamic combat environments.",
    mandate: "Designing next-generation military aviation, rotary systems, and unmanned systems.",
    labs: [
      { name: "ADE", fullname: "Aeronautical Development Establishment" },
      { name: "ADRDE", fullname: "Aerial Delivery Research and Development Establishment" },
      { name: "CEMILAC", fullname: "Centre for Military Airworthiness and Certification" }
    ],
    innovations: ["Tejas LCA (Light Combat Aircraft)", "TAPAS UAV (Medium Altitude Long Endurance)", "NETRA AEW&C System", "AMCA (Advanced Medium Combat Aircraft)"],
    metrics: [
      { name: "Speed capabilities", value: "Mach 1.8+" },
      { name: "Operational Range", value: "1,000 km+" },
      { name: "Autonomous Systems", value: "Full Mission Capability" }
    ],
    icon: Zap
  },
  {
    id: 'naval',
    title: "Naval Systems",
    desc: "Securing maritime boundaries through advanced torpedoes, sonar systems, and stealth capabilities.",
    img: "/domain_ship.jpg",
    detailImg: "/innov_varunastra.jpg",
    fullDesc: "The Naval Systems & Materials division develops critical underwater weapons and marine technologies to safeguard India's extensive maritime boundaries and sea lanes of communication. This division is globally recognized for designing advanced heavyweight torpedoes, active-passive submarine sonar arrays, acoustic countermeasure decoys, and specialized stealth composite alloys built to withstand extreme marine environments.",
    mandate: "Developing marine technology, underwater weapons, sonar arrays, and marine propulsion systems.",
    labs: [
      { name: "NPOL", fullname: "Naval Physical & Oceanographic Laboratory" },
      { name: "NSTL", fullname: "Naval Science & Technological Laboratory" },
      { name: "DMRL", fullname: "Defence Metallurgical Research Laboratory" }
    ],
    innovations: ["Varunastra Heavyweight Torpedo", "Maareech Advanced Torpedo Decoy System", "Ushus Sonar for Submarines", "Marine Stealth Composite Materials"],
    metrics: [
      { name: "Depth Range", value: "Deep sea stealth" },
      { name: "Sonar Capability", value: "Active-passive array" },
      { name: "Corrosion Resistance", value: "Advanced Metallurgy" }
    ],
    icon: Anchor
  },
  {
    id: 'combat-vehicles',
    title: "Combat Vehicles",
    desc: "Ground superiority powered by next-generation main battle tanks and autonomous armored vehicles.",
    img: "/domain_tank.jpg",
    detailImg: "/advanced_combat_vehicle.jpg",
    fullDesc: "The Armament and Combat Engineering division designs and deploys the armored power that secures India's land borders. Focusing on the triad of superior firepower, modular composite armor protection, and extreme cross-country mobility, this division engineers battle tanks, high-mobility infantry support vehicles, autonomous ground combat platforms, and rapid tactical bridging systems.",
    mandate: "Engineering armored battle tanks, infantry combat vehicles, and support machinery.",
    labs: [
      { name: "CVRDE", fullname: "Combat Vehicles Research & Development Establishment" },
      { name: "VRDE", fullname: "Vehicle Research & Development Establishment" },
      { name: "R&DE Engineers", fullname: "Research & Development Establishment (Engineers)" }
    ],
    innovations: ["Arjun MBT Mk1A", "Abhay Infantry Combat Vehicle", "Wheeled Armoured Platform (WhAP)", "Sarvatra Multi-span Bridging System"],
    metrics: [
      { name: "Armor Standard", value: "Kanchan Composite" },
      { name: "Main Armament", value: "120mm rifled gun" },
      { name: "All-terrain Speed", value: "60+ km/h" }
    ],
    icon: Shield
  },
  {
    id: 'strategic-missiles',
    title: "Strategic Missiles",
    desc: "The ultimate deterrence. Intercontinental ballistic systems delivering unparalleled precision and range.",
    img: "/strategic_missile_system.jpg",
    detailImg: "/innov_agni.jpg",
    fullDesc: "The Missiles and Strategic Systems division stands as India's premier deterrence technology cluster. It designs, manufactures, and integrates comprehensive air-defence shields, surface-to-air, air-to-air, anti-tank guided missiles, and long-range intercontinental ballistic missile systems equipped with advanced inertial guidance systems.",
    mandate: "Formulating deterrence technologies, solid-liquid propulsion, and inertial guidance systems.",
    labs: [
      { name: "ASL", fullname: "Advanced Systems Laboratory" },
      { name: "DRDL", fullname: "Defence Research & Development Laboratory" },
      { name: "RCI", fullname: "Research Centre Imarat" }
    ],
    innovations: ["Agni-V ICBM (Range 5000+ km)", "Akash SAM Air Defence Shield", "Nag Fire-and-Forget ATGM", "Astra Beyond-Visual-Range Missile"],
    metrics: [
      { name: "Strike Range", value: "5,000+ km" },
      { name: "Top Velocity", value: "Mach 5+ Hypersonic" },
      { name: "Target Locks", value: "Multi-target tracking" }
    ],
    icon: Activity
  }
];

export default function DivisionsPage() {
  const [selectedDivision, setSelectedDivision] = useState(null);

  return (
    <div className="bg-[#F4F4F5] min-h-screen">
      
      {/* Custom Styles for Cinematic Cyber HUD Design */}
      <style>
        {`
          .glass-card {
            background: rgba(11, 18, 14, 0.4);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.04);
          }
          .hud-corner-tl {
            position: absolute;
            top: -1px;
            left: -1px;
            width: 12px;
            height: 12px;
            border-top: 2px solid #C5A059;
            border-left: 2px solid #C5A059;
          }
          .hud-corner-tr {
            position: absolute;
            top: -1px;
            right: -1px;
            width: 12px;
            height: 12px;
            border-top: 2px solid #C5A059;
            border-right: 2px solid #C5A059;
          }
          .hud-corner-bl {
            position: absolute;
            bottom: -1px;
            left: -1px;
            width: 12px;
            height: 12px;
            border-bottom: 2px solid #C5A059;
            border-left: 2px solid #C5A059;
          }
          .hud-corner-br {
            position: absolute;
            bottom: -1px;
            right: -1px;
            width: 12px;
            height: 12px;
            border-bottom: 2px solid #C5A059;
            border-right: 2px solid #C5A059;
          }
          .scan-effect {
            position: relative;
            overflow: hidden;
          }
          .scan-effect::after {
            content: '';
            position: absolute;
            top: -100%;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(to bottom, transparent, rgba(44, 94, 67, 0.08), transparent);
            animation: scan 6s linear infinite;
            pointer-events: none;
          }
          @keyframes scan {
            0% { top: -100%; }
            100% { top: 100%; }
          }
        `}
      </style>

      {/* Auto-play Intro Header */}
      <ScrollTextReveal />

      {/* Main Divisions Content */}
      <section className="py-24 px-6 md:px-16 relative z-20 bg-white rounded-t-[40px] md:rounded-t-[60px] shadow-[0_-20px_40px_rgba(0,0,0,0.03)] border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto">
          <RevealOnScroll className="mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-[#111] uppercase">OUR DIVISIONS</h1>
            <p className="text-gray-500 font-light text-xl max-w-2xl">Engineered for absolute superiority across every theater of operation. Built for land, sea, air, and space without compromise.</p>
          </RevealOnScroll>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {DIVISIONS.map((div, i) => (
              <RevealOnScroll key={i} delay={i * 100}>
                <div 
                  onClick={() => setSelectedDivision(i)}
                  className="rounded-2xl overflow-hidden bg-[#F4F4F5] group border border-transparent hover:border-[#2C5E43] hover:shadow-2xl transition-all duration-500 cursor-pointer"
                >
                  <div className="h-[350px] overflow-hidden relative">
                    <img src={div.img} alt={div.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
                  </div>
                  <div className="p-10 flex flex-col justify-between min-h-[220px]">
                    <div>
                      <h3 className="text-3xl font-bold text-[#111] mb-4 tracking-tight uppercase group-hover:text-[#2C5E43] transition-colors">{div.title}</h3>
                      <p className="text-gray-500 font-light text-lg leading-relaxed">{div.desc}</p>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setSelectedDivision(i); }}
                      className="mt-8 flex items-center gap-3 text-black font-semibold hover:text-[#2C5E43] transition-colors self-start"
                    >
                      Explore Division <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal Overlay */}
      {selectedDivision !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
          <div className="relative w-full max-w-5xl bg-[#0a100d] text-white rounded-3xl overflow-hidden border border-[#C5A059]/30 shadow-2xl p-6 md:p-10 max-h-[90vh] overflow-y-auto scan-effect">
            
            {/* HUD corner borders */}
            <div className="hud-corner-tl"></div>
            <div className="hud-corner-tr"></div>
            <div className="hud-corner-bl"></div>
            <div className="hud-corner-br"></div>
            
            {/* Close button */}
            <button 
              onClick={() => setSelectedDivision(null)} 
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 hover:border-[#C5A059] text-white hover:text-[#C5A059] hover:rotate-90 transition-all duration-300 z-50 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Grid Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 mt-4 text-left">
              {/* Left Column (Images & Core Metrics) */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="h-[250px] md:h-[320px] rounded-2xl overflow-hidden relative border border-white/5 shadow-inner">
                  <img src={DIVISIONS[selectedDivision].detailImg} alt={DIVISIONS[selectedDivision].title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a100d] via-transparent to-transparent"></div>
                  {/* Pulsing scanning dot */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-black/60 rounded-full border border-[#C5A059]/40 text-[#C5A059] font-mono text-[9px] tracking-widest uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse"></span>
                    SECURE SPEC SCAN
                  </div>
                </div>

                {/* Metrics Panel */}
                <div className="bg-[#131b17]/50 rounded-2xl p-6 border border-white/5 space-y-4">
                  <h4 className="text-xs font-bold text-[#C5A059] tracking-widest uppercase font-mono mb-2">DIVISION TELEMETRY</h4>
                  {DIVISIONS[selectedDivision].metrics.map((metric, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-gray-400 text-xs font-light">{metric.name}</span>
                      <span className="text-white text-xs font-mono font-bold">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column (Mandate, Description, Labs, Innovations) */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div>
                  <span className="text-[#C5A059] text-xs font-bold tracking-[0.25em] uppercase block mb-1 font-mono">
                    TACTICAL DIVISION SUMMARY
                  </span>
                  <h2 className="text-4xl font-extrabold text-white tracking-tight uppercase mb-4">
                    {DIVISIONS[selectedDivision].title}
                  </h2>
                  <p className="text-white font-medium text-sm leading-relaxed border-l-2 border-[#2C5E43] pl-4 italic text-gray-300">
                    {DIVISIONS[selectedDivision].mandate}
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-gray-400 tracking-wider uppercase font-mono">OPERATIONAL BRIEF</h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-light font-sans">
                    {DIVISIONS[selectedDivision].fullDesc}
                  </p>
                </div>

                {/* Labs */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-gray-400 tracking-wider uppercase font-mono">KEY LABORATORIES INVOLVED</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {DIVISIONS[selectedDivision].labs.map((lab, idx) => (
                      <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 hover:border-[#2C5E43]/40 transition-colors">
                        <span className="text-[#C5A059] font-bold text-xs font-mono block mb-1">{lab.name}</span>
                        <span className="text-[10px] text-gray-400 font-light leading-snug block">{lab.fullname}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Innovations */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-gray-400 tracking-wider uppercase font-mono">FLAGSHIP PROJECTS & INNOVATIONS</h3>
                  <div className="flex flex-wrap gap-2">
                    {DIVISIONS[selectedDivision].innovations.map((innov, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-[#2C5E43]/20 rounded-full border border-[#2C5E43]/30 text-emerald-400 text-xs font-medium tracking-wide">
                        {innov}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
