import React from 'react';
import { Building2, Sparkles } from 'lucide-react';

export default function PartnerWall({ partners = [], darkMode }) {
  // Double array for seamless infinite marquee loop
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="py-16 relative overflow-hidden">
      
      {/* Background Subtle Gradient */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
          Corporate Ecosystem
        </div>
        <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Companies Actively Hiring Coding 361 Graduates
        </h2>
        <p className={`mt-2 text-xs sm:text-sm max-w-xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Engage with an active network of 250+ tech firms, IT MNCs, and AI product startups through our direct recruiter dashboard.
        </p>
      </div>

      {/* Infinite Marquee Track 1 (Leftwards) */}
      <div className="relative w-full overflow-hidden flex items-center py-2 mask-linear">
        <div className="flex gap-4 animate-marquee whitespace-nowrap min-w-full">
          {duplicatedPartners.map((partner, idx) => (
            <div
              key={idx}
              className={`inline-flex items-center gap-3 px-5 py-3 rounded-2xl border shrink-0 transition-transform hover:scale-105 ${
                darkMode 
                  ? 'bg-slate-900/80 border-slate-800 text-white shadow-lg shadow-black/40' 
                  : 'bg-white border-slate-200 text-slate-800 shadow-md shadow-slate-200'
              }`}
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-xs">
                {partner.name.charAt(0)}
              </div>
              <div className="text-left">
                <div className="text-xs font-extrabold tracking-tight leading-none">{partner.name}</div>
                <div className="text-[10px] text-slate-400 mt-1">{partner.category}</div>
              </div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-rose-500 bg-rose-500/10 px-1.5 py-0.5 rounded ml-1">
                {partner.badge}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Infinite Marquee Track 2 (Rightwards Reverse) */}
      <div className="relative w-full overflow-hidden flex items-center py-2 mt-3 mask-linear">
        <div className="flex gap-4 animate-marquee-reverse whitespace-nowrap min-w-full">
          {duplicatedPartners.slice().reverse().map((partner, idx) => (
            <div
              key={idx}
              className={`inline-flex items-center gap-3 px-5 py-3 rounded-2xl border shrink-0 transition-transform hover:scale-105 ${
                darkMode 
                  ? 'bg-slate-900/80 border-slate-800 text-white shadow-lg shadow-black/40' 
                  : 'bg-white border-slate-200 text-slate-800 shadow-md shadow-slate-200'
              }`}
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-xs">
                {partner.name.charAt(0)}
              </div>
              <div className="text-left">
                <div className="text-xs font-extrabold tracking-tight leading-none">{partner.name}</div>
                <div className="text-[10px] text-slate-400 mt-1">{partner.category}</div>
              </div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded ml-1">
                Hiring Now
              </span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
