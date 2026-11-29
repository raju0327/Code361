import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Menu, 
  X, 
  PhoneCall, 
  Compass, 
  Briefcase, 
  GraduationCap, 
  Calculator, 
  Sun, 
  Moon, 
  Building2,
  ChevronDown,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function Navbar({ 
  darkMode, 
  setDarkMode, 
  onOpenConsultModal, 
  onSelectCourse, 
  courses = [] 
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coursesDropdownOpen, setCoursesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-rose-600 via-brand-primary to-indigo-600 text-white text-xs font-semibold py-1.5 px-4 text-center tracking-wide flex items-center justify-center gap-2 relative z-50">
        <span className="inline-flex items-center gap-1.5 bg-black/20 px-2 py-0.5 rounded-full text-[11px] uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          Live Cohort Alert
        </span>
        <span>New AI & Fullstack Batches Filling Fast • Guaranteed Placement Assistance</span>
        <button 
          onClick={onOpenConsultModal}
          className="hidden md:inline-flex items-center gap-1 text-[11px] underline hover:text-rose-100 font-bold ml-2 cursor-pointer"
        >
          Claim Free Counseling <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Main Glass Navbar */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? darkMode 
            ? 'bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl shadow-black/50 py-3' 
            : 'bg-white/85 backdrop-blur-xl border-b border-slate-200 shadow-lg shadow-slate-200/50 py-3'
          : darkMode 
            ? 'bg-transparent py-4' 
            : 'bg-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-600 via-brand-primary to-indigo-600 flex items-center justify-center shadow-lg shadow-rose-600/30 group-hover:scale-105 transition-transform duration-300">
                <span className="text-white font-black text-xl tracking-tight">C</span>
                <span className="text-amber-300 font-black text-xs -ml-0.5">361</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className={`text-xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    CODING <span className="text-rose-500">361</span>
                  </span>
                  <span className="bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                    AI Tech
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 tracking-wider uppercase font-medium">
                  Beyond 360° Tech Mastery
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              
              {/* Courses Mega Dropdown */}
              <div className="relative" onMouseLeave={() => setCoursesDropdownOpen(false)}>
                <button
                  onMouseEnter={() => setCoursesDropdownOpen(true)}
                  onClick={() => setCoursesDropdownOpen(!coursesDropdownOpen)}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap ${
                    darkMode 
                      ? 'text-slate-200 hover:text-white hover:bg-slate-800/60' 
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                >
                  <GraduationCap className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Programs</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${coursesDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {coursesDropdownOpen && (
                  <div className={`absolute top-full left-0 w-80 p-2 rounded-2xl shadow-2xl border backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200 z-50 ${
                    darkMode 
                      ? 'bg-slate-900/95 border-slate-800 text-white shadow-black/80' 
                      : 'bg-white/95 border-slate-200 text-slate-900 shadow-slate-300'
                  }`}>
                    <div className="px-3 py-2 border-b border-slate-800/50 mb-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-rose-500">Industry-Aligned AI Programs</p>
                      <p className="text-[11px] text-slate-400">4 Months Dual-Track with Guaranteed Placement</p>
                    </div>
                    <div className="space-y-1">
                      {courses.map((course) => (
                        <button
                          key={course.id}
                          onClick={() => {
                            onSelectCourse(course);
                            setCoursesDropdownOpen(false);
                          }}
                          className={`w-full text-left p-2.5 rounded-xl transition-all flex items-start gap-3 group ${
                            darkMode 
                              ? 'hover:bg-slate-800 text-slate-200 hover:text-white' 
                              : 'hover:bg-slate-100 text-slate-700 hover:text-slate-950'
                          }`}
                        >
                          <div className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 shrink-0 group-hover:scale-150 transition-transform"></div>
                          <div>
                            <div className="text-xs font-bold leading-snug">{course.title}</div>
                            <div className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                              <span>{course.duration}</span>
                              <span>•</span>
                              <span className="text-emerald-400 font-semibold">{course.avgSalary}</span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Tracks */}
              <a
                href="#tracks"
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap ${
                  darkMode 
                    ? 'text-slate-200 hover:text-white hover:bg-slate-800/60' 
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                <Compass className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Career Tracks</span>
              </a>

              {/* Live Jobs */}
              <a
                href="#jobs"
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap ${
                  darkMode 
                    ? 'text-slate-200 hover:text-white hover:bg-slate-800/60' 
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                <Briefcase className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Job Radar</span>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-1.5 py-0.2 rounded-full border border-emerald-500/30">
                  250+
                </span>
              </a>

              {/* ROI Calculator */}
              <a
                href="#calculator"
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap ${
                  darkMode 
                    ? 'text-slate-200 hover:text-white hover:bg-slate-800/60' 
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                <Calculator className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Calculator</span>
              </a>

              {/* TIDEL Park Campus */}
              <a
                href="#campus"
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap ${
                  darkMode 
                    ? 'text-slate-200 hover:text-white hover:bg-slate-800/60' 
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                <Building2 className="w-4 h-4 text-purple-400 shrink-0" />
                <span>The Hub</span>
              </a>

              {/* Reviews */}
              <a
                href="#reviews"
                className={`px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap ${
                  darkMode 
                    ? 'text-slate-200 hover:text-white hover:bg-slate-800/60' 
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                Reviews
              </a>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              
              {/* Dark / Light Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-xl border transition-colors ${
                  darkMode 
                    ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800' 
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                }`}
                title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Direct Phone Assistance */}
              <a 
                href="tel:+919361706152" 
                className={`hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold ${
                  darkMode 
                    ? 'border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900' 
                    : 'border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                <PhoneCall className="w-3.5 h-3.5 text-rose-500" />
                <span>+91 93617 06152</span>
              </a>

              {/* Book Call CTA Button */}
              <button
                onClick={onOpenConsultModal}
                className="relative group overflow-hidden rounded-xl bg-gradient-to-r from-rose-600 via-brand-primary to-rose-700 p-px shadow-lg shadow-rose-600/25 active:scale-95 transition-all"
              >
                <div className="relative px-4 py-2 rounded-[11px] bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors">
                  <Sparkles className="w-4 h-4 animate-spin text-amber-300" style={{ animationDuration: '6s' }} />
                  <span>Book Free Consultation</span>
                </div>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden p-2 rounded-xl border ${
                  darkMode 
                    ? 'bg-slate-900 border-slate-800 text-white' 
                    : 'bg-slate-100 border-slate-200 text-slate-900'
                }`}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className={`lg:hidden border-b px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200 ${
            darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="space-y-1">
              <a
                href="#courses"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-bold hover:bg-rose-500/10 hover:text-rose-500"
              >
                Programs & Syllabus
              </a>
              <a
                href="#tracks"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-bold hover:bg-rose-500/10 hover:text-rose-500"
              >
                Specialized Career Tracks
              </a>
              <a
                href="#jobs"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-bold hover:bg-rose-500/10 hover:text-rose-500"
              >
                Live Job Openings (250+ Partners)
              </a>
              <a
                href="#calculator"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-bold hover:bg-rose-500/10 hover:text-rose-500"
              >
                Salary & ROI Calculator
              </a>
              <a
                href="#campus"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-bold hover:bg-rose-500/10 hover:text-rose-500"
              >
                The Hub (TIDEL Park Campus)
              </a>
              <a
                href="#reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-bold hover:bg-rose-500/10 hover:text-rose-500"
              >
                Student Success Stories
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-bold hover:bg-rose-500/10 hover:text-rose-500"
              >
                Frequently Asked Questions
              </a>
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultModal();
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 text-white font-bold text-sm shadow-lg shadow-rose-600/30"
              >
                Book Free 1-on-1 Career Session
              </button>
              <div className="text-center text-xs text-slate-400">
                Call Admissions: <a href="tel:+919361706152" className="text-rose-400 font-bold">+91 93617 06152</a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
