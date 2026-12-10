import { useState, useEffect, ReactNode } from 'react';
import { motion } from 'motion/react';
import { 
  Home, 
  Search, 
  Bot, 
  User, 
  MapPin, 
  Wifi, 
  Battery, 
  Signal, 
  Compass,
  Briefcase,
  Sparkles,
  CheckCircle,
  Plus
} from 'lucide-react';

interface PhoneSimulatorProps {
  children: ReactNode;
  activeTab: 'home' | 'jobs' | 'gps' | 'mentor' | 'profile' | 'roadmap' | 'calendar' | 'tracker';
  setActiveTab: (tab: any) => void;
  isOnboarded: boolean;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  profileName?: string;
  studyPercentage?: number;
}

export default function PhoneSimulator({ 
  children, 
  activeTab, 
  setActiveTab, 
  isOnboarded, 
  darkMode,
  setDarkMode,
  profileName,
  studyPercentage = 0
}: PhoneSimulatorProps) {
  const [time, setTime] = useState('');

  // Local Time tracking
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateClock();
    const interval = setInterval(updateClock, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="phone-bezel-frame" className={`relative flex flex-col lg:flex-row items-center justify-center min-h-screen py-8 px-4 md:px-8 lg:px-12 gap-10 overflow-x-hidden transition-all duration-300 ${
      darkMode ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-800'
    }`}>
      
      {/* Visual background ambient circles for "Claymorphic glass depth" aura */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full bg-teal-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[130px] pointer-events-none" />

      {/* Main Bezel Column (Left column on large display, Centered otherwise) */}
      <div className="flex flex-col items-center shrink-0 z-10">
        <div className={`relative w-[392px] h-[784px] rounded-[52px] p-3.5 flex flex-col transition shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border-4 ${
          darkMode 
            ? 'bg-slate-900 border-slate-750 shadow-slate-950/50' 
            : 'bg-white border-slate-300 shadow-slate-800/25'
        }`}>
          
          {/* Dynamic Notch and camera hole */}
          <div className="absolute top-5 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full flex items-center justify-between px-4 z-40">
            <div className="w-3.5 h-3.5 rounded-full bg-slate-900 border-2 border-slate-800 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-950" />
            </div>
            <div className="w-12 h-1 bg-slate-800 rounded-full" />
          </div>

          {/* 1. View Shell container inside Phone Bezel */}
          <div className={`flex-1 flex flex-col h-full rounded-[38px] overflow-hidden relative border ${
            darkMode 
              ? 'bg-slate-905 bg-slate-900 border-slate-850 text-white' 
              : 'bg-[#F8FAFC] border-slate-200 text-slate-800'
          }`}>
            
            {/* 2. Top Interactive Status Bar */}
            <div className={`h-8 px-6 pt-1 flex justify-between items-center text-[10.5px] font-mono font-bold tracking-tight select-none shrink-0 z-30 ${
              darkMode ? 'text-slate-400' : 'text-slate-500'
            }`}>
              <span>{time || "09:41"}</span>
              
              <div className="flex gap-1.5 items-center">
                <Signal className="w-3.5 h-3.5" />
                <span className="text-[9px] font-black uppercase">5G</span>
                <Wifi className="w-3.5 h-3.5" />
                <div className="flex items-center gap-0.5">
                  <Battery className="w-4 h-4" />
                  <span className="text-[8.5px]">92%</span>
                </div>
              </div>
            </div>

            {/* Virtual Top Spacer to prevent content overlaying dynamic notch */}
            <div className="h-2 shrink-0" />

            {/* 3. Screen Main Interactive Panel */}
            <div className="flex-1 overflow-hidden relative px-4 pb-2">
              {children}
            </div>

            {/* 4. Bottom Tab bar Navigation (Only active once onboarded) */}
            {isOnboarded && (
              <div className={`h-16 px-4 flex items-center justify-between border-t shrink-0 z-40 ${
                darkMode 
                  ? 'bg-slate-900/95 border-slate-800 text-slate-400' 
                  : 'bg-white/95 border-slate-150 text-slate-600'
              }`}>
                
                {/* Home Tab */}
                <button 
                  id="nav-home"
                  onClick={() => setActiveTab('home')}
                  className={`flex flex-col items-center justify-center py-2 flex-1 cursor-pointer transition ${
                    activeTab === 'home' 
                      ? 'text-teal-400 font-extrabold scale-105' 
                      : darkMode ? 'hover:text-slate-200 text-slate-500' : 'hover:text-slate-800 text-slate-400'
                  }`}
                >
                  <Home className="w-5 h-5 mb-1" />
                  <span className="text-[9px] font-bold tracking-wide">Home</span>
                </button>

                {/* Jobs Tab */}
                <button 
                  id="nav-jobs"
                  onClick={() => setActiveTab('jobs')}
                  className={`flex flex-col items-center justify-center py-2 flex-1 cursor-pointer transition ${
                    activeTab === 'jobs' || activeTab === 'tracker'
                      ? 'text-teal-400 font-extrabold scale-105' 
                      : darkMode ? 'hover:text-slate-200 text-slate-500' : 'hover:text-slate-800 text-slate-400'
                  }`}
                >
                  <Briefcase className="w-5 h-5 mb-1" />
                  <span className="text-[9px] font-bold tracking-wide">Jobs</span>
                </button>

                {/* GPS Roadmap Tab */}
                <button 
                  id="nav-gps"
                  onClick={() => {
                    setActiveTab('gps');
                  }}
                  className={`flex flex-col items-center justify-center py-2 flex-1 cursor-pointer transition ${
                    activeTab === 'gps' || activeTab === 'roadmap'
                      ? 'text-teal-400 font-extrabold scale-105' 
                      : darkMode ? 'hover:text-slate-200 text-slate-500' : 'hover:text-slate-800 text-slate-400'
                  }`}
                >
                  <Compass className="w-5 h-5 mb-1" />
                  <span className="text-[9px] font-bold tracking-wide">GPS</span>
                </button>

                {/* AI Mentor */}
                <button 
                  id="nav-mentor"
                  onClick={() => setActiveTab('mentor')}
                  className={`flex flex-col items-center justify-center py-2 flex-1 cursor-pointer transition ${
                    activeTab === 'mentor' 
                      ? 'text-teal-400 font-extrabold scale-105' 
                      : darkMode ? 'hover:text-slate-200 text-slate-500' : 'hover:text-slate-800 text-slate-400'
                  }`}
                >
                  <Bot className="w-5 h-5 mb-1" />
                  <span className="text-[9px] font-bold tracking-wide">AI Mentor</span>
                </button>

                {/* Profile */}
                <button 
                  id="nav-profile"
                  onClick={() => setActiveTab('profile')}
                  className={`flex flex-col items-center justify-center py-2 flex-1 cursor-pointer transition ${
                    activeTab === 'profile' 
                      ? 'text-teal-400 font-extrabold scale-105' 
                      : darkMode ? 'hover:text-slate-200 text-slate-500' : 'hover:text-slate-800 text-slate-400'
                  }`}
                >
                  <User className="w-5 h-5 mb-1" />
                  <span className="text-[9px] font-bold tracking-wide">Profile</span>
                </button>
              </div>
            )}

            {/* Android Home Bar Indicator / Physical edge line */}
            <div className="h-2 w-full flex items-center justify-center pb-2 shrink-0 select-none pointer-events-none">
              <div className="w-28 h-1 bg-slate-500/20 rounded-full" />
            </div>
          </div>
        </div>

        {/* Dynamic Nav dots at bottom of device */}
        {isOnboarded && (
          <div className="flex gap-2.5 mt-5">
            <button 
              onClick={() => setActiveTab('home')}
              className={`nav-dot h-2 rounded-full transition-all duration-300 ${activeTab === 'home' ? 'bg-teal-500 w-6' : 'bg-slate-400/40 w-2'}`} 
            />
            <button 
              onClick={() => setActiveTab('jobs')}
              className={`nav-dot h-2 rounded-full transition-all duration-300 ${activeTab === 'jobs' || activeTab === 'tracker' ? 'bg-teal-500 w-6' : 'bg-slate-400/40 w-2'}`} 
            />
            <button 
              onClick={() => setActiveTab('gps')}
              className={`nav-dot h-2 rounded-full transition-all duration-300 ${activeTab === 'gps' || activeTab === 'roadmap' ? 'bg-teal-500 w-6' : 'bg-slate-400/40 w-2'}`} 
            />
            <button 
              onClick={() => setActiveTab('mentor')}
              className={`nav-dot h-2 rounded-full transition-all duration-300 ${activeTab === 'mentor' ? 'bg-teal-500 w-6' : 'bg-slate-400/40 w-2'}`} 
            />
            <button 
              onClick={() => setActiveTab('profile')}
              className={`nav-dot h-2 rounded-full transition-all duration-300 ${activeTab === 'profile' ? 'bg-teal-500 w-6' : 'bg-slate-400/40 w-2'}`} 
            />
          </div>
        )}
      </div>

      {/* 5. Responsive Side Bento Grid layout on Desktop (Visually Stunning Showcase) */}
      {isOnboarded && (
        <div className={`hidden lg:flex flex-col gap-6 w-[560px] h-[784px] justify-between text-left transition-all shrink-0 z-10`}>
          <header className="flex justify-between items-end pb-1 shrink-0">
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-widest text-teal-500">Dashboard Overview</span>
              <h1 className={`text-3xl font-black tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Welcome back, <span className="text-teal-500">{profileName || "Aditya"}</span>
              </h1>
            </div>
            
            <button 
              onClick={() => setActiveTab('jobs')}
              className="clay-btn bg-teal-500 hover:bg-[#119385] text-white font-bold text-xs uppercase tracking-wider px-5 py-3 hover:scale-105 cursor-pointer shadow-[0_6px_12px_rgba(20,184,166,0.3)] transition-all"
            >
              Find Jobs Now
            </button>
          </header>

          {/* Grid Layout of Bento boxes */}
          <div className="grid grid-cols-2 gap-5 flex-1">
            
            {/* Box 1: Career GPS Roadmap */}
            <div 
              onClick={() => setActiveTab('gps')}
              className={`p-5 flex flex-col justify-between cursor-pointer group hover:scale-[1.01] transition-all duration-300 ${
                darkMode ? 'clay-card-dark text-white' : 'clay-card-light text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-bold text-base">Career GPS Roadmap</h2>
                <span className={`text-[10px] font-bold text-amber-500 px-2.5 py-1 rounded-full ${
                  darkMode ? 'bg-amber-500/10' : 'bg-amber-50 border border-amber-250'
                }`}>Target: Officer</span>
              </div>
              
              <div className={`p-4 flex flex-col gap-2.5 justify-center flex-1 rounded-2xl ${
                darkMode ? 'clay-inset-dark' : 'clay-inset-light'
              }`}>
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-teal-500 flex items-center justify-center text-white text-xs font-black">01</div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-slate-400 uppercase">Current Phase</span>
                    <span className="text-xs font-bold leading-tight">Final Year Aspirant</span>
                  </div>
                </div>
                <div className="h-4 border-l-2 border-dashed border-teal-400/40 ml-3.5"></div>
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-indigo-500/80 flex items-center justify-center text-white text-xs font-black">02</div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-slate-400 uppercase">Ultimate Goal</span>
                    <span className="text-xs font-bold leading-tight">SSC CGL Tier 1 / RRB</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Box 2: AI Mentor Insights */}
            <div 
              onClick={() => setActiveTab('mentor')}
              className={`p-5 flex flex-col justify-between cursor-pointer group hover:scale-[1.01] transition-all duration-300 ${
                darkMode ? 'clay-card-dark text-white' : 'clay-card-indigo-puffy text-indigo-950'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-xl bg-teal-500 flex items-center justify-center text-base shrink-0 shadow-sm shadow-teal-500/20">✨</div>
                <h2 className="font-bold text-base">AI Mentor Insights</h2>
              </div>
              
              <div className="flex-1 flex flex-col gap-2.5 justify-center mb-1">
                <div className={`p-3.5 rounded-2xl rounded-bl-none text-[11px] leading-relaxed ${
                  darkMode ? 'clay-inset-dark text-slate-300' : 'clay-inset-light text-slate-700 font-medium'
                }`}>
                  Based on your B.Tech engineering qualifications, we found high suitability matching for <b>NIC Scientist B</b>!
                </div>
                <div className="p-2 rounded-2xl rounded-br-none text-[10px] self-end font-bold uppercase tracking-wider bg-teal-500/10 text-teal-600 border border-teal-500/20 shrink-0">
                  Add syllabus
                </div>
              </div>
            </div>

            {/* Box 3: Study Progress progress indicators */}
            <div 
              onClick={() => setActiveTab('roadmap')}
              className={`p-5 flex flex-col cursor-pointer group hover:scale-[1.01] transition-all duration-300 ${
                darkMode ? 'clay-card-dark text-white' : 'clay-card-light text-slate-800'
              }`}
            >
              <h2 className="font-bold text-base mb-3">Study Progress</h2>
              <div className="grid grid-cols-2 gap-3 flex-1 h-full">
                <div className={`p-4 flex flex-col items-center justify-center rounded-2xl ${
                  darkMode ? 'clay-inset-dark' : 'clay-inset-light'
                }`}>
                  <div className="text-2xl font-black text-teal-500 font-display">{studyPercentage}%</div>
                  <div className="text-[9px] uppercase font-bold text-slate-450 text-slate-400 mt-1 text-center">Completed</div>
                </div>
                <div className={`p-4 flex flex-col items-center justify-center rounded-2xl ${
                  darkMode ? 'clay-inset-dark' : 'clay-inset-light'
                }`}>
                  <div className="text-2xl font-black text-amber-500 font-display">12</div>
                  <div className="text-[9px] uppercase font-bold text-slate-450 text-slate-400 mt-1 text-center">Mock Tests</div>
                </div>
              </div>
            </div>

            {/* Box 4: Quick Eligibility checklist dashboard */}
            <div 
              onClick={() => setActiveTab('jobs')}
              className={`p-5 flex flex-col justify-between cursor-pointer group hover:scale-[1.01] transition-all duration-300 ${
                darkMode ? 'clay-card-dark text-white' : 'clay-card-light text-slate-800'
              }`}
            >
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-bold text-base">Quick Eligibility</h2>
                <div className="w-6 h-6 rounded-full bg-teal-500/10 text-teal-500 flex items-center justify-center text-xs">✓</div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-1.5 hover:bg-slate-500/5 rounded-xl transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-500 font-black text-[10px] flex items-center justify-center">SSC</div>
                  <div className="flex-1">
                    <div className="text-xs font-bold leading-tight">CGL - Specialist</div>
                    <div className="text-[9px] text-slate-400 uppercase">ELIGIBLE: YES</div>
                  </div>
                  <CheckCircle className="w-4 h-4 text-teal-500 shrink-0" />
                </div>
                <div className="flex items-center gap-3 p-1.5 hover:bg-slate-500/5 rounded-xl transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-500 font-black text-[10px] flex items-center justify-center">RRB</div>
                  <div className="flex-1">
                    <div className="text-xs font-bold leading-tight">NTPC Station Master</div>
                    <div className="text-[9px] text-slate-400 uppercase">ELIGIBLE: YES</div>
                  </div>
                  <CheckCircle className="w-4 h-4 text-teal-500 shrink-0" />
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
