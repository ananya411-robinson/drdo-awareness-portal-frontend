import React, { useState, useEffect } from 'react';
import { Search, User, Menu } from 'lucide-react';

// Import Pages
import HomePage from './pages/HomePage';
import DivisionsPage from './pages/DivisionsPage';
import InnovationsPage from './pages/InnovationsPage';
import AboutPage from './pages/AboutPage';

// Import Components
import IntelAssistant from './components/IntelAssistant';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top when changing pages
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navClass = (page) => `hover:text-[#2C5E43] transition-all duration-300 cursor-pointer relative py-1 ${currentPage === page ? 'text-[#2C5E43] font-semibold' : ''}`;

  return (
    <div className="min-h-screen bg-white font-sans text-[#111] selection:bg-[#2C5E43] selection:text-white overflow-x-hidden">
      
      {/* Dynamic CSS for Animations */}
      <style>
        {`
          @keyframes floatParticle {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }
          .animate-float {
            animation: floatParticle 4s ease-in-out infinite;
          }
        `}
      </style>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled || currentPage !== 'home' ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'} px-6 md:px-16`}>
        <div className="max-w-[1400px] mx-auto flex justify-between items-center text-sm font-medium">
          
          {/* Left Links */}
          <div className={`hidden md:flex space-x-8 ${isScrolled || currentPage !== 'home' ? 'text-gray-600' : 'text-white/90 drop-shadow-md'}`}>
            <span onClick={() => setCurrentPage('home')} className={navClass('home')}>
              Home
              <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059] rounded-full transition-transform duration-300 ${currentPage === 'home' ? 'scale-x-100' : 'scale-x-0'} origin-left`}></span>
            </span>
            <span onClick={() => setCurrentPage('divisions')} className={navClass('divisions')}>
              Divisions
              <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059] rounded-full transition-transform duration-300 ${currentPage === 'divisions' ? 'scale-x-100' : 'scale-x-0'} origin-left`}></span>
            </span>
            <span onClick={() => setCurrentPage('innovations')} className={navClass('innovations')}>
              Innovations
              <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059] rounded-full transition-transform duration-300 ${currentPage === 'innovations' ? 'scale-x-100' : 'scale-x-0'} origin-left`}></span>
            </span>
            <span onClick={() => setCurrentPage('about')} className={navClass('about')}>
              About Us
              <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059] rounded-full transition-transform duration-300 ${currentPage === 'about' ? 'scale-x-100' : 'scale-x-0'} origin-left`}></span>
            </span>
          </div>

          {/* Logo */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95" onClick={() => setCurrentPage('home')}>
             <img 
               src="/drdo-seeklogo.png" 
               alt="DRDO Logo" 
               className={`transition-all duration-500 ${isScrolled || currentPage !== 'home' ? 'h-8' : 'h-11 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]'}`} 
             />
          </div>

          {/* Icons */}
          <div className={`flex items-center space-x-6 ${isScrolled || currentPage !== 'home' ? 'text-black' : 'text-white drop-shadow-md'}`}>
            <Search className="w-5 h-5 cursor-pointer hover:text-[#2C5E43] hover:scale-110 active:scale-95 transition-all duration-300" />
            <User className="w-5 h-5 cursor-pointer hover:text-[#2C5E43] hover:scale-110 active:scale-95 transition-all duration-300" />
            <div className="w-5 h-5 cursor-pointer flex items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-300">
              <div className="w-4 h-4 border-2 border-current rounded-sm"></div>
            </div>
            <Menu className="w-6 h-6 cursor-pointer md:hidden hover:text-[#2C5E43] transition-colors" />
          </div>
        </div>
      </nav>

      <main>
        {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
        {currentPage === 'divisions' && <DivisionsPage />}
        {currentPage === 'innovations' && <InnovationsPage />}
        {currentPage === 'about' && <AboutPage setCurrentPage={setCurrentPage} />}
      </main>

      {/* Floating AI Assistant */}
      <IntelAssistant />

      {/* --- FOOTER --- */}
      <footer className="bg-[#EAEAEA] pt-24 pb-8 px-6 md:px-16 text-[#111]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 mb-24">
            
            {/* Left: Subscribe */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2 mb-8 group cursor-pointer">
                <div className="w-6 h-6 bg-[#2C5E43] rotate-45 rounded-sm group-hover:rotate-[135deg] transition-all duration-700"></div>
                <span className="text-xl font-bold tracking-tight">DRDO</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-8 max-w-sm">
                Subscribe to our newsletter to stay in touch with the latest.
              </h3>
              
              <div className="flex gap-2 max-w-md">
                <input 
                  type="email" 
                  placeholder="Your Email..." 
                  className="bg-white rounded-full px-6 py-3 flex-grow outline-none border border-transparent focus:border-[#2C5E43] text-sm shadow-sm transition-colors" 
                />
                <button className="btn-tactical bg-[#2C5E43] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#1E3F2E] hover:scale-[1.03] active:scale-[0.97] hover:shadow-[0_4px_15px_rgba(44,94,67,0.3)] transition-all duration-300 text-sm shadow-sm">
                  Subscribe
                </button>
              </div>

              <div className="flex gap-4 mt-12 text-gray-400">
                <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:text-black hover:border-black cursor-pointer transition-all">f</div>
                <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:text-black hover:border-black cursor-pointer transition-all">t</div>
                <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:text-black hover:border-black cursor-pointer transition-all">in</div>
                <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:text-black hover:border-black cursor-pointer transition-all">ig</div>
              </div>
            </div>
            
            {/* Empty center spacing */}
            <div className="hidden md:block md:col-span-3"></div>

            {/* Right: Links */}
            <div className="md:col-span-2">
              <h4 className="font-bold mb-6 text-sm">Navigations</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-bold mb-6 text-sm">Resources</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">Help center</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-black transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Directorates</a></li>
              </ul>
            </div>
            
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 pt-8 border-t border-gray-300">
            <p>© {new Date().getFullYear()} DRDO. All rights reserved.</p>
            <div className="flex gap-2 mt-4 md:mt-0 opacity-50">
               {/* Mock Payment/Partner Icons */}
               <div className="w-8 h-5 bg-gray-300 rounded px-1 flex items-center justify-center">v</div>
               <div className="w-8 h-5 bg-gray-300 rounded px-1 flex items-center justify-center">m</div>
               <div className="w-8 h-5 bg-gray-300 rounded px-1 flex items-center justify-center">p</div>
            </div>
          </div>
        </div>
      </footer>
      
    </div>
  );
}