import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from '../types';
import { INITIAL_PROFILE } from '../data';
import { ArrowLeft, ArrowRight, Check, Compass, GraduationCap, Trophy, User } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: (profile: UserProfile) => void;
  darkMode: boolean;
}

export default function OnboardingScreen({ onComplete, darkMode }: OnboardingScreenProps) {
  const isDark = darkMode;
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({ ...INITIAL_PROFILE });

  const statesOfIndia = ["Andhra Pradesh", "Telangana", "Central Government", "Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "Uttar Pradesh", "Bihar", "West Bengal", "Gujarat"];
  const categories = ["General", "OBC", "SC", "ST", "EWS"];
  const popularQualifications = ["B.Tech", "M.Tech", "B.Sc", "B.Com", "BA", "Diploma", "MCA", "BCA"];
  const branches = ["Computer Science (AIML)", "Information Technology", "Electronics & Comm", "Electrical & Electronics (EEE)", "Mechanical Engg", "Civil Engg", "Commerce & Finance", "Arts & Humanity", "General Science"];
  const languagesList = ["English", "Hindi", "Telugu", "Tamil", "Marathi", "Kannada", "Bengali"];
  const careerInterestsList = ["Technical / IT", "Staff Selection", "Defense / Space", "Banking", "State Gazetted Admin"];

  const toggleLanguage = (lang: string) => {
    setProfile(p => ({
      ...p,
      languages: p.languages.includes(lang) 
        ? p.languages.filter(l => l !== lang) 
        : [...p.languages, lang]
    }));
  };

  const toggleInterest = (interest: string) => {
    setProfile(p => ({
      ...p,
      careerInterests: p.careerInterests.includes(interest) 
        ? p.careerInterests.filter(i => i !== interest) 
        : [...p.careerInterests, interest]
    }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete(profile);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div id="onboarding-container" className="flex flex-col h-full justify-between p-5 select-none">
      {/* Top Header Tracker */}
      <div className="flex items-center justify-between mb-4 mt-2">
        <h2 className={`font-display font-extrabold text-lg flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          <Compass className="w-5 h-5 text-teal-400" />
          <span>Profile Boarding</span>
        </h2>
        <div className="flex gap-1">
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`h-2 rounded-full transition-all duration-300 ${
                s === step 
                  ? 'w-6 bg-teal-400' 
                  : s < step 
                    ? 'w-2 bg-teal-600' 
                    : 'w-2 bg-slate-300/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Questionnaire Box */}
      <div className="flex-1 overflow-y-auto no-scrollbar pr-1 mb-4">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <User className="text-teal-400 w-5 h-5" />
                <span className={`text-[11px] font-mono font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Step 1: Core Personal Details
                </span>
              </div>
              <h3 className={`text-xl font-display font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                Let's identify eligibility criteria
              </h3>

              {/* Full Name Input */}
              <div className="space-y-1">
                <label className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Full Name</label>
                <input 
                  type="text" 
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  placeholder="Enter full name"
                  className={`w-full p-3.5 rounded-[22px] border-2 text-sm font-bold outline-none transition-all ${
                    isDark 
                      ? 'bg-slate-950 border-slate-800 text-white shadow-[inset_3px_3px_6px_rgba(0,0,0,0.5)] focus:border-teal-500' 
                      : 'bg-slate-100 border-slate-200/80 text-slate-800 shadow-[inset_3px_3px_6px_rgba(100,116,139,0.15)] focus:border-teal-500'
                  }`}
                />
              </div>

              {/* Age and Gender Inputs in single row */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className={`text-xs font-bold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-slate-500"}`}>Age</label>
                  <input 
                    type="number" 
                    value={profile.age}
                    onChange={(e) => setProfile({ ...profile, age: Math.max(15, Math.min(60, Number(e.target.value) || 21)) })}
                    className={`w-full p-3.5 rounded-[22px] border-2 text-sm font-bold outline-none transition-all ${
                      isDark 
                        ? 'bg-slate-950 border-slate-800 text-white shadow-[inset_3px_3px_6px_rgba(0,0,0,0.5)] focus:border-teal-500' 
                        : 'bg-slate-100 border-slate-200/80 text-slate-800 shadow-[inset_3px_3px_6px_rgba(100,116,139,0.15)] focus:border-teal-500'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label className={`text-xs font-bold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-slate-500"}`}>Gender</label>
                  <select 
                    value={profile.gender}
                    onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                    className={`w-full p-3.5 rounded-[22px] border-2 text-sm font-bold outline-none transition-all ${
                      isDark 
                        ? 'bg-slate-950 border-slate-800 text-white focus:border-teal-500' 
                        : 'bg-slate-100 border-slate-200/80 text-slate-800 focus:border-teal-500'
                    }`}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Non-Binary">Non-Binary</option>
                    <option value="Prefer Not to Say">Prefer not to say</option>
                  </select>
                </div>
              </div>

               {/* Category selector */}
              <div className="space-y-1.5">
                <label className={`text-xs font-bold uppercase tracking-wider block ${isDark ? "text-slate-400" : "text-slate-500"}`}>Category (For Cutoffs)</label>
                <div className="flex flex-wrap gap-2.5 text-xs">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setProfile({ ...profile, category: cat })}
                      className={`px-5 py-2.5 rounded-[18px] border-2 font-black tracking-wide transition-all cursor-pointer ${
                        profile.category === cat
                          ? 'bg-teal-500 border-teal-400 text-white shadow-[0_6px_14px_rgba(20,184,166,0.35),inset_2px_2px_4px_rgba(255,255,255,0.4)] scale-105'
                          : isDark
                            ? 'bg-slate-800 border-slate-700 hover:border-slate-600 text-slate-300'
                            : 'bg-white border-slate-200 hover:border-slate-300 text-slate-600 shadow-sm'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <GraduationCap className="text-teal-400 w-5 h-5" />
                <span className={`text-[11px] font-mono font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Step 2: Education & Location
                </span>
              </div>
              <h3 className={`text-xl font-display font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                Tell us about your background
              </h3>

              {/* Education Grid */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Qualification</label>
                  <select 
                    value={profile.qualification}
                    onChange={(e) => setProfile({ ...profile, qualification: e.target.value })}
                    className={`w-full p-3 rounded-[20px] border-2 text-xs font-black outline-none ${
                      isDark 
                        ? 'bg-slate-950 border-slate-800 text-white' 
                        : 'bg-slate-100 border-slate-200/80 text-slate-800 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.06)]'
                    }`}
                  >
                    {popularQualifications.map((val) => (
                      <option key={val} value={val}>{val}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Specialization</label>
                  <select 
                    value={profile.branch}
                    onChange={(e) => setProfile({ ...profile, branch: e.target.value })}
                    className={`w-full p-3 rounded-[20px] border-2 text-xs font-black outline-none ${
                      isDark 
                        ? 'bg-slate-950 border-slate-800 text-white' 
                        : 'bg-slate-100 border-slate-200/80 text-slate-800 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.06)]'
                    }`}
                  >
                    {branches.map((val) => (
                      <option key={val} value={val}>{val}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Geography (State Select) */}
              <div className="space-y-1 text-left">
                <label className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>State</label>
                <select 
                  value={profile.state}
                  onChange={(e) => setProfile({ ...profile, state: e.target.value, district: 'All' })}
                  className={`w-full p-3 rounded-[20px] border-2 text-xs font-black outline-none ${
                    isDark 
                      ? 'bg-slate-950 border-slate-800 text-white' 
                      : 'bg-slate-100 border-slate-200/80 text-slate-800 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.06)]'
                  }`}
                >
                  {statesOfIndia.map((val) => (
                    <option key={val} value={val}>{val}</option>
                  ))}
                </select>
              </div>

              {/* Languages List (Multiple selection chips) */}
              <div className="space-y-1.5">
                <label className={`text-xs font-bold uppercase tracking-wider block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Known Languages</label>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {languagesList.map((lang) => {
                    const selected = profile.languages.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => toggleLanguage(lang)}
                        className={`px-4 py-2 rounded-[16px] border-2 font-black flex items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                          selected
                            ? 'bg-teal-500 border-teal-400 text-white shadow-[0_4px_10px_rgba(20,184,166,0.25)] scale-105'
                            : isDark
                              ? 'bg-slate-800/60 border-slate-700 text-slate-400'
                              : 'bg-white border-slate-200 text-slate-600 shadow-sm'
                        }`}
                      >
                        <span>{lang}</span>
                        {selected && <Check className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="text-teal-400 w-5 h-5" />
                <span className={`text-[11px] font-mono font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Step 3: Goals & Career Interests
                </span>
              </div>
              <h3 className={`text-xl font-display font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                Set your digital career compass
              </h3>

              {/* Career Goal */}
              <div className="space-y-1">
                <label className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Career Goal (In your words)</label>
                <input 
                  type="text" 
                  value={profile.careerGoal}
                  onChange={(e) => setProfile({ ...profile, careerGoal: e.target.value })}
                  placeholder="e.g. Become an Officer, Cyber Specialist, or Scientist"
                  className={`w-full p-3.5 rounded-[22px] border-2 text-sm font-bold outline-none transition-all ${
                    isDark 
                      ? 'bg-slate-950 border-slate-800 text-white shadow-[inset_2px_2px_4px_rgba(0,0,0,0.5)] focus:border-teal-500' 
                      : 'bg-slate-100 border-slate-200 text-slate-800 shadow-[inset_2px_2px_4px_rgba(100,116,139,0.1)] focus:border-teal-500'
                  }`}
                />
              </div>

              {/* Interests Multiple select */}
              <div className="space-y-1.5">
                <label className={`text-xs font-bold uppercase tracking-wider block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Preferred Government Fields</label>
                <div className="flex flex-col gap-2">
                  {careerInterestsList.map((interest) => {
                    const selected = profile.careerInterests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => toggleInterest(interest)}
                        className={`w-full p-3.5 rounded-[20px] border-2 flex items-center justify-between text-xs font-black text-left transition-all cursor-pointer ${
                          selected
                            ? isDark
                              ? 'bg-teal-950/60 border-teal-500/50 text-teal-300 shadow-[0_4px_12px_rgba(20,184,166,0.15),inset_2px_2px_4px_rgba(255,255,255,0.05)]'
                              : 'bg-teal-50 border-teal-400 text-teal-900 shadow-[0_4px_12px_rgba(20,184,166,0.12),inset_2px_2px_4px_rgba(255,255,255,0.8)] scale-[1.01]'
                            : isDark
                              ? 'bg-slate-900 border-slate-800 text-slate-350 hover:border-slate-700 hover:text-white'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 shadow-sm'
                        }`}
                      >
                        <span>{interest}</span>
                        {selected ? (
                          <div className="w-5.5 h-5.5 rounded-full bg-teal-500 text-white flex items-center justify-center shadow-sm">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <div className={`w-5.5 h-5.5 rounded-full border-2 ${isDark ? 'border-slate-600' : 'border-slate-300'}`} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Buttons Row within Form */}
      <div className="flex gap-3 mt-auto pt-3 border-t border-slate-400/10">
        {step > 1 && (
          <button
            onClick={handleBack}
            className={`p-3.5 rounded-xl border flex items-center justify-center cursor-pointer transition ${
              isDark 
                ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}

        <button
          onClick={handleNext}
          disabled={!profile.name.trim()}
          className={`flex-1 py-3.5 px-5 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition active:scale-95 ${
            !profile.name.trim() 
              ? 'bg-slate-500/40 cursor-not-allowed text-slate-400' 
              : 'bg-gradient-to-r from-teal-600 to-teal-500 hover:brightness-105 shadow-md shadow-teal-500/10'
          }`}
        >
          <span>{step === 3 ? "Complete Navigator Config" : "Continue"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
