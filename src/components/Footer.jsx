import React from 'react';
import { 
  Building2, 
  MapPin, 
  PhoneCall, 
  Mail, 
  ShieldCheck, 
  Award,
  ArrowUp,
  Heart
} from 'lucide-react';

export default function Footer({ onSelectCourse, courses = [], onOpenConsultModal, darkMode }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`border-t pt-16 pb-24 lg:pb-12 ${
      darkMode ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-900 border-slate-800 text-slate-400'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand & Address Column (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-600 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-rose-600/30">
                C<span className="text-amber-300 text-xs">361</span>
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-white">
                  CODING <span className="text-rose-500">361</span>
                </span>
                <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
                  Premier AI Career Accelerator
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed max-w-sm">
              India's leading career transformation ecosystem. Combining executive AI training, production internships at V-Accel, and live recruiter synchronization across 250+ tech partners.
            </p>

            <div className="space-y-2 text-xs pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                <span className="text-slate-300 leading-snug">
                  GF04 & 11th Floor, TIDEL Park, Tharamani, Chennai, Tamil Nadu — 600113
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-rose-500 shrink-0" />
                <a href="tel:+919361706152" className="text-slate-300 hover:text-white transition-colors">
                  +91 93617 06152 / +91 63795 32366
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-rose-500 shrink-0" />
                <a href="mailto:admissions@coding361.in" className="text-slate-300 hover:text-white transition-colors">
                  admissions@coding361.in / info@axesstechnology.in
                </a>
              </div>
            </div>

            {/* Social Icons with Clean SVGs */}
            <div className="flex items-center gap-2 pt-2">
              {/* LinkedIn */}
              <a 
                href="https://www.linkedin.com/company/axesstechnology" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:text-white hover:border-rose-500 transition-colors"
                title="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.92 0 1.66-.74 1.66-1.66 0-.91-.74-1.66-1.66-1.66-.92 0-1.66.75-1.66 1.66 0 .92.74 1.66 1.66 1.66m1.37 9.74v-8.37H5.09v8.37h2.74Z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a 
                href="https://www.instagram.com/axesstechnology" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:text-white hover:border-rose-500 transition-colors"
                title="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069M12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>

              {/* Facebook */}
              <a 
                href="https://www.facebook.com/axesstechnology" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:text-white hover:border-rose-500 transition-colors"
                title="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a 
                href="https://youtu.be/MtR1aszxb1Q" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:text-white hover:border-rose-500 transition-colors"
                title="YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Programs Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              AI & Tech Programs
            </h4>
            <ul className="space-y-2 text-xs">
              {courses.map(c => (
                <li key={c.id}>
                  <button
                    onClick={() => onSelectCourse(c)}
                    className="hover:text-white text-left transition-colors"
                  >
                    {c.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialized Tracks Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Specialized Tracks
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#tracks" className="hover:text-white transition-colors">College Freshers Track</a></li>
              <li><a href="#tracks" className="hover:text-white transition-colors">Women in Tech (Return-to-Work)</a></li>
              <li><a href="#tracks" className="hover:text-white transition-colors">Career Gap Switchers (1-6 Yrs)</a></li>
              <li><a href="#tracks" className="hover:text-white transition-colors">Non-IT to IT Career Transformers</a></li>
              <li><a href="#tracks" className="hover:text-white transition-colors">Experienced IT Professionals</a></li>
              <li><a href="#campus" className="hover:text-white transition-colors">The Hub TIDEL Park Campus</a></li>
              <li><a href="#calculator" className="hover:text-white transition-colors">Salary & ROI Calculator</a></li>
            </ul>
          </div>

          {/* Accreditations & Badges */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Recognized Credentials
            </h4>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Skill India & NSDC</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">National Skill Development Corporation Accredited</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-rose-500" />
                  <span>NASSCOM Certified</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">FutureSkills Prime Aligned Curriculum</p>
              </div>

              <button
                onClick={onOpenConsultModal}
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition-colors"
              >
                Apply for Next Cohort
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-1 text-slate-500">
            <span>© 2026 Coding 361. All rights reserved. Enhancing UI & UX for Axess Technology ecosystem.</span>
          </div>

          <div className="flex items-center gap-6 text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Admission</a>
            <a href="#" className="hover:text-white transition-colors">Placement Guarantee Policy</a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
