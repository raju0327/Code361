import React, { useState } from 'react';
import { 
  GraduationCap, 
  Clock, 
  TrendingUp, 
  Star, 
  ArrowRight, 
  Sparkles, 
  CheckCircle, 
  Building2, 
  Layers, 
  Cpu, 
  BookOpen 
} from 'lucide-react';

export default function CourseCatalog({ 
  courses = [], 
  onSelectCourse, 
  onOpenConsultModal, 
  darkMode 
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All 7 Programs' },
    { id: 'fullstack', label: 'Full Stack Development' },
    { id: 'testing', label: 'Software Testing & QA' },
    { id: 'cloud', label: 'Cloud & DevOps' },
    { id: 'ai', label: 'AI & Data Science' },
    { id: 'design', label: 'UI/UX Design' }
  ];

  const filteredCourses = selectedCategory === 'all'
    ? courses
    : courses.filter(c => c.category === selectedCategory);

  return (
    <section id="courses" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-500 text-xs font-bold uppercase tracking-wider mb-3">
            Industry-Focused Developer Tracks
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Master In-Demand Tech in 4 Months
          </h2>
          <p className={`mt-3 text-sm sm:text-base font-normal ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Every curriculum is engineered with production standards, integrated with modern AI workflows, and backed by guaranteed placement drives.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                  selectedCategory === cat.id
                    ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30 scale-105'
                    : darkMode
                      ? 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
                      : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-950 hover:border-slate-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className={`group rounded-3xl border flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                darkMode 
                  ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:shadow-rose-950/20' 
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-slate-300'
              }`}
            >
              {/* Card Top Banner / Badge */}
              <div className="p-6 pb-0">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 rounded-full">
                    {course.badge}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{course.rating}</span>
                    <span className="text-slate-500 font-normal">({course.reviewsCount})</span>
                  </div>
                </div>

                <h3 className={`text-xl font-extrabold group-hover:text-rose-500 transition-colors leading-snug ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {course.title}
                </h3>

                <p className={`text-xs mt-2.5 line-clamp-3 leading-relaxed ${
                  darkMode ? 'text-slate-400' : 'text-slate-600'
                }`}>
                  {course.summary}
                </p>

                {/* Duration, Format & CTC HUD */}
                <div className={`mt-4 p-3 rounded-2xl border grid grid-cols-2 gap-2 text-xs ${
                  darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Duration</span>
                    <span className="font-bold text-slate-200">{course.duration}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Average CTC</span>
                    <span className="font-bold text-emerald-400">{course.avgSalary}</span>
                  </div>
                  <div className="col-span-2 pt-1 border-t border-slate-800/40 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Highest Package</span>
                    <span className="font-black text-rose-500">{course.highestSalary}</span>
                  </div>
                </div>

                {/* AI Tools Tag Strip */}
                <div className="mt-4">
                  <div className="text-[10px] uppercase font-bold text-slate-500 mb-1.5 flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-rose-500" />
                    <span>AI Engineering Stack</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {course.aiTools.slice(0, 4).map((tool, idx) => (
                      <span
                        key={idx}
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                          darkMode 
                            ? 'bg-slate-950/80 border-slate-800 text-slate-300' 
                            : 'bg-slate-100 border-slate-200 text-slate-700'
                        }`}
                      >
                        {tool}
                      </span>
                    ))}
                    {course.aiTools.length > 4 && (
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-rose-500/10 text-rose-400 border border-rose-500/20">
                        +{course.aiTools.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Highlights list */}
                <div className="mt-4 space-y-1.5">
                  {course.highlights.slice(0, 3).map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{hl}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-6 mt-6 border-t border-slate-800/40 space-y-2">
                <button
                  onClick={() => onSelectCourse(course)}
                  className={`w-full py-2.5 px-4 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    darkMode
                      ? 'border-slate-800 bg-slate-950/80 text-white hover:border-rose-500 hover:bg-rose-500/10'
                      : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-rose-500 hover:bg-rose-50'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 text-rose-500" />
                  <span>Inspect Full 16-Week Syllabus</span>
                </button>

                <button
                  onClick={onOpenConsultModal}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white text-xs font-bold shadow-md shadow-rose-600/30 transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <span>Apply for Next Cohort</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
