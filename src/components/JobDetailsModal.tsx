import { motion } from 'motion/react';
import { Job } from '../types';
import { 
  X, 
  MapPin, 
  Check, 
  FileText, 
  Layers, 
  Award, 
  Globe, 
  ExternalLink,
  BookOpen,
  CalendarCheck,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

interface JobDetailsModalProps {
  key?: string;
  job: Job;
  onClose: () => void;
  onApply: (jobId: string) => void;
  trackerStatus: string;
  darkMode: boolean;
}

export default function JobDetailsModal({ job, onClose, onApply, trackerStatus, darkMode }: JobDetailsModalProps) {
  const isDark = darkMode;

  return (
    <div className="fixed inset-0 z-55 flex items-end justify-center select-none bg-black/60 backdrop-blur-xs p-1">
      {/* Drawer content */}
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 220 }}
        className={`w-full max-w-md h-[88vh] rounded-t-[32px] shadow-2xl flex flex-col overflow-hidden outline-hidden ${
          isDark ? 'bg-slate-900 border-t border-slate-700/60' : 'bg-white border-t border-slate-200'
        }`}
      >
        {/* drag indicator style header */}
        <div className="flex justify-center py-3 shrink-0">
          <div className="w-12 h-1.5 bg-slate-500/20 rounded-full" />
        </div>

        {/* Modal Header */}
        <div className="px-5 pb-3 flex justify-between items-start shrink-0">
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono font-bold text-teal-400 bg-teal-400/10 border border-teal-500/15 px-2 py-0.5 rounded uppercase">
              {job.code}
            </span>
            <h2 className={`text-lg font-black font-display leading-snug mt-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {job.title}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className={`p-2 rounded-full cursor-pointer transition ${
              isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-8 space-y-5 text-left text-xs">
          
          {/* Card: Key Info Summary */}
          <div className={`p-4 rounded-2xl grid grid-cols-2 gap-3 border ${
            isDark ? 'bg-slate-800/50 border-slate-700/50' : 'bg-slate-50/70 border-slate-150'
          }`}>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Starting Salary</span>
              <span className={`font-black text-xs ${isDark ? 'text-white' : 'text-slate-800'}`}>{job.salary}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Age Eligibility</span>
              <span className={`font-black text-xs ${isDark ? 'text-white' : 'text-slate-800'}`}>{job.ageLimit}</span>
            </div>
          </div>

          {/* Block: General Description */}
          <div className="space-y-1.5">
            <h4 className={`text-xs font-black uppercase tracking-wide flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-805'}`}>
              <FileText className="w-4 h-4 text-teal-400" />
              <span>Job Responsibilities</span>
            </h4>
            <p className={`leading-relaxed font-semibold pr-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {job.description}
            </p>
          </div>

          {/* Block: Eligibility Requirements */}
          <div className="space-y-1.5">
            <h4 className={`text-xs font-black uppercase tracking-wide flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-850'}`}>
              <Layers className="w-4 h-4 text-amber-500" />
              <span>Educational Criteria</span>
            </h4>
            <div className={`p-3 rounded-xl font-bold border ${
              isDark ? 'bg-slate-800/30 border-slate-700/40 text-slate-300' : 'bg-amber-50/20 border-amber-500/10 text-slate-700'
            }`}>
              {job.eligibility}
            </div>
          </div>

          {/* Block: Selection Process */}
          <div className="space-y-2">
            <h4 className={`text-xs font-black uppercase tracking-wide flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-850'}`}>
              <Award className="w-4 h-4 text-indigo-400" />
              <span>Selection Phases</span>
            </h4>
            <div className="space-y-1.5 pl-1">
              {job.selectionProcess.map((phase, idx) => (
                <div key={idx} className="flex gap-2.5 items-start">
                  <div className="w-5 h-5 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center font-bold text-teal-400 text-[10px] mt-0.5 shrink-0">
                    {idx + 1}
                  </div>
                  <span className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {phase}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Block: Exam Pattern */}
          <div className="space-y-1.5">
            <h4 className={`text-xs font-black uppercase tracking-wide flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-850'}`}>
              <CalendarCheck className="w-4 h-4 text-teal-400" />
              <span>Written Exam Pattern</span>
            </h4>
            <p className={`p-3 rounded-xl leading-relaxed italic border ${
              isDark ? 'bg-slate-800/40 border-slate-700/40 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
            }`}>
              {job.examPattern}
            </p>
          </div>

          {/* Block: Syllabus Overview */}
          <div className="space-y-2">
            <h4 className={`text-xs font-black uppercase tracking-wide flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-850'}`}>
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>Syllabus Coverage</span>
            </h4>
            <ul className="grid grid-cols-1 gap-1.5 pl-2">
              {job.syllabus.map((syll, idx) => (
                <li key={idx} className="flex gap-2 items-start">
                  <span className="text-teal-400 text-sm leading-none">•</span>
                  <span className={`font-semibold ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{syll}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Block: Previous Year Cutoff */}
          <div className="space-y-1.5">
            <h4 className={`text-xs font-black uppercase tracking-wide flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-850'}`}>
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span>Cutoff Archives</span>
            </h4>
            <div className={`p-3 rounded-xl font-bold flex justify-between items-center ${
              isDark ? 'bg-slate-800/30 text-amber-400 border border-slate-705' : 'bg-amber-500/10 text-amber-600 border border-amber-500/10'
            }`}>
              <span>Last Year cutoff score:</span>
              <span className="font-mono font-black">{job.cutoff.split(': ')[1] || job.cutoff}</span>
            </div>
          </div>
        </div>

        {/* Modal Sticky Footer Actions */}
        <div className={`p-4 border-t flex gap-2.5 shrink-0 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white/95 border-slate-100'
        }`}>
          {/* Official Website Button */}
          <a
            href={job.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3.5 rounded-xl border flex items-center justify-center cursor-pointer transition ${
              isDark 
                ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-755' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Globe className="w-5 h-5" />
          </a>

          {/* Apply Now Dynamic Core Tracker Button */}
          <button
            onClick={() => onApply(job.id)}
            className={`flex-1 py-3 px-5 font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition ${
              trackerStatus === 'Applied'
                ? 'bg-emerald-500/15 border border-emerald-500/35 text-emerald-400'
                : 'bg-gradient-to-r from-teal-500 to-teal-600 text-white hover:brightness-105 active:scale-95 shadow-md shadow-teal-500/10'
            }`}
          >
            {trackerStatus === 'Applied' ? (
              <>
                <CheckCircle className="w-4.5 h-4.5" />
                <span>Applied - Checked in Tracker</span>
              </>
            ) : (
              <>
                <ExternalLink className="w-4.5 h-4.5" />
                <span>Mark as Applied & Track</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
