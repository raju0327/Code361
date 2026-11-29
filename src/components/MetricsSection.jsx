import React, { useState } from 'react';
import { 
  Award, 
  Briefcase, 
  TrendingUp, 
  Users, 
  Building2, 
  Code2, 
  Calendar, 
  CheckCircle,
  ExternalLink,
  Target
} from 'lucide-react';

export default function MetricsSection({ darkMode }) {
  const [activeTab, setActiveTab] = useState('all');

  const stats = [
    {
      id: "placements",
      value: "2,500+",
      label: "Students Placed",
      subtext: "Across Top-Tier Tech & Enterprise Roles",
      category: "placements",
      icon: Users,
      color: "text-rose-500",
      bg: "bg-rose-500/10 border-rose-500/20"
    },
    {
      id: "highest-salary",
      value: "22.0 LPA",
      label: "Highest Salary Package",
      subtext: "Offered to Elite AI & Fullstack Graduates",
      category: "salary",
      icon: TrendingUp,
      color: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/20"
    },
    {
      id: "avg-salary",
      value: "7.2 LPA",
      label: "Average Placement CTC",
      subtext: "Steady, verified compensation baseline",
      category: "salary",
      icon: Award,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/20"
    },
    {
      id: "placement-rate",
      value: "94.2%",
      label: "Verified Placement Rate",
      subtext: "Backed by real recruiter letters & audits",
      category: "placements",
      icon: CheckCircle,
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/20"
    },
    {
      id: "hiring-partners",
      value: "250+",
      label: "Active Hiring Partners",
      subtext: "Integrated with HireAccel™ live intelligence",
      category: "partners",
      icon: Building2,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10 border-indigo-500/20"
    },
    {
      id: "job-openings",
      value: "1,500+",
      label: "Active Openings Tracked",
      subtext: "Daily synchronized job feeds from partner portals",
      category: "partners",
      icon: Briefcase,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10 border-cyan-500/20"
    },
    {
      id: "internship",
      value: "3 - 12 Mos",
      label: "Dual-Track Internship",
      subtext: "Real client code at V-Accel Incubator",
      category: "internship",
      icon: Code2,
      color: "text-purple-400",
      bg: "bg-purple-500/10 border-purple-500/20"
    },
    {
      id: "salary-growth",
      value: "3.2X",
      label: "Average Salary Growth",
      subtext: "Post-placement acceleration for career switchers",
      category: "salary",
      icon: Target,
      color: "text-rose-400",
      bg: "bg-rose-500/10 border-rose-500/20"
    }
  ];

  const filteredStats = activeTab === 'all' 
    ? stats 
    : stats.filter(s => s.category === activeTab);

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-500 text-xs font-bold uppercase tracking-wider mb-3">
            Why Coding 361?
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Our Success Metrics in Real Numbers
          </h2>
          <p className={`mt-3 text-sm sm:text-base font-normal ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Proven outcomes backed by verified hiring partner letters, client code deliverables, and audited alumni records.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {[
              { id: 'all', label: 'All Highlights' },
              { id: 'salary', label: 'Salary & CTC Records' },
              { id: 'partners', label: 'Recruiters & Openings' },
              { id: 'placements', label: 'Placement Proof' },
              { id: 'internship', label: 'Production Internship' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30 scale-105'
                    : darkMode
                      ? 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredStats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`group relative rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                  darkMode 
                    ? 'bg-slate-900/70 border-slate-800/80 hover:border-slate-700 hover:shadow-black/60' 
                    : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${item.bg}`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-800/40 px-2 py-0.5 rounded">
                    Verified
                  </span>
                </div>

                <div className={`text-3xl sm:text-4xl font-black tracking-tight mb-1 ${item.color}`}>
                  {item.value}
                </div>
                
                <h3 className={`text-sm sm:text-base font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {item.label}
                </h3>
                
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {item.subtext}
                </p>

                {/* Subtle highlight bar */}
                <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-rose-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
