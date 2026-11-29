import React, { useState } from 'react';
import { 
  Compass, 
  GraduationCap, 
  Heart, 
  Clock, 
  Repeat, 
  Briefcase, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  TrendingUp
} from 'lucide-react';

export default function TrackSelector({ 
  tracks = [], 
  courses = [], 
  onSelectCourse, 
  onOpenConsultModal, 
  darkMode 
}) {
  const [activeTrackId, setActiveTrackId] = useState(tracks[0]?.id || 'freshers');

  const activeTrack = tracks.find(t => t.id === activeTrackId) || tracks[0];

  const getTrackIcon = (id) => {
    switch (id) {
      case 'freshers': return GraduationCap;
      case 'women': return Heart;
      case 'career-gap': return Clock;
      case 'non-it': return Repeat;
      case 'experienced': return Briefcase;
      default: return Compass;
    }
  };

  return (
    <section id="tracks" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-3">
            Tailored Career Paths
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Explore Our Specialized Career Tracks
          </h2>
          <p className={`mt-3 text-sm sm:text-base font-normal ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            One size never fits all. We tailor your curriculum, internship duration, and mentor guidance to your exact background and career goals.
          </p>
        </div>

        {/* Track Selection Tabs */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 no-scrollbar mb-8">
          {tracks.map((track) => {
            const Icon = getTrackIcon(track.id);
            const isActive = track.id === activeTrackId;
            return (
              <button
                key={track.id}
                onClick={() => setActiveTrackId(track.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 border ${
                  isActive
                    ? 'bg-rose-600 text-white border-rose-500 shadow-lg shadow-rose-600/30 scale-102'
                    : darkMode
                      ? 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-slate-950'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-rose-500'}`} />
                <span>{track.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Track Detailed View */}
        {activeTrack && (
          <div className={`rounded-3xl border p-6 sm:p-10 shadow-2xl relative overflow-hidden backdrop-blur-xl ${
            darkMode 
              ? 'bg-slate-900/80 border-slate-800 shadow-black/80' 
              : 'bg-white border-slate-200 shadow-slate-200'
          }`}>
            
            {/* Header of Active Track */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-slate-800/40">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${activeTrack.bgHighlight}`}>
                    {activeTrack.badge}
                  </span>
                  <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                    {activeTrack.successMetric}
                  </span>
                </div>
                <h3 className={`text-2xl sm:text-3xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {activeTrack.name}
                </h3>
                <p className={`text-sm sm:text-base mt-1 font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {activeTrack.tagline}
                </p>
              </div>

              {/* Salary Expectation Card */}
              <div className={`p-4 rounded-2xl border shrink-0 text-left lg:text-right ${
                darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="text-xs font-bold uppercase text-slate-400">Typical Starting CTC</div>
                <div className="text-2xl sm:text-3xl font-black text-rose-500 mt-0.5">
                  {activeTrack.typicalStartingCTC}
                </div>
                <div className="text-[11px] text-emerald-400 font-medium">Guaranteed Placement Support</div>
              </div>
            </div>

            {/* Grid: Challenges vs Coding 361 Edge */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-8">
              
              {/* Challenges Column */}
              <div className={`p-6 rounded-2xl border ${
                darkMode ? 'bg-slate-950/40 border-slate-800/60' : 'bg-rose-50/40 border-rose-100'
              }`}>
                <div className="flex items-center gap-2 mb-4 text-rose-500 font-bold text-sm uppercase tracking-wider">
                  <AlertCircle className="w-4 h-4" />
                  <span>Common Challenges You May Be Facing</span>
                </div>
                <div className="space-y-3">
                  {activeTrack.challengesFaced.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></div>
                      <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coding 361 Edge Column */}
              <div className={`p-6 rounded-2xl border ${
                darkMode ? 'bg-slate-950/40 border-slate-800/60' : 'bg-emerald-50/40 border-emerald-100'
              }`}>
                <div className="flex items-center gap-2 mb-4 text-emerald-400 font-bold text-sm uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>How Coding 361 Solves This For You</span>
                </div>
                <div className="space-y-3">
                  {activeTrack.theCoding361Edge.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0"></div>
                      <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Recommended Programs for this track */}
            <div className="pt-4 pb-6 border-t border-slate-800/40">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <h4 className={`text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2`}>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Recommended Programs for {activeTrack.name}
                </h4>
                <span className="text-xs text-rose-400 font-semibold">Click any program to inspect full curriculum</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeTrack.recommendedCourses.map((courseId) => {
                  const course = courses.find(c => c.id === courseId);
                  if (!course) return null;
                  return (
                    <div
                      key={course.id}
                      onClick={() => onSelectCourse(course)}
                      className={`p-4 rounded-2xl border cursor-pointer group transition-all duration-200 hover:-translate-y-1 ${
                        darkMode 
                          ? 'bg-slate-950/70 border-slate-800 hover:border-rose-500/50' 
                          : 'bg-slate-50 border-slate-200 hover:border-rose-500/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded">
                          {course.duration}
                        </span>
                        <span className="text-xs font-extrabold text-emerald-400">
                          {course.avgSalary}
                        </span>
                      </div>
                      <h5 className={`text-sm font-bold group-hover:text-rose-500 transition-colors ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {course.title}
                      </h5>
                      <div className="flex items-center justify-between mt-3 text-xs text-slate-400 font-medium">
                        <span>{course.format}</span>
                        <span className="text-rose-400 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-bold">
                          View Syllabus →
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Alumni Quote & Consultation CTA */}
            <div className={`mt-6 p-6 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-6 ${
              darkMode ? 'bg-slate-950/90 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-rose-600/20 border border-rose-500/40 flex items-center justify-center text-rose-500 font-bold text-lg shrink-0">
                  “
                </div>
                <div>
                  <p className={`text-xs sm:text-sm italic leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    "{activeTrack.alumniQuote}"
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-xs">
                    <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {activeTrack.alumniName}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="text-rose-400 font-semibold">{activeTrack.alumniRole}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={onOpenConsultModal}
                className="w-full md:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white text-xs sm:text-sm font-bold shadow-lg shadow-rose-600/30 whitespace-nowrap active:scale-95 transition-all shrink-0 flex items-center justify-center gap-2"
              >
                <span>Discuss My Eligibility</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
