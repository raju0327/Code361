import React from 'react';
import { Home, GraduationCap, Compass, Briefcase, PhoneCall, Sparkles } from 'lucide-react';

export default function MobileBottomBar({ onOpenConsultModal }) {
  return (
    <div className="lg:hidden fixed bottom-3 left-4 right-4 z-40 bg-slate-950/90 backdrop-blur-xl border border-slate-800 shadow-2xl rounded-2xl px-3 py-2 flex items-center justify-around text-slate-400">
      <a 
        href="#" 
        className="flex flex-col items-center gap-1 text-[10px] font-semibold hover:text-white"
      >
        <Home className="w-4 h-4 text-rose-500" />
        <span>Home</span>
      </a>

      <a 
        href="#courses" 
        className="flex flex-col items-center gap-1 text-[10px] font-semibold hover:text-white"
      >
        <GraduationCap className="w-4 h-4 text-cyan-400" />
        <span>Courses</span>
      </a>

      <a 
        href="#tracks" 
        className="flex flex-col items-center gap-1 text-[10px] font-semibold hover:text-white"
      >
        <Compass className="w-4 h-4 text-amber-400" />
        <span>Tracks</span>
      </a>

      <a 
        href="#jobs" 
        className="flex flex-col items-center gap-1 text-[10px] font-semibold hover:text-white"
      >
        <Briefcase className="w-4 h-4 text-emerald-400" />
        <span>Jobs</span>
      </a>

      <button
        onClick={onOpenConsultModal}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 text-white text-[11px] font-bold shadow-md shadow-rose-600/30"
      >
        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
        <span>Consult</span>
      </button>
    </div>
  );
}
