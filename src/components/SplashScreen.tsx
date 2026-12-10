import { motion } from 'motion/react';
import { Compass, ShieldCheck } from 'lucide-react';

interface SplashScreenProps {
  onStart: () => void;
  darkMode: boolean;
}

export default function SplashScreen({ onStart, darkMode }: SplashScreenProps) {
  const isDark = darkMode;

  return (
    <div id="splash-container" className="flex flex-col items-center justify-between h-full p-8 text-center select-none">
      {/* Spacer */}
      <div className="h-4"></div>

      {/* Hero Central Graphic */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className={`relative w-28 h-28 flex items-center justify-center rounded-full mb-6 ${
          isDark 
            ? 'bg-radial from-teal-500/30 to-slate-800 border-4 border-teal-500/50 shadow-lg shadow-teal-500/20' 
            : 'bg-radial from-teal-500/20 to-white border-4 border-teal-400 shadow-xl shadow-teal-400/20'
        } animate-float`}>
          <Compass className="w-14 h-14 text-teal-400" />
          <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white rounded-full p-1.5 shadow-md">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
        </div>

        <h1 className={`text-4xl font-display font-extrabold tracking-tight mb-3 ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}>
          GovRoute <span className="text-teal-400">AI</span>
        </h1>
        
        <p className={`text-sm max-w-xs font-semibold px-2 ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}>
          Your Personal Government Career Navigator
        </p>
      </motion.div>

      {/* Tagline & Call-To-Action */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="w-full max-w-sm flex flex-col items-center"
      >
        {/* Pitch Bullet points inside a clay card */}
        <div className={`w-full p-4 mb-6 text-left text-xs rounded-2xl ${
          isDark ? 'bg-slate-800/60 text-slate-300 border border-slate-700/50' : 'bg-white/80 text-slate-600 border border-slate-200/65'
        } shadow-sm backdrop-blur-sm`}>
          <div className="flex items-center gap-3 mb-2">
            <span className="w-2 h-2 rounded-full bg-teal-400"></span>
            <span>Direct eligibility tracking with state & qualification filters.</span>
          </div>
          <div className="flex items-center gap-3 mb-2">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            <span>AI Career Roadmaps and adaptive mentoring.</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
            <span>Full countdown schedules, syllabi and selection info.</span>
          </div>
        </div>

        <button
          id="btn-get-started"
          onClick={onStart}
          className={`w-full py-4 px-6 text-white font-bold text-base rounded-2xl cursor-pointer shadow-lg transform transition active:scale-95 ${
            isDark 
              ? 'bg-gradient-to-r from-teal-500 to-teal-400 hover:brightness-110 shadow-teal-500/20' 
              : 'bg-gradient-to-r from-teal-500 to-emerald-400 hover:brightness-105 shadow-teal-400/30'
          }`}
        >
          Get Started
        </button>

        <p className={`text-[10px] mt-4 font-mono uppercase tracking-widest ${
          isDark ? 'text-slate-500' : 'text-slate-400'
        }`}>
          Material Design 3 • Claymorphic MVP v1.1
        </p>
      </motion.div>
    </div>
  );
}
