import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Play, 
  Star, 
  Award, 
  Building2, 
  Users, 
  TrendingUp,
  CheckCircle2,
  Cpu,
  Laptop
} from 'lucide-react';

export default function Hero({ onOpenConsultModal, darkMode }) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (phoneNumber.length >= 10) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setPhoneNumber('');
        onOpenConsultModal();
      }, 1500);
    }
  };

  return (
    <div className="relative overflow-hidden pt-6 pb-16 lg:py-20">
      
      {/* Background Atmospheric Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-rose-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute top-2/3 left-10 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      {/* Grid Pattern Overlay */}
      <div className={`absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10 ${
        darkMode ? 'opacity-20' : 'opacity-10'
      }`}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Pill: Placements & Partners */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-500 text-xs sm:text-sm font-bold tracking-wide shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              </span>
              <span>2,500+ Placements • 250+ Active Hiring Partners</span>
            </div>

            {/* Giant Title */}
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Don’t Just Learn. <br />
              <span className="bg-gradient-to-r from-rose-500 via-rose-600 to-indigo-500 bg-clip-text text-transparent">
                Get Hired
              </span> with AI Mastery.
            </h1>

            {/* Subtitle */}
            <p className={`text-base sm:text-lg lg:text-xl font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}>
              For Freshers, Career Switchers & IT Professionals. Break into high-paying tech roles with daily live sprints, client code internships, and live market synchronization.
            </p>

            {/* USPs Bullet Points */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Guaranteed Placement Support</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                <Building2 className="w-4 h-4 text-cyan-400" />
                <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>TIDEL Park, Chennai & Online</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>No-Cost 0% EMI Options</span>
              </div>
            </div>

            {/* Interactive Fast Form */}
            <div className={`p-2 sm:p-2.5 rounded-2xl border shadow-xl max-w-xl mx-auto lg:mx-0 ${
              darkMode 
                ? 'bg-slate-900/90 border-slate-800 shadow-black/60' 
                : 'bg-white border-slate-200 shadow-slate-200/80'
            }`}>
              <form onSubmit={handleQuickSubmit} className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative w-full flex-1">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                    +91
                  </span>
                  <input
                    type="tel"
                    placeholder="Enter WhatsApp / Mobile Number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    className={`w-full pl-12 pr-4 py-3 rounded-xl text-sm font-medium outline-none transition-all ${
                      darkMode 
                        ? 'bg-slate-800/80 text-white placeholder-slate-400 focus:ring-2 focus:ring-rose-500' 
                        : 'bg-slate-100 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-rose-500'
                    }`}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 via-brand-primary to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white text-sm font-bold shadow-lg shadow-rose-600/30 whitespace-nowrap active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                      <span>Request Received!</span>
                    </>
                  ) : (
                    <>
                      <span>Get Free Career Blueprint</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
              <div className="flex items-center justify-between px-3 pt-2 text-[11px] text-slate-400">
                <span>🔒 100% Confidential • Instant eligibility check</span>
                <span className="text-emerald-400 font-semibold">⚡ Slot Available Today</span>
              </div>
            </div>

            {/* Social Proof & Rating Metrics */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-2">
              
              {/* Google Reviews */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-md font-black text-sm">
                  G
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-extrabold text-amber-400">4.8</span>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">Google Verified Rating</div>
                </div>
              </div>

              <div className="h-8 w-px bg-slate-800 hidden sm:block"></div>

              {/* Learner Community */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img src="https://web-s3.axesstechnology.in/media/testimonials/vinothini.png" alt="Alumni" className="w-8 h-8 rounded-full border-2 border-slate-900 object-cover" />
                  <img src="https://web-s3.axesstechnology.in/media/testimonials/dharani.png" alt="Alumni" className="w-8 h-8 rounded-full border-2 border-slate-900 object-cover" />
                  <img src="https://web-s3.axesstechnology.in/media/testimonials/anbarasu.png" alt="Alumni" className="w-8 h-8 rounded-full border-2 border-slate-900 object-cover" />
                  <div className="w-8 h-8 rounded-full bg-rose-600 text-white font-bold text-[10px] flex items-center justify-center border-2 border-slate-900">
                    +12k
                  </div>
                </div>
                <div className="text-left">
                  <div className="text-sm font-extrabold text-emerald-400">12,000+ Alumni</div>
                  <div className="text-[11px] text-slate-400 font-medium">Placed Across 250+ Firms</div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: High-Tech Glass Card with Interactive Preview */}
          <div className="lg:col-span-5 relative">
            
            {/* Visual Glass Container */}
            <div className={`relative rounded-3xl p-6 sm:p-8 border shadow-2xl overflow-hidden backdrop-blur-2xl ${
              darkMode 
                ? 'bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-slate-950/90 border-slate-800/80 shadow-rose-950/20' 
                : 'bg-gradient-to-br from-white/95 via-slate-50/80 to-white/95 border-slate-200/80 shadow-slate-300'
            }`}>
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-800/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-rose-600/20 border border-rose-500/30 flex items-center justify-center text-rose-500">
                    <Cpu className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Executive AI Edge
                    </h3>
                    <p className="text-xs text-rose-400 font-medium">CEO & Leadership Guided Modules</p>
                  </div>
                </div>
                <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                  Live Sync
                </span>
              </div>

              {/* CEO AI Mastery Quote Block */}
              <div className="py-6 space-y-4">
                <div className="relative pl-4 border-l-2 border-rose-500">
                  <p className={`text-sm italic leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    “Master AI directly from engineering leadership. While others offer generic tutorials by part-time tutors, our core modules bridge the gap between writing clean code and architecting high-impact business systems.”
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      <div className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        Dr. Venkatesan J.
                      </div>
                      <div className="text-[10px] text-slate-400">Chief Executive Officer & AI Evangelist</div>
                    </div>
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      TIDEL Park Chennai
                    </span>
                  </div>
                </div>

                {/* Key Metrics Mini-HUD */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className={`p-3 rounded-2xl border ${
                    darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-100 border-slate-200'
                  }`}>
                    <div className="text-2xl font-black text-rose-500">22.0 LPA</div>
                    <div className="text-[11px] font-semibold text-slate-400">Highest Salary Offered</div>
                  </div>
                  <div className={`p-3 rounded-2xl border ${
                    darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-100 border-slate-200'
                  }`}>
                    <div className="text-2xl font-black text-emerald-400">7.2 LPA</div>
                    <div className="text-[11px] font-semibold text-slate-400">Average Placement Package</div>
                  </div>
                </div>

                {/* Live Video Tour Trigger */}
                <div className="pt-2">
                  <button 
                    onClick={() => setShowVideoModal(true)}
                    className="w-full relative group overflow-hidden rounded-2xl border border-rose-500/30 p-3 bg-gradient-to-r from-rose-950/40 via-slate-900/60 to-indigo-950/40 hover:border-rose-500 transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg shadow-rose-600/50 group-hover:scale-110 transition-transform">
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-bold text-white group-hover:text-rose-400 transition-colors">
                          Watch Campus & Student Story
                        </div>
                        <div className="text-[10px] text-slate-400">TIDEL Park Hub • Real Experiences</div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-rose-400 group-hover:translate-x-1 transition-transform">
                      Play Tour →
                    </span>
                  </button>
                </div>

              </div>

              {/* Floating Live Success Card */}
              <div className={`absolute -bottom-2 right-4 transform translate-y-1/3 rounded-2xl p-3 border shadow-2xl flex items-center gap-3 animate-float ${
                darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
              }`}>
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-extrabold flex items-center gap-1.5">
                    <span>Vinothini Placed</span>
                    <span className="text-emerald-400 font-bold">+187% Hike</span>
                  </div>
                  <div className="text-[10px] text-slate-400">After 5-Year Gap • Centric Consulting</div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="relative w-full max-w-3xl rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl">
            <div className="p-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Play className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span className="text-sm font-bold text-white">Coding 361 | Inside The TIDEL Park Experience</span>
              </div>
              <button 
                onClick={() => setShowVideoModal(false)}
                className="text-slate-400 hover:text-white text-sm font-bold px-2 py-1"
              >
                ✕ Close
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe 
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/MtR1aszxb1Q?autoplay=1" 
                title="Student Success Story" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
