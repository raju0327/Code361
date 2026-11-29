import React, { useState } from 'react';
import { 
  Briefcase, 
  Search, 
  MapPin, 
  TrendingUp, 
  Sparkles, 
  ArrowRight, 
  Filter, 
  Clock, 
  Building,
  CheckCircle2,
  Cpu
} from 'lucide-react';

export default function LiveJobRadar({ 
  jobs = [], 
  courses = [], 
  onSelectCourse, 
  onOpenConsultModal, 
  darkMode 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState('all');
  const [minSalary, setMinSalary] = useState(0);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = 
      job.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTech = selectedTech === 'all' || job.techStack.some(t => t.toLowerCase().includes(selectedTech.toLowerCase()));

    return matchesSearch && matchesTech;
  });

  return (
    <section id="jobs" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Live Partner Openings
            </div>
            <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Today’s Live Opportunities
            </h2>
            <p className={`mt-2 text-sm sm:text-base font-normal max-w-2xl ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Skip generic academics. Train for active production roles within our 250+ partner network, where our curriculum is synchronized daily with real hiring demands.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-bold text-slate-400">Powered by</span>
            <span className="px-2.5 py-1 rounded-xl bg-rose-600/20 border border-rose-500/30 text-rose-500 text-xs font-black tracking-wide">
              HireAccel™ Intelligence
            </span>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className={`p-4 rounded-3xl border mb-8 backdrop-blur-xl ${
          darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by role, stack (React, Python, AWS, QA, Figma)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-11 pr-4 py-3 rounded-2xl text-xs sm:text-sm font-medium outline-none transition-all ${
                  darkMode 
                    ? 'bg-slate-950/80 text-white placeholder-slate-500 border border-slate-800 focus:border-rose-500' 
                    : 'bg-slate-50 text-slate-900 placeholder-slate-400 border border-slate-200 focus:border-rose-500'
                }`}
              />
            </div>

            {/* Quick Tech Tag Filters */}
            <div className="md:col-span-6 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Popular:</span>
              {['all', 'React', 'Python', 'Java', 'AWS', 'Selenium', 'Figma'].map((tech) => (
                <button
                  key={tech}
                  onClick={() => setSelectedTech(tech)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedTech === tech
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                      : darkMode
                        ? 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                        : 'bg-slate-100 text-slate-600 border border-slate-200 hover:text-slate-950'
                  }`}
                >
                  {tech === 'all' ? 'All Roles' : tech}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Live Jobs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => {
            const matchingCourse = courses.find(c => c.id === job.matchingCourseId);
            return (
              <div
                key={job.id}
                className={`group rounded-3xl border p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                  darkMode 
                    ? 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:shadow-black/60' 
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-slate-200'
                }`}
              >
                <div>
                  
                  {/* Top Bar: Urgency & CTC */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
                      <Clock className="w-3 h-3" />
                      {job.urgency}
                    </span>
                    <span className="text-xs font-black text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-lg">
                      {job.ctc}
                    </span>
                  </div>

                  {/* Role Title & Company */}
                  <h3 className={`text-lg font-extrabold group-hover:text-rose-500 transition-colors ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {job.role}
                  </h3>
                  
                  <div className="flex items-center gap-2 mt-1 text-xs text-slate-400 font-medium">
                    <Building className="w-3.5 h-3.5 text-slate-500" />
                    <span>{job.company}</span>
                    <span>•</span>
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{job.location}</span>
                  </div>

                  {/* Description */}
                  <p className={`text-xs mt-3 line-clamp-2 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {job.description}
                  </p>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {job.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                          darkMode 
                            ? 'bg-slate-950/80 border-slate-800 text-slate-300' 
                            : 'bg-slate-100 border-slate-200 text-slate-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Bottom Action Section */}
                <div className="pt-6 mt-6 border-t border-slate-800/40">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {job.openings} Active Openings
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      Exp: {job.experience}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {matchingCourse && (
                      <button
                        onClick={() => onSelectCourse(matchingCourse)}
                        className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold transition-all text-center ${
                          darkMode
                            ? 'border-slate-800 bg-slate-950/80 text-rose-400 hover:border-rose-500 hover:bg-rose-500/10'
                            : 'border-slate-200 bg-slate-50 text-rose-600 hover:border-rose-500 hover:bg-rose-50'
                        }`}
                      >
                        Map Curriculum
                      </button>
                    )}
                    <button
                      onClick={onOpenConsultModal}
                      className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white text-xs font-bold shadow-md shadow-rose-600/30 transition-all text-center flex items-center justify-center gap-1 active:scale-95"
                    >
                      <span>Train for Role</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-sm text-slate-400 font-semibold">No job roles found matching your query.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedTech('all'); }}
              className="mt-3 text-xs text-rose-500 font-bold underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
