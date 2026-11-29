import React, { useState } from 'react';
import { 
  X, 
  BookOpen, 
  CheckCircle, 
  Calendar, 
  Clock, 
  Download, 
  Sparkles, 
  Award, 
  Cpu, 
  Layers,
  ArrowRight
} from 'lucide-react';

export default function SyllabusModal({ course, onClose, onOpenConsultModal, darkMode }) {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!course) return null;

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div 
        className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl p-6 sm:p-8 ${
          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-800/40 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pr-10 pb-6 border-b border-slate-800/40">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 bg-rose-500/10 border border-rose-500/20 px-2.5 py-0.5 rounded-full">
              {course.duration} Comprehensive Roadmap
            </span>
            <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
              Avg CTC: {course.avgSalary}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black">{course.title}</h2>
          <p className={`text-xs sm:text-sm mt-1.5 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            {course.summary}
          </p>

          {/* Quick Details Badges */}
          <div className="flex flex-wrap gap-2 mt-4 text-xs font-semibold">
            <span className="px-3 py-1 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300">
              Format: {course.format}
            </span>
            <span className="px-3 py-1 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300">
              Commitment: {course.hoursPerDay}
            </span>
            <span className="px-3 py-1 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300">
              Eligibility: {course.eligibility}
            </span>
          </div>
        </div>

        {/* AI Stack & Tooling Section */}
        <div className="py-6 border-b border-slate-800/40">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-500 mb-3">
            <Cpu className="w-4 h-4" />
            <span>AI Tools & Enterprise Technologies Covered</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {course.aiTools.map((tool, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-xl bg-rose-600/10 border border-rose-500/20 text-rose-400 text-xs font-bold flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3 text-amber-300" />
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* 16-Week Week-by-Week Breakdown */}
        <div className="py-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-sm font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>Full 16-Week Modular Curriculum</span>
            </div>
            <span className="text-xs text-emerald-400 font-semibold">Includes V-Accel Production Internship</span>
          </div>

          <div className="space-y-4">
            {course.curriculum.map((mod, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border ${
                  darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                  <span className="text-xs font-bold text-rose-500">{mod.week}</span>
                  <h4 className="text-sm font-extrabold">{mod.title}</h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {mod.topics.map((t, tIdx) => (
                    <div key={tIdx} className="flex items-center gap-2 text-xs text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"></div>
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Capstone Project Card */}
        <div className={`p-5 rounded-2xl border my-4 ${
          darkMode ? 'bg-amber-500/5 border-amber-500/20' : 'bg-amber-50 border-amber-200'
        }`}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500 mb-1">
            <Award className="w-4 h-4" />
            <span>Signature Capstone Project Deliverable</span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-300">
            {course.capstone}
          </p>
        </div>

        {/* Modal Actions Footer */}
        <div className="pt-6 border-t border-slate-800/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={handleDownload}
            className={`w-full sm:w-auto px-5 py-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              downloadSuccess 
                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                : 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700'
            }`}
          >
            <Download className="w-4 h-4" />
            <span>{downloadSuccess ? "✓ Syllabus PDF Downloaded!" : "Download Full Syllabus (PDF)"}</span>
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onOpenConsultModal();
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white text-xs font-bold shadow-lg shadow-rose-600/30 flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Apply for this Program</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
