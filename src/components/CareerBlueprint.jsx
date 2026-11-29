import React, { useState } from 'react';
import { 
  Radar, 
  Cpu, 
  Briefcase, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Layers,
  ChevronRight
} from 'lucide-react';

export default function CareerBlueprint({ onOpenConsultModal, darkMode }) {
  const [activePhase, setActivePhase] = useState(0);

  const phases = [
    {
      phase: "Phase 01",
      title: "Demand-Driven Discovery",
      tagline: "Live Skill Mapping via HireAccel™ Intelligence",
      icon: Radar,
      color: "text-rose-500",
      border: "border-rose-500/30",
      bg: "bg-rose-500/10",
      description: "Your training is strictly dictated by active market demand. Rather than teaching outdated academic textbooks, we track 250+ hiring partners daily to identify active tech stacks, skill gaps, and salary benchmarks.",
      features: [
        "Daily HireAccel™ market monitoring across 1,500+ active job openings",
        "Personalized technical skill diagnostic to identify individual strengths",
        "Curriculum dynamically updated every week with emerging enterprise tools",
        "Zero fluff: 100% focused on production tools recruiters evaluate"
      ],
      outcome: "Customized 16-Week Career Blueprint & Roadmap"
    },
    {
      phase: "Phase 02",
      title: "Core & Executive AI Sprint",
      tagline: "Intensive 3 Hours Daily Mentorship + CEO AI Edge",
      icon: Cpu,
      color: "text-cyan-400",
      border: "border-cyan-500/30",
      bg: "bg-cyan-500/10",
      description: "Master foundational engineering from first principles, supercharged with modern AI engineering tools. Learn directly from senior tech veterans and leadership who architect production systems.",
      features: [
        "3 hours of daily live, interactive mentorship (Monday - Friday)",
        "Executive AI Mastery modules personally guided by senior tech leadership",
        "Hands-on coding sprints with automated test execution on LMS",
        "Prompt engineering, Copilot workflows, and autonomous coding agents"
      ],
      outcome: "Production-ready coding speed (3x faster than average junior engineers)"
    },
    {
      phase: "Phase 03",
      title: "Dual-Track Production Internship",
      tagline: "Real Client Code at V-Accel Incubator",
      icon: Briefcase,
      color: "text-amber-400",
      border: "border-amber-500/30",
      bg: "bg-amber-500/10",
      description: "Theory ends where client reality begins. You spend 3 to 12 months working inside V-Accel on real production codebases with pull requests, CI/CD pipelines, and code reviews from senior architects.",
      features: [
        "Verifiable experience letter from V-Accel with client deliverables",
        "Contribute directly to live client systems, APIs, and responsive UIs",
        "Solve edge cases, race conditions, and performance bottlenecks",
        "Eliminates the 'Fresher / Gap Year' stigma in technical interviews"
      ],
      outcome: "Verified production portfolio on GitHub with live hosted deployments"
    },
    {
      phase: "Phase 04",
      title: "Placement Command Center",
      tagline: "Direct Referral Pipeline to 250+ Tech Firms",
      icon: Award,
      color: "text-emerald-400",
      border: "border-emerald-500/30",
      bg: "bg-emerald-500/10",
      description: "Our dedicated placement cell takes charge. From ATS resume reconstruction to 10+ rigorous technical mock interviews with active hiring managers, we ensure you clear your technical rounds with confidence.",
      features: [
        "ATS resume engineering tailored to partner recruiter requirements",
        "10+ technical and behavioral mock interview sessions",
        "Direct interview slots scheduled through our partner dashboard",
        "Strategic CTC negotiation coaching to ensure top market percentiles"
      ],
      outcome: "Signed offer letter with verified starting CTC of 6 - 22 LPA"
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-bold uppercase tracking-wider mb-3">
            The Coding 361 Ecosystem
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            A 4-Phase Pathway Built for Career Outcomes
          </h2>
          <p className={`mt-3 text-sm sm:text-base font-normal ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            How we systematically take learners from zero experience or career gaps to high-paying software engineering roles.
          </p>
        </div>

        {/* Phase Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {phases.map((p, idx) => {
            const Icon = p.icon;
            const isActive = activePhase === idx;
            return (
              <button
                key={idx}
                onClick={() => setActivePhase(idx)}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between ${
                  isActive
                    ? 'bg-rose-600 text-white border-rose-500 shadow-xl shadow-rose-600/30 scale-102'
                    : darkMode
                      ? 'bg-slate-900/70 text-slate-300 border-slate-800 hover:border-slate-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {p.phase}
                  </span>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : p.color}`} />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold leading-tight">{p.title}</h4>
                  <p className={`text-[11px] mt-1 line-clamp-1 ${isActive ? 'text-white/80' : 'text-slate-500'}`}>
                    {p.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detailed Showcase */}
        {phases[activePhase] && (
          <div className={`rounded-3xl border p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden ${
            darkMode 
              ? 'bg-slate-900/90 border-slate-800' 
              : 'bg-white border-slate-200'
          }`}>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Description & Deliverables */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border ${phases[activePhase].bg} ${phases[activePhase].color} ${phases[activePhase].border}`}>
                      {phases[activePhase].phase}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">{phases[activePhase].tagline}</span>
                  </div>
                  <h3 className={`text-2xl sm:text-3xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {phases[activePhase].title}
                  </h3>
                  <p className={`mt-3 text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    {phases[activePhase].description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Key Execution Components:
                  </div>
                  {phases[activePhase].features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${phases[activePhase].color}`} />
                      <span className={`text-xs sm:text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                <div className={`p-4 rounded-2xl border flex items-center justify-between ${
                  darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-slate-400">Milestone Result</div>
                    <div className="text-xs sm:text-sm font-bold text-emerald-400 mt-0.5">
                      {phases[activePhase].outcome}
                    </div>
                  </div>
                  <button
                    onClick={onOpenConsultModal}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-md active:scale-95 flex items-center gap-1.5"
                  >
                    <span>Enroll Now</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

              {/* Right Column: Visual Diagram & Pulse */}
              <div className="lg:col-span-5">
                <div className={`p-6 rounded-3xl border text-center space-y-6 ${
                  darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  
                  {/* Stepper Visualization */}
                  <div className="flex items-center justify-center gap-2">
                    {[0, 1, 2, 3].map((stepIdx) => (
                      <React.Fragment key={stepIdx}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                          stepIdx === activePhase
                            ? 'bg-rose-600 text-white ring-4 ring-rose-500/20'
                            : stepIdx < activePhase
                              ? 'bg-emerald-500 text-white'
                              : 'bg-slate-800 text-slate-400'
                        }`}>
                          {stepIdx + 1}
                        </div>
                        {stepIdx < 3 && (
                          <div className={`w-6 h-0.5 ${stepIdx < activePhase ? 'bg-emerald-500' : 'bg-slate-800'}`}></div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="py-4">
                    <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center border-2 border-dashed border-rose-500/50 bg-rose-500/10 mb-4 animate-pulse-glow">
                      {React.createElement(phases[activePhase].icon, {
                        className: "w-8 h-8 text-rose-500"
                      })}
                    </div>
                    <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {phases[activePhase].phase}: {phases[activePhase].title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                      Synchronized across online cohorts and TIDEL Park Chennai physical hub.
                    </p>
                  </div>

                  <div className="text-[11px] text-slate-400 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
                    Next Cohort Orientation Sprints begin this week. Limited to 20 seats per cohort for 1:15 mentor ratios.
                  </div>

                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
