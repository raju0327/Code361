import React, { useState } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  DollarSign, 
  Sparkles, 
  ArrowRight, 
  Building2, 
  Clock, 
  CheckCircle2,
  ShieldAlert
} from 'lucide-react';

export default function SalaryCalculator({ onOpenConsultModal, darkMode }) {
  const [currentStatus, setCurrentStatus] = useState('non-it');
  const [targetDomain, setTargetDomain] = useState('mern');
  const [dailyHours, setDailyHours] = useState(4);

  // Salary projections matrix
  const projections = {
    'fresher': {
      base: 3.0,
      label: 'College Fresher / 0 LPA',
      multiplier: 1.0
    },
    'non-it': {
      base: 2.8,
      label: 'Non-IT / BPO / Sales (2.5 - 3.5 LPA)',
      multiplier: 1.1
    },
    'career-gap': {
      base: 0.0,
      label: 'Career Gap (1 - 5 Years)',
      multiplier: 1.05
    },
    'junior-dev': {
      base: 4.5,
      label: 'Junior Developer / Manual QA (3.5 - 5.5 LPA)',
      multiplier: 1.3
    },
    'experienced': {
      base: 7.0,
      label: 'Experienced Professional (6 - 10 LPA)',
      multiplier: 1.6
    }
  };

  const domainProjections = {
    'mern': { name: 'Fullstack MERN + AI', targetMin: 7.5, targetMax: 15.0, topCompany: 'SaaS & AI Startups' },
    'java': { name: 'Java Enterprise + AI', targetMin: 8.0, targetMax: 16.5, topCompany: 'Tier-1 Banks & MNCs' },
    'qa': { name: 'Automation QA (SDET) + AI', targetMin: 6.0, targetMax: 12.0, topCompany: 'Global IT Services' },
    'devops': { name: 'AWS Cloud & DevOps + AI', targetMin: 9.0, targetMax: 18.0, topCompany: 'FinTech & Cloud Labs' },
    'aiml': { name: 'AI & Machine Learning', targetMin: 9.5, targetMax: 20.0, topCompany: 'AI Product Companies' },
    'uiux': { name: 'UI/UX Design + AI', targetMin: 6.5, targetMax: 12.5, topCompany: 'Product Scaleups' }
  };

  const selectedDomain = domainProjections[targetDomain];
  const selectedStatus = projections[currentStatus];

  // Calculate dynamic projected CTC
  const effortBonus = (dailyHours - 3) * 0.4;
  const projectedCTCMin = (selectedDomain.targetMin * (selectedStatus.multiplier * 0.85) + effortBonus).toFixed(1);
  const projectedCTCMax = (selectedDomain.targetMax * selectedStatus.multiplier + effortBonus).toFixed(1);
  const midProjected = ((parseFloat(projectedCTCMin) + parseFloat(projectedCTCMax)) / 2).toFixed(1);
  
  const estimatedHike = selectedStatus.base > 0 
    ? Math.round(((midProjected - selectedStatus.base) / selectedStatus.base) * 100)
    : 100;

  // Payback period in months assuming course cost ~65k - 85k
  const monthlySalaryGain = ((midProjected - (selectedStatus.base || 2.0)) * 100000) / 12;
  const paybackMonths = Math.max(1.2, (75000 / monthlySalaryGain)).toFixed(1);

  return (
    <section id="calculator" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            ROI & Career Leap Engine
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Calculate Your Projected Salary & Payback
          </h2>
          <p className={`mt-3 text-sm sm:text-base font-normal ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Evaluate real market data from our 2,500+ placed graduates. See how upgrading to AI-integrated engineering accelerates your earnings.
          </p>
        </div>

        {/* Interactive Calculator HUD */}
        <div className={`rounded-3xl border p-6 sm:p-10 shadow-2xl backdrop-blur-2xl ${
          darkMode 
            ? 'bg-slate-900/90 border-slate-800 shadow-black/80' 
            : 'bg-white border-slate-200 shadow-slate-200'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Interactive Inputs */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Step 1: Select Current Background */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  1. Your Current Situation / Background
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {Object.entries(projections).map(([key, item]) => (
                    <button
                      key={key}
                      onClick={() => setCurrentStatus(key)}
                      className={`p-3 rounded-xl border text-xs font-bold text-left transition-all ${
                        currentStatus === key
                          ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/30'
                          : darkMode
                            ? 'bg-slate-950/70 text-slate-300 border-slate-800 hover:border-slate-700'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Target Tech Track */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  2. Your Desired Target Domain
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {Object.entries(domainProjections).map(([key, item]) => (
                    <button
                      key={key}
                      onClick={() => setTargetDomain(key)}
                      className={`p-3 rounded-xl border text-xs font-bold text-center transition-all ${
                        targetDomain === key
                          ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/30'
                          : darkMode
                            ? 'bg-slate-950/70 text-slate-300 border-slate-800 hover:border-slate-700'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Daily Sprint Commitment Slider */}
              <div className={`p-4 rounded-2xl border ${
                darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    3. Daily Practical Sprints & Coding Commitment
                  </span>
                  <span className="text-xs font-extrabold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded">
                    {dailyHours} Hours / Day
                  </span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="8"
                  value={dailyHours}
                  onChange={(e) => setDailyHours(parseInt(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1">
                  <span>3 hrs (Standard Track)</span>
                  <span>5 hrs (Accelerated)</span>
                  <span>8 hrs (Full Immersion at TIDEL Park)</span>
                </div>
              </div>

            </div>

            {/* Right Column: Dynamic Projected Output HUD */}
            <div className="lg:col-span-5">
              <div className={`p-6 sm:p-8 rounded-3xl border shadow-2xl relative overflow-hidden ${
                darkMode 
                  ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950/30 border-rose-500/30 shadow-black' 
                  : 'bg-gradient-to-br from-rose-50 via-white to-slate-50 border-rose-200 shadow-rose-100'
              }`}>
                
                <div className="text-xs font-bold uppercase tracking-wider text-rose-500 mb-1">
                  Projected Career Outcome
                </div>
                
                <div className={`text-3xl sm:text-4xl font-black tracking-tight ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {projectedCTCMin} - {projectedCTCMax} <span className="text-rose-500">LPA</span>
                </div>
                
                <p className="text-xs text-slate-400 mt-1 font-medium">
                  Expected First Offer Package post-completion
                </p>

                {/* Metrics Breakdown Grid */}
                <div className="grid grid-cols-2 gap-3 my-6 pt-6 border-t border-slate-800/60">
                  <div className={`p-3 rounded-2xl border ${
                    darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200'
                  }`}>
                    <div className="text-xl font-black text-emerald-400">
                      +{estimatedHike}%
                    </div>
                    <div className="text-[10px] uppercase font-bold text-slate-400">Estimated Hike</div>
                  </div>

                  <div className={`p-3 rounded-2xl border ${
                    darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200'
                  }`}>
                    <div className="text-xl font-black text-amber-400">
                      {paybackMonths} Months
                    </div>
                    <div className="text-[10px] uppercase font-bold text-slate-400">Fee Payback Time</div>
                  </div>
                </div>

                {/* Target Company Types */}
                <div className="text-xs space-y-2 mb-6">
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Target Hiring Sector:</span>
                    <span className="font-bold text-slate-200">{selectedDomain.topCompany}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Placement Drives Included:</span>
                    <span className="font-bold text-emerald-400">Unlimited until placed</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Internship Included:</span>
                    <span className="font-bold text-cyan-400">3-Month Dual-Track (V-Accel)</span>
                  </div>
                </div>

                {/* Action CTA */}
                <button
                  onClick={onOpenConsultModal}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 via-brand-primary to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white font-bold text-xs sm:text-sm shadow-lg shadow-rose-600/30 flex items-center justify-center gap-2 active:scale-95 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Lock In This Career Roadmap</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="text-center text-[10px] text-slate-400 mt-2 font-medium">
                  Free 1-on-1 session with senior tech career strategist
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
