import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, X, Loader2, ArrowRight, MessageSquare } from 'lucide-react';
import { callGemini } from '../utils/gemini';

export default function IntelAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Welcome to the DRDO portal. I am the Intel Assistant. How can I help you understand our defense technologies today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const systemPrompt = "You are the DRDO Intel Assistant, an AI guide for the DRDO showcase website. You help users understand Indian defense tech, history, and innovations. Keep answers concise, professional, strictly unclassified, and highly accessible.";
    
    const response = await callGemini(userMsg, systemPrompt);
    
    setMessages(prev => [...prev, { role: 'assistant', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end relative">
      {isOpen && (
        <div className="bg-white border border-gray-200 shadow-2xl rounded-2xl w-[350px] h-[500px] mb-4 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-[#111] text-white p-4 flex justify-between items-center border-b border-[#2C5E43]/35">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#C5A059] rounded-full animate-pulse"></div>
              <span className="font-bold text-sm tracking-widest uppercase">Intel Assistant <Sparkles className="w-3 h-3 inline text-[#C5A059]"/></span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white hover:rotate-90 transition-all duration-300">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Messages */}
          <div className="flex-grow p-4 overflow-y-auto bg-[#F4F4F5] flex flex-col gap-3">
            {messages.map((msg, idx) => (
              <div key={idx} className={`max-w-[85%] p-3 rounded-xl text-sm ${msg.role === 'user' ? 'bg-[#2C5E43] text-white self-end rounded-tr-sm shadow-sm' : 'bg-white border border-gray-200 text-[#111] self-start rounded-tl-sm shadow-sm'}`}>
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div className="bg-white border border-gray-200 text-gray-500 self-start p-3 rounded-xl rounded-tl-sm text-sm flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#2C5E43]" /> Analyzing...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-200 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about DRDO..."
              className="flex-grow bg-[#F4F4F5] rounded-full px-4 py-2 text-sm outline-none border border-transparent focus:border-[#2C5E43] transition-colors text-black placeholder-gray-400"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="w-10 h-10 rounded-full bg-[#111] flex items-center justify-center text-[#C5A059] hover:bg-[#2C5E43] hover:text-white transition-colors disabled:opacity-50"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Toggle Wrapper with Radar Pulse rings */}
      <div className="relative">
        {!isOpen && (
          <div className="absolute inset-0 bg-[#2C5E43] rounded-full animate-radar pointer-events-none"></div>
        )}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 relative z-10 ${isOpen ? 'bg-[#111] text-white border border-gray-800' : 'bg-[#2C5E43] text-white hover:bg-[#1E3F2E]'}`}
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6 fill-current animate-pulse" />}
        </button>
      </div>
    </div>
  );
}
