import React, { useState } from 'react';
import { 
  Star, 
  Quote, 
  CheckCircle2, 
  TrendingUp, 
  Building, 
  ArrowRight,
  ShieldCheck,
  Play
} from 'lucide-react';

export default function StudentStories({ 
  testimonials = [], 
  onOpenConsultModal, 
  darkMode 
}) {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Reviews' },
    { id: 'Career Gap Switcher', label: 'Career Gap Overcomers' },
    { id: 'Women in Tech', label: 'Women in Tech' },
    { id: 'Freshers & College Grads', label: 'College Freshers' },
    { id: 'Non-IT to IT Career Switcher', label: 'Non-IT to IT' },
    { id: 'Experienced IT Professional', label: 'Experienced Switchers' }
  ];

  const filtered = selectedFilter === 'all'
    ? testimonials
    : testimonials.filter(t => t.track === selectedFilter);

  return (
    <section id="reviews" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
            Real Career Transformations
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Hear Real Learning from Our Students
          </h2>
          <p className={`mt-3 text-sm sm:text-base font-normal ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Over 2,500+ professionals have transformed their careers with Coding 361. Read their verified journeys across tech roles.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-6">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  selectedFilter === f.id
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30 scale-105'
                    : darkMode
                      ? 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                      : 'bg-slate-100 text-slate-600 border border-slate-200 hover:text-slate-950'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <div
              key={item.id}
              className={`rounded-3xl border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                darkMode 
                  ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:shadow-black/60' 
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-slate-200'
              }`}
            >
              <div>
                
                {/* Top: Hike Badge & Stars */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {item.hike}
                  </span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Quote Text */}
                <p className={`text-xs sm:text-sm italic leading-relaxed mb-6 ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  “{item.story}”
                </p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1 mb-6">
                  {item.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                        darkMode ? 'bg-slate-950 text-slate-400 border border-slate-800' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>

              {/* Alumni Card Footer */}
              <div className="pt-4 border-t border-slate-800/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-rose-500 shadow-md"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200";
                    }}
                  />
                  <div>
                    <h4 className={`text-sm font-extrabold flex items-center gap-1.5 ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      <span>{item.name}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                    </h4>
                    <p className="text-[11px] font-bold text-rose-500">{item.rolePlaced}</p>
                    <p className="text-[10px] text-slate-400">{item.companyPlaced}</p>
                  </div>
                </div>

                {/* Package Tag */}
                <div className="text-right">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Package</div>
                  <div className="text-xs font-black text-emerald-400">{item.packageAfter}</div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className={`mt-12 p-6 rounded-3xl border flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left ${
          darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div>
            <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Want to see your name on our placement wall next?
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Book a free strategy session with our placement director.
            </p>
          </div>
          <button
            onClick={onOpenConsultModal}
            className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md shadow-rose-600/30 whitespace-nowrap active:scale-95 transition-all"
          >
            Claim Free Consultation
          </button>
        </div>

      </div>
    </section>
  );
}
