import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  PhoneCall, 
  Calendar, 
  Building2, 
  Laptop, 
  ShieldCheck, 
  ArrowRight,
  User,
  Mail,
  Phone
} from 'lucide-react';

export default function CounselingModal({ isOpen, onClose, darkMode }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    track: 'Fullstack (MERN) + Advanced AI',
    mode: 'hub',
    slot: 'Today Afternoon (2 PM - 5 PM)'
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = "Full name must be at least 2 characters";
    }
    if (!formData.phone.match(/^[6-9]\d{9}$/)) {
      errs.phone = "Phone must be a valid 10-digit number starting with 6, 7, 8, or 9";
    }
    if (!formData.email.match(/^[\w\.-]+@[\w\.-]+\.\w+$/)) {
      errs.email = "Please enter a valid email address";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div 
        className={`relative w-full max-w-xl rounded-3xl border shadow-2xl p-6 sm:p-8 ${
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

        {!submitted ? (
          <div>
            
            {/* Modal Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Free 1-on-1 Career Session
              </div>
              <h2 className="text-2xl sm:text-3xl font-black">
                Talk to Our Career Expert Now
              </h2>
              <p className={`text-xs sm:text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Gain a clear understanding of our course standards, scholarship discounts, and placement process with an expert session.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm font-medium outline-none border transition-all ${
                      errors.name 
                        ? 'border-rose-500 bg-rose-500/10' 
                        : darkMode 
                          ? 'bg-slate-950 border-slate-800 focus:border-rose-500' 
                          : 'bg-slate-50 border-slate-200 focus:border-rose-500'
                    }`}
                  />
                </div>
                {errors.name && <p className="text-[11px] text-rose-500 mt-1 font-semibold">{errors.name}</p>}
              </div>

              {/* Phone & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Phone / WhatsApp *
                  </label>
                  <div className="relative">
                    <span className="text-xs font-bold text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2">+91</span>
                    <input
                      type="tel"
                      placeholder="9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                      className={`w-full pl-11 pr-4 py-2.5 rounded-xl text-sm font-medium outline-none border transition-all ${
                        errors.phone 
                          ? 'border-rose-500 bg-rose-500/10' 
                          : darkMode 
                            ? 'bg-slate-950 border-slate-800 focus:border-rose-500' 
                            : 'bg-slate-50 border-slate-200 focus:border-rose-500'
                      }`}
                    />
                  </div>
                  {errors.phone && <p className="text-[11px] text-rose-500 mt-1 font-semibold">{errors.phone}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm font-medium outline-none border transition-all ${
                        errors.email 
                          ? 'border-rose-500 bg-rose-500/10' 
                          : darkMode 
                            ? 'bg-slate-950 border-slate-800 focus:border-rose-500' 
                            : 'bg-slate-50 border-slate-200 focus:border-rose-500'
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-[11px] text-rose-500 mt-1 font-semibold">{errors.email}</p>}
                </div>

              </div>

              {/* Target Program Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Target Program of Interest
                </label>
                <select
                  value={formData.track}
                  onChange={(e) => setFormData({ ...formData, track: e.target.value })}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm font-medium outline-none border ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                  }`}
                >
                  <option value="Fullstack (MERN) + Advanced AI">Fullstack (MERN) + Advanced AI</option>
                  <option value="Fullstack (Java Enterprise) + AI">Fullstack (Java Enterprise) + AI</option>
                  <option value="Fullstack (Python & Django) + AI">Fullstack (Python & Django) + AI</option>
                  <option value="Software Testing (Automation) + AI">Software Testing (Automation) + AI</option>
                  <option value="AWS Cloud & DevOps + AI">AWS Cloud & DevOps + AI</option>
                  <option value="Artificial Intelligence & ML">Artificial Intelligence & Machine Learning</option>
                  <option value="UI/UX Product Design + AI">UI/UX Product Design + AI</option>
                </select>
              </div>

              {/* Mode Preference */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Preferred Learning Mode
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, mode: 'hub' })}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      formData.mode === 'hub'
                        ? 'bg-rose-600 text-white border-rose-500'
                        : darkMode ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    <span>The Hub (TIDEL Park, Chennai)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, mode: 'online' })}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      formData.mode === 'online'
                        ? 'bg-rose-600 text-white border-rose-500'
                        : darkMode ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <Laptop className="w-4 h-4" />
                    <span>Online Immersive (Pan-India)</span>
                  </button>
                </div>
              </div>

              {/* Preferred Slot */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Preferred Call / Visit Slot
                </label>
                <select
                  value={formData.slot}
                  onChange={(e) => setFormData({ ...formData, slot: e.target.value })}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm font-medium outline-none border ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                  }`}
                >
                  <option value="Today Afternoon (2 PM - 5 PM)">Today Afternoon (2 PM - 5 PM)</option>
                  <option value="Today Evening (6 PM - 9 PM)">Today Evening (6 PM - 9 PM)</option>
                  <option value="Tomorrow Morning (10 AM - 1 PM)">Tomorrow Morning (10 AM - 1 PM)</option>
                  <option value="This Weekend (Saturday / Sunday)">This Weekend (Saturday / Sunday)</option>
                </select>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-600 via-brand-primary to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white font-bold text-sm shadow-xl shadow-rose-600/30 flex items-center justify-center gap-2 active:scale-95 transition-all mt-6"
              >
                <span>Confirm My Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 text-center pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero spam guarantee • 100% confidential career evaluation</span>
              </div>

            </form>
          </div>
        ) : (
          /* Confirmation Success View */
          <div className="py-8 text-center space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-black">
              Consultation Confirmed!
            </h3>

            <p className={`text-xs sm:text-sm max-w-sm mx-auto leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              Thank you, <strong className="text-rose-500">{formData.name}</strong>. We have received your request for <strong className="text-white">{formData.track}</strong>.
            </p>

            <div className={`p-4 rounded-2xl border max-w-sm mx-auto text-xs space-y-1 text-left ${
              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="text-slate-400">Scheduled Time Slot: <strong className="text-slate-200">{formData.slot}</strong></div>
              <div className="text-slate-400">Preferred Mode: <strong className="text-rose-400">{formData.mode === 'hub' ? 'The Hub Campus (TIDEL Park)' : 'Online Immersive'}</strong></div>
              <div className="text-slate-400">Contact: <strong className="text-emerald-400">+91 {formData.phone}</strong></div>
            </div>

            <p className="text-xs text-slate-400">
              Expect a WhatsApp confirmation & call from our senior mentor shortly.
            </p>

            <div className="pt-4 flex items-center justify-center gap-3">
              <a 
                href="tel:+919361706152"
                className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-bold hover:bg-slate-700 flex items-center gap-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5 text-rose-500" />
                <span>Call Admissions: +91 93617 06152</span>
              </a>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-500"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
