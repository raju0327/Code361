import React, { useState } from 'react';
import { 
  Building2, 
  Laptop, 
  CheckCircle2, 
  MapPin, 
  Users, 
  Clock, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Compass
} from 'lucide-react';

export default function DualExperienceHUD({ onOpenConsultModal, darkMode }) {
  const [selectedFormat, setSelectedFormat] = useState('hub');

  const onlinePerks = [
    "Learn from anywhere in India with flexible live schedules",
    "3 hours daily live mentorship sprints (Mon - Fri)",
    "CEO-led executive AI modules and real-time screen share",
    "3 to 12-month remote dual-track production internship at V-Accel",
    "24/7 LMS access with automated coding evaluation & recordings",
    "NASSCOM, NSDC and Skill India government recognized credentials",
    "Dedicated 1-on-1 placement manager and direct hiring drives"
  ];

  const campusPerks = [
    "Everything included in the Online Track PLUS:",
    "8,000 sq. ft. high-tech campus on 11th Floor, TIDEL Park, Chennai",
    "Elite 1:15 mentor-to-learner ratio (5x more individual attention)",
    "Work alongside live software engineers in the V-Accel campus incubator",
    "Dedicated physical developer workstation with dual displays",
    "In-person technical whiteboarding and peer programming sprints",
    "Direct face-to-face mock interviews with visiting HR directors",
    "90%+ course completion rate driven by professional environment"
  ];

  return (
    <section id="campus" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-500 text-xs font-bold uppercase tracking-wider mb-3">
            Practical Learning, Built Around Real Jobs
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Choose Your Learning Experience
          </h2>
          <p className={`mt-3 text-sm sm:text-base font-normal ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Whether you prefer immersive physical learning at TIDEL Park Chennai or flexible online mentorship from anywhere in India, you get the exact same industry-proven curriculum.
          </p>
        </div>

        {/* Side-by-Side Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Option 1: Online Immersive */}
          <div className={`rounded-3xl border p-8 flex flex-col justify-between transition-all duration-300 ${
            selectedFormat === 'online'
              ? 'ring-2 ring-rose-500 shadow-2xl scale-[1.01]'
              : 'hover:border-slate-700'
          } ${
            darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
                  <Laptop className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
                  Pan-India Access
                </span>
              </div>

              <h3 className={`text-2xl font-black ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Online Immersive Track
              </h3>
              <p className={`text-xs sm:text-sm mt-1 font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Master Modern Tech & AI From Anywhere in India
              </p>

              <div className={`my-6 p-4 rounded-2xl border text-xs grid grid-cols-2 gap-3 ${
                darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Live Sessions</span>
                  <span className="font-bold text-slate-200">3 Hours Daily (Mon-Fri)</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Internship</span>
                  <span className="font-bold text-cyan-400">Remote at V-Accel</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {onlinePerks.map((perk, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                    <span className={`text-xs sm:text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      {perk}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-800/40">
              <button
                onClick={() => {
                  setSelectedFormat('online');
                  onOpenConsultModal();
                }}
                className={`w-full py-3 rounded-xl border text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  darkMode 
                    ? 'border-slate-800 bg-slate-950 text-white hover:border-cyan-500 hover:text-cyan-400' 
                    : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-cyan-500 hover:text-cyan-600'
                }`}
              >
                <span>Select Online Immersive</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Option 2: The Hub - Campus Experience (TIDEL Park Chennai) */}
          <div className={`rounded-3xl border p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
            selectedFormat === 'hub'
              ? 'ring-2 ring-rose-500 shadow-2xl scale-[1.01]'
              : 'hover:border-slate-700'
          } ${
            darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950/40 border-rose-500/40' : 'bg-gradient-to-br from-rose-50/50 via-white to-slate-50 border-rose-200'
          }`}>
            
            {/* Top Recommended Tag */}
            <div className="absolute top-0 right-0 bg-gradient-to-l from-rose-600 to-brand-primary text-white text-[10px] font-black uppercase tracking-wider py-1.5 px-6 rounded-bl-2xl shadow-md">
              Most Popular • Elite Edge
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-rose-600/20 border border-rose-500/30 text-rose-500 flex items-center justify-center">
                  <Building2 className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-rose-400 font-bold bg-rose-500/10 border border-rose-500/20 px-3 py-1 rounded-full">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>TIDEL Park, Chennai</span>
                </div>
              </div>

              <h3 className={`text-2xl font-black ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                The Hub Campus Experience
              </h3>
              <p className={`text-xs sm:text-sm mt-1 font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                8,000 Sq. Ft. World-Class Hub on Floor 11, TIDEL Park
              </p>

              <div className={`my-6 p-4 rounded-2xl border text-xs grid grid-cols-2 gap-3 ${
                darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Mentor Ratio</span>
                  <span className="font-extrabold text-rose-500">1:15 Focused Attention</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Physical Internship</span>
                  <span className="font-extrabold text-emerald-400">On-Site at V-Accel</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {campusPerks.map((perk, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                    <span className={`text-xs sm:text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      {perk}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-800/40">
              <button
                onClick={() => {
                  setSelectedFormat('hub');
                  onOpenConsultModal();
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-600 via-brand-primary to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white text-xs sm:text-sm font-bold shadow-xl shadow-rose-600/30 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Book Free Campus Visit & Counseling</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
