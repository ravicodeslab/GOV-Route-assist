import { ApplicationTracker } from '../types';
import { Clock, CheckCircle, ChevronRight, Activity, Layers, ArrowUpRight } from 'lucide-react';

interface ApplicationTrackerScreenProps {
  applications: ApplicationTracker[];
  onCycleStatus: (jobId: string) => void;
  onSelectJobById: (jobId: string) => void;
  darkMode: boolean;
}

export default function ApplicationTrackerScreen({ 
  applications, 
  onCycleStatus, 
  onSelectJobById,
  darkMode 
}: ApplicationTrackerScreenProps) {
  const isDark = darkMode;

  // Let's define the 5-step lifecycle
  const steps = [
    'Not Applied',
    'Applied',
    'Admit Card Released',
    'Exam Scheduled',
    'Result Pending'
  ] as const;

  const getStepIndex = (status: typeof steps[number]): number => {
    return steps.indexOf(status);
  };

  const getStatusColor = (status: typeof steps[number]) => {
    switch (status) {
      case 'Not Applied': return 'text-slate-400 bg-slate-500/10 border-slate-500/10';
      case 'Applied': return 'text-teal-400 bg-teal-500/10 border-teal-500/10';
      case 'Admit Card Released': return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/10';
      case 'Exam Scheduled': return 'text-amber-500 bg-amber-500/10 border-amber-500/10';
      case 'Result Pending': return 'text-rose-400 bg-rose-500/10 border-rose-500/10';
    }
  };

  return (
    <div className="space-y-4 overflow-y-auto no-scrollbar h-full px-1 pb-4 select-none text-left">
      {/* Tracker Header */}
      <div>
        <h2 className={`text-xl font-display font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-905'}`}>
          Career <span className="text-teal-400">Application Tracker</span>
        </h2>
        <p className="text-[11px] font-medium text-slate-500 mb-3 mt-0.5">
          Progress lifecycle from draft state to exam schedules and results
        </p>
      </div>

      {/* Stats Counter Card */}
      <div className={`p-4 rounded-2xl flex items-center justify-between border ${
        isDark ? 'bg-slate-800/80 border-slate-700/60' : 'bg-white border-slate-200'
      }`}>
        <div className="space-y-0.5">
          <span className="text-[10px] text-slate-400 uppercase font-bold block">Filing Statistics</span>
          <div className={`text-sm font-black ${isDark ? 'text-white' : 'text-slate-800'}`}>
            {applications.filter(a => a.status !== 'Not Applied').length} Active Applications
          </div>
        </div>
        <div className="text-[10px] bg-teal-500/10 text-teal-400 border border-teal-500/15 font-black px-2.5 py-1 rounded-xl">
          LIFECYCLE LIVE
        </div>
      </div>

      {/* Dynamic Tracker List */}
      <div className="space-y-4">
        {applications.map((app) => {
          const stepIndex = getStepIndex(app.status);
          const completionPercentage = Math.round(((stepIndex + 1) / steps.length) * 100);

          return (
            <div 
              key={app.jobId}
              className={`p-4 rounded-2xl border transition ${
                isDark 
                  ? 'bg-slate-805 border-slate-705' 
                  : 'bg-white border-slate-200 shadow-sm shadow-slate-100'
              }`}
            >
              {/* Card top */}
              <div className="flex justify-between items-start mb-2">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-slate-400 block tracking-wider font-bold">
                    ID: {app.jobCode}
                  </span>
                  <h3 className={`text-xs font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-820'}`}>
                    {app.jobTitle}
                  </h3>
                </div>

                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border ${getStatusColor(app.status)}`}>
                  {app.status}
                </span>
              </div>

              {/* 5-Step visual timeline dots */}
              <div className="mt-4 mb-4 relative px-1">
                {/* Horizontal progress bar */}
                <div className="absolute top-[9px] left-0 right-0 h-1 bg-slate-300/20 rounded-full z-0 overflow-hidden">
                  <div 
                    style={{ width: `${(stepIndex / (steps.length - 1)) * 100}%` }}
                    className="h-full bg-linear-to-r from-teal-500 to-indigo-500 transition-all duration-300"
                  />
                </div>

                {/* Dots row */}
                <div className="relative flex justify-between z-10">
                  {steps.map((st, sIdx) => {
                    const isPassed = sIdx <= stepIndex;
                    const isActive = sIdx === stepIndex;
                    
                    let nodeClass = '';
                    if (isActive) {
                      nodeClass = 'bg-teal-500 text-white border-4 border-slate-900 ring-2 ring-teal-500 scale-110';
                    } else if (isPassed) {
                      nodeClass = 'bg-teal-600 text-white';
                    } else {
                      nodeClass = isDark ? 'bg-slate-755 text-slate-500' : 'bg-slate-200 text-slate-400';
                    }

                    return (
                      <div key={st} className="flex flex-col items-center">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[9px] transition-all duration-200 ${nodeClass}`}>
                          {sIdx + 1}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Quick labels footer mapping current stage to first and last steps */}
                <div className="flex justify-between text-[8px] text-slate-400 font-bold uppercase tracking-wider mt-1 px-1">
                  <span>Register</span>
                  <span>Exam</span>
                  <span>Results Out</span>
                </div>
              </div>

              {/* Action row with cycle status triggers */}
              <div className="flex gap-2.5 items-center justify-between border-t border-slate-400/10 pt-3 mt-3">
                <button
                  onClick={() => onSelectJobById(app.jobId)}
                  className="flex items-center gap-1 text-[10.5px] font-bold text-teal-400 hover:underline cursor-pointer"
                >
                  <span>Read Syllabus</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onCycleStatus(app.jobId)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black cursor-pointer transition ${
                    isDark 
                      ? 'bg-slate-800 hover:bg-slate-750 text-slate-200' 
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  Update Stage Step ⚡
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
