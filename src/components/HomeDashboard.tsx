import { useState } from 'react';
import { motion } from 'motion/react';
import { UserProfile, Job, CalendarEvent, StudyModule } from '../types';
import { 
  Compass, 
  MapPin, 
  GraduationCap, 
  Sparkles, 
  Clock, 
  Calendar, 
  CheckSquare, 
  MessageSquareCode, 
  AlertCircle,
  TrendingUp,
  UserCheck,
  Flame,
  Trophy,
  Award
} from 'lucide-react';

interface HomeDashboardProps {
  profile: UserProfile;
  jobs: Job[];
  calendarEvents: CalendarEvent[];
  studyRoadmap: StudyModule[];
  setActiveTab: (tab: any) => void;
  setSelectedJob: (job: Job | null) => void;
  darkMode: boolean;
  points: number;
  badges: string[];
  streak: number;
  onDailyCheckIn: () => boolean;
  completedMockTests: number;
}

export default function HomeDashboard({ 
  profile, 
  jobs, 
  calendarEvents, 
  studyRoadmap, 
  setActiveTab, 
  setSelectedJob,
  darkMode,
  points,
  badges,
  streak,
  onDailyCheckIn,
  completedMockTests
}: HomeDashboardProps) {
  const isDark = darkMode;
  const [claimMessage, setClaimMessage] = useState('');
  const [animateFlame, setAnimateFlame] = useState(false);

  // Let's filter eligible jobs based on robust qualification & branch rules
  const eligibleJobs = jobs.filter(job => {
    const qual = profile.qualification.toLowerCase();
    const branch = profile.branch.toLowerCase();
    
    const isGraduate = qual.includes('b.tech') || 
                       qual.includes('m.tech') || 
                       qual.includes('b.sc') || 
                       qual.includes('b.com') || 
                       qual.includes('ba') || 
                       qual.includes('mca') || 
                       qual.includes('bca');

    if (job.id === 'ssc-cgl' || job.id === 'ibps-po' || job.id === 'rrb-ntpc' || job.id === 'appsc-group2') {
      return isGraduate;
    }
    
    if (job.id === 'nic-scientist-b') {
      const isTechGrad = qual.includes('b.tech') || qual.includes('m.tech') || qual.includes('mca') || qual.includes('bca');
      const isCorrectBranch = branch.includes('computer') || branch.includes('information') || branch.includes('electronics') || branch.includes('eee');
      return isTechGrad && isCorrectBranch;
    }
    
    if (job.id === 'isro-ta') {
      const isDiplomaOrBsc = qual.includes('diploma') || qual.includes('b.sc');
      const isCorrectBranch = branch.includes('computer') || branch.includes('information');
      return isDiplomaOrBsc && isCorrectBranch;
    }

    if (job.id === 'ssc-je-ee' || job.id === 'rrb-je-ee') {
      const isElectricalBranch = branch.includes('electrical') || branch.includes('eee') || branch.includes('electronics');
      const isDiplomaOrBtech = qual.includes('diploma') || qual.includes('b.tech') || qual.includes('m.tech');
      return isDiplomaOrBtech && isElectricalBranch;
    }

    if (job.id === 'rrb-alp') {
      const isTechnical = qual.includes('diploma') || qual.includes('b.tech') || qual.includes('m.tech');
      const isCorrectBranch = branch.includes('electrical') || branch.includes('eee') || branch.includes('mechanical') || branch.includes('electronics');
      return isTechnical && isCorrectBranch;
    }

    return true; 
  });

  // Calculate study completion percentage
  let totalTopics = 0;
  let completedTopics = 0;
  studyRoadmap.forEach(module => {
    module.topics.forEach(t => {
      totalTopics++;
      if (t.completed) completedTopics++;
    });
  });
  const studyPercentage = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  // Readiness calculation: Study progress weighted 40% + Onboarding completion/age weighted 60%
  const readinessScore = Math.min(95, Math.round((studyPercentage * 0.4) + 60));

  // Get next 2 notifications/deadlines
  const recentDeadlines = calendarEvents
    .filter(e => e.type === 'application' || e.type === 'exam')
    .slice(0, 2);

  return (
    <div className="space-y-4 overflow-y-auto no-scrollbar h-full px-1 pb-4 select-none">
      {/* 1. Header Row */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/10 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-teal-400" />
              <span>NAVIGATOR LIVE</span>
            </span>
          </div>
          <h2 className={`text-xl font-display font-black mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Namaste, <span className="text-teal-400">{profile.name.split(' ')[0]}</span> 👋
          </h2>
          <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500 mt-0.5">
            <MapPin className="w-3 h-3 text-amber-500" />
            <span>{profile.state}</span>
          </div>
        </div>
        
        {/* Claymorphic Tiny User Badge */}
        <div 
          onClick={() => setActiveTab('profile')}
          className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition ${
            isDark ? 'bg-slate-800 border border-slate-700/60' : 'bg-white border border-slate-200'
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-teal-500 to-amber-400 flex items-center justify-center text-white font-extrabold text-xs">
            {profile.name.charAt(0)}
          </div>
        </div>
      </div>

      {/* 2. Interactive Career Readiness Score Card (Large Claymorphic Display) */}
      <div className={isDark ? 'clay-card-dark p-5 relative overflow-hidden' : 'clay-card-light p-5 relative overflow-hidden'}>
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Career Readiness Index
            </h3>
            <p className={`text-2xl font-display font-black ${isDark ? 'text-teal-400' : 'text-teal-600'}`}>
              {readinessScore}% <span className="text-xs font-medium text-slate-400">Excellent Start</span>
            </p>
          </div>
          <div className="bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>TIER 1 TARGETS</span>
          </div>
        </div>

        {/* Dynamic Progress indicator */}
        <div className="w-full bg-slate-300/20 h-3 rounded-full mt-4 overflow-hidden relative">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${readinessScore}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="h-full bg-linear-to-r from-teal-500 to-amber-400 rounded-full"
          />
        </div>

        <p className={`text-xs mt-3 leading-relaxed flex items-center gap-1.5 font-medium ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
          <UserCheck className="w-4.5 h-4.5 text-teal-400 shrink-0" />
          <span>You match <strong className="text-teal-400">{eligibleJobs.length}</strong> high-eligibility central exam postings!</span>
        </p>

        {/* Micro Clay bubble styling in card background */}
        <div className="absolute right-[-20px] bottom-[-20px] w-24 h-24 bg-teal-500/5 rounded-full blur-xl pointer-events-none" />
      </div>

      {/* Gamification & Daily Study Streak Center */}
      <div className={isDark ? 'clay-card-dark p-5 relative overflow-hidden' : 'clay-card-light p-5 relative overflow-hidden'}>
        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-1.5">
            <Trophy className="w-4.5 h-4.5 text-amber-500 animate-float" />
            <h4 className={`text-xs font-black uppercase tracking-wider ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              Prep Academy Rewards
            </h4>
          </div>
          <span className="text-[9.5px] font-extrabold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-500 border border-indigo-500/15">
            LEVEL 3 SCHOLAR
          </span>
        </div>

        {/* Dynamic Bento row: Streak and Points */}
        <div className="grid grid-cols-2 gap-3">
          {/* Daily Streak Card */}
          <div 
            onClick={() => {
              const success = onDailyCheckIn();
              if (success) {
                setClaimMessage('claimed');
                setAnimateFlame(true);
                setTimeout(() => setAnimateFlame(false), 800);
              } else {
                setClaimMessage('already');
              }
            }}
            className={`p-4 rounded-2xl cursor-pointer select-none transition-all ${
              isDark ? 'clay-inset-dark hover:bg-slate-900 border-slate-800' : 'clay-inset-light hover:bg-[#EEF2FF]'
            } flex flex-col justify-between relative overflow-hidden group active:scale-95`}
          >
            <div className="flex justify-between items-start">
              <span className="text-[9px] uppercase font-bold text-slate-400">Daily Streak</span>
              <Flame className={`w-5 h-5 transition-transform ${isDark ? 'text-rose-500' : 'text-orange-500'} ${animateFlame ? 'scale-150 duration-300' : 'group-hover:scale-110'}`} />
            </div>
            
            <div className="mt-2.5">
              <span className={`text-xl font-display font-black group-hover:text-amber-500 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>
                🔥 {streak} Days
              </span>
              <p className="text-[9px] text-slate-500 mt-0.5 font-bold uppercase tracking-wide">
                {claimMessage === 'claimed' ? '🎉 Day Logged +25 pts' : claimMessage === 'already' ? '✅ Logged for Today' : 'Tap to Log Daily study'}
              </p>
            </div>
          </div>

          {/* Prep Points Card */}
          <div className={`p-4 rounded-2xl flex flex-col justify-between ${
            isDark ? 'clay-inset-dark' : 'clay-inset-light'
          }`}>
            <div className="flex justify-between items-start">
              <span className="text-[9px] uppercase font-bold text-slate-400">Total Points</span>
              <Sparkles className="w-4 h-4 text-teal-400 animate-pulse" />
            </div>

            <div className="mt-2.5">
              <span className={`text-xl font-display font-black leading-tight block ${isDark ? "text-teal-400" : "text-teal-650"}`}>
                ⭐ {points} XP
              </span>
              <span className="text-[9px] text-slate-500 font-bold block mt-0.5 uppercase tracking-wide">
                +50 per topic mastered
              </span>
            </div>
          </div>
        </div>

        {/* Milestone Badges List */}
        <div className="pt-1.5 space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
            Milestone Badges ({badges.length} unlocked)
          </span>

          <div className="grid grid-cols-2 gap-2.5">
            {/* Badge 1: Completed Quantitative Aptitude */}
            <div 
              className={`p-2.5 rounded-[22px] flex items-center gap-2.5 transition-all duration-300 ${
                badges.includes('Completed Quantitative Aptitude')
                  ? isDark 
                    ? 'clay-card-amber-puffy-dark text-amber-400 font-bold' 
                    : 'clay-card-amber-puffy text-amber-900 font-bold'
                  : isDark 
                    ? 'bg-slate-900/60 border-2 border-slate-800 text-slate-500' 
                    : 'bg-slate-100 border-2 border-slate-200 text-slate-400'
              }`}
            >
              <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center shrink-0 ${
                badges.includes('Completed Quantitative Aptitude')
                  ? 'bg-amber-550/20'
                  : 'bg-slate-500/10'
              }`}>
                <Award className="w-4.5 h-4.5" />
              </div>
              <div className="text-left leading-tight min-w-0">
                <span className="text-[10px] font-black block truncate">
                  Quant Master
                </span>
                <span className="text-[8.5px] block text-slate-550 block text-slate-500 truncate font-semibold">
                  {badges.includes('Completed Quantitative Aptitude') ? 'Month 1 Done! 🎓' : 'Finish Month 1 Quant'}
                </span>
              </div>
            </div>

            {/* Badge 2: Ranked Top 10 in Mock Test */}
            <div 
              className={`p-2.5 rounded-[22px] flex items-center gap-2.5 transition-all duration-300 ${
                badges.includes('Ranked Top 10 in Mock Test')
                  ? isDark 
                    ? 'clay-card-teal-puffy-dark text-teal-400 font-bold' 
                    : 'clay-card-teal-puffy text-teal-900 font-bold'
                  : isDark 
                    ? 'bg-slate-900/60 border-2 border-slate-800 text-slate-500' 
                    : 'bg-slate-100 border-2 border-slate-200 text-slate-400'
              }`}
            >
              <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center shrink-0 ${
                badges.includes('Ranked Top 10 in Mock Test')
                  ? 'bg-teal-500/20'
                  : 'bg-slate-500/10'
              }`}>
                <Trophy className="w-4.5 h-4.5" />
              </div>
              <div className="text-left leading-tight min-w-0">
                <span className="text-[10px] font-black block truncate">
                  Mock Elite
                </span>
                <span className="text-[8.5px] block text-slate-550 block text-slate-500 truncate font-semibold">
                  {badges.includes('Ranked Top 10 in Mock Test') ? 'Avg Rank: Top 10! 🎯' : 'Top 10 in Mock Test'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Small Stats row */}
      <div className="grid grid-cols-3 gap-2">
        <div 
          onClick={() => setActiveTab('jobs')}
          className={`p-3 text-center cursor-pointer rounded-2xl transition ${
            isDark ? 'bg-slate-800/80 hover:bg-slate-800' : 'bg-white hover:bg-slate-50'
          } border ${isDark ? 'border-slate-700/60' : 'border-slate-150'}`}
        >
          <div className="font-display font-extrabold text-lg text-teal-400">{eligibleJobs.length}</div>
          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Eligible Jobs</div>
        </div>
        <div 
          onClick={() => setActiveTab('calendar')}
          className={`p-3 text-center cursor-pointer rounded-2xl transition ${
            isDark ? 'bg-slate-800/80 hover:bg-slate-800' : 'bg-white hover:bg-slate-50'
          } border ${isDark ? 'border-slate-700/60' : 'border-slate-150'}`}
        >
          <div className="font-display font-extrabold text-lg text-amber-500">2</div>
          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Deadlines</div>
        </div>
        <div 
          onClick={() => setActiveTab('roadmap')}
          className={`p-3 text-center cursor-pointer rounded-2xl transition ${
            isDark ? 'bg-slate-800/80 hover:bg-slate-800' : 'bg-white hover:bg-slate-50'
          } border ${isDark ? 'border-slate-700/60' : 'border-slate-150'}`}
        >
          <div className="font-display font-extrabold text-lg text-indigo-400">{studyPercentage}%</div>
          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Study Load</div>
        </div>
      </div>

      {/* 4. Quick Actions (attractive Claymorphism grid) */}
      <div>
        <h3 className={`text-xs font-extrabold uppercase tracking-widest mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Career GPS Core Modules
        </h3>
        
        <div className="grid grid-cols-2 gap-3">
          {/* Find Jobs Card */}
          <div 
            onClick={() => setActiveTab('jobs')}
            className={`p-4 cursor-pointer text-left transition relative overflow-hidden ${
              isDark ? 'clay-card-dark' : 'clay-card-light'
            }`}
          >
            <div className="p-2 w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center mb-3">
              <Compass className="w-5 h-5 text-teal-400" />
            </div>
            <h4 className={`text-xs font-bold leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Find Matching Jobs
            </h4>
            <span className="text-[10px] text-slate-500 mt-1 block">Analyze Eligibility</span>
          </div>

          {/* Career GPS Roadmap */}
          <div 
            onClick={() => setActiveTab('gps')}
            className={`p-4 cursor-pointer text-left transition relative overflow-hidden ${
              isDark ? 'clay-card-dark' : 'clay-card-light'
            }`}
          >
            <div className="p-2 w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mb-3">
              <Sparkles className="w-5 h-5 text-amber-500" />
            </div>
            <h4 className={`text-xs font-bold leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Career GPS Route
            </h4>
            <span className="text-[10px] text-slate-500 mt-1 block">Paths & Promos</span>
          </div>

          {/* Study Plan Card */}
          <div 
            onClick={() => setActiveTab('roadmap')}
            className={`p-4 cursor-pointer text-left transition relative overflow-hidden ${
              isDark ? 'clay-card-dark' : 'clay-card-light'
            }`}
          >
            <div className="p-2 w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center mb-3">
              <CheckSquare className="w-5 h-5 text-indigo-400" />
            </div>
            <h4 className={`text-xs font-bold leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Study Syllabus Plan
            </h4>
            <span className="text-[10px] text-slate-500 mt-1 block">Month Checklist ({studyPercentage}%)</span>
          </div>

          {/* AI Mentor Card */}
          <div 
            onClick={() => setActiveTab('mentor')}
            className={`p-4 cursor-pointer text-left transition relative overflow-hidden ${
              isDark ? 'clay-card-dark' : 'clay-card-light'
            }`}
          >
            <div className="p-2 w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-3">
              <MessageSquareCode className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className={`text-xs font-bold leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Talk to AI Mentor
            </h4>
            <span className="text-[10px] text-slate-500 mt-1 block">Instant Answers</span>
          </div>
        </div>

        {/* Expanded Calendar and Tracker floating rows */}
        <div className="grid grid-cols-2 gap-3 mt-3">
          <div 
            onClick={() => setActiveTab('calendar')}
            className={`p-3 rounded-2xl flex items-center gap-3 cursor-pointer transition ${
              isDark ? 'bg-slate-800/80 border border-slate-700/50 hover:bg-slate-800' : 'bg-white border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Calendar className="w-5 h-5 text-teal-400 shrink-0" />
            <div>
              <span className={`text-[11px] font-bold block ${isDark ? 'text-white' : 'text-slate-800'}`}>Exam Calendar</span>
              <span className="text-[9px] text-slate-400 block font-semibold">Monthly Schedules</span>
            </div>
          </div>

          <div 
            onClick={() => setActiveTab('tracker')}
            className={`p-3 rounded-2xl flex items-center gap-3 cursor-pointer transition ${
              isDark ? 'bg-slate-800/80 border border-slate-700/50 hover:bg-slate-800' : 'bg-white border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Clock className="w-5 h-5 text-amber-500 shrink-0" />
            <div>
              <span className={`text-[11px] font-bold block ${isDark ? 'text-white' : 'text-slate-800'}`}>App Tracker</span>
              <span className="text-[9px] text-slate-400 block font-semibold">Submit Status Tracker</span>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Impending Application Deadlines Carousel/Block */}
      <div className={`p-4 rounded-2xl border ${
        isDark ? 'bg-slate-800/50 border-slate-700/50 text-slate-300' : 'bg-slate-50 border-slate-200/50 text-slate-700'
      }`}>
        <div className="flex items-center gap-1.5 mb-2.5">
          <AlertCircle className="w-4.5 h-4.5 text-amber-400" />
          <h4 className={`text-xs font-black uppercase tracking-wide ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
            Impending Application Deadlines
          </h4>
        </div>
        
        <div className="space-y-2 text-xs">
          {recentDeadlines.map((dl) => (
            <div 
              key={dl.id}
              onClick={() => {
                const fullJob = jobs.find(j => j.code === dl.jobCode);
                if (fullJob) setSelectedJob(fullJob);
              }}
              className={`p-2.5 rounded-xl flex items-center justify-between cursor-pointer transition ${
                isDark ? 'bg-slate-800 hover:bg-slate-750' : 'bg-white hover:bg-slate-100'
              }`}
            >
              <div>
                <span className={`font-bold block text-xs ${isDark ? 'text-white' : 'text-slate-800'}`}>{dl.title}</span>
                <span className="text-[10px] text-slate-400 block">{dl.description}</span>
              </div>
              <span className="text-[10.5px] font-bold font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/15">
                {dl.date.split('-')[2]} {new Date(dl.date).toLocaleString('default', { month: 'short' })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
