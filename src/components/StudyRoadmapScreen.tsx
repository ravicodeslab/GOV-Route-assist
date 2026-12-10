import { useState } from 'react';
import { StudyModule } from '../types';
import { 
  BookOpen, 
  CheckCircle, 
  Circle, 
  Award, 
  RefreshCw, 
  Trophy, 
  Flame, 
  Sparkles, 
  Play, 
  Check, 
  X,
  ArrowRight
} from 'lucide-react';

interface StudyRoadmapScreenProps {
  studyRoadmap: StudyModule[];
  onToggleTopic: (moduleId: string, topicName: string) => void;
  onResetProgress: () => void;
  darkMode: boolean;
  points: number;
  badges: string[];
  streak: number;
  completedMockTests: number;
  onCompleteMockTest: (rank: number) => void;
}

export default function StudyRoadmapScreen({ 
  studyRoadmap, 
  onToggleTopic, 
  onResetProgress, 
  darkMode,
  points,
  badges,
  streak,
  completedMockTests,
  onCompleteMockTest
}: StudyRoadmapScreenProps) {
  const isDark = darkMode;
  const [activeMonthFilter, setActiveMonthFilter] = useState<string>('Month 1');

  // Interactive Mock Test Quiz state
  const [showMockModal, setShowMockModal] = useState(false);
  const [quizStep, setQuizStep] = useState<'intro' | 'q1' | 'q2' | 'q3' | 'result'>('intro');
  const [answers, setAnswers] = useState<number[]>([]); // chosen index of options
  const [quizRank, setQuizRank] = useState<number | null>(null);

  const QUESTIONS = [
    {
      text: "What is 15% of 240?",
      options: ["28", "32", "36", "40"],
      correct: 2 // Option 36
    },
    {
      text: "If a train runs at 72 km/h, what is its speed in m/s?",
      options: ["15 m/s", "18 m/s", "20 m/s", "25 m/s"],
      correct: 2 // Option 20
    },
    {
      text: "A sum of money doubles itself in 8 years at simple interest. What is the rate of interest?",
      options: ["10%", "12.5%", "15%", "8.5%"],
      correct: 1 // Option 12.5
    }
  ];

  const handleAnswerSubmit = (optionIdx: number) => {
    const updatedAnswers = [...answers, optionIdx];
    setAnswers(updatedAnswers);
    
    if (quizStep === 'q1') {
      setQuizStep('q2');
    } else if (quizStep === 'q2') {
      setQuizStep('q3');
    } else if (quizStep === 'q3') {
      // Calculate correct quantity
      let correctCount = 0;
      if (updatedAnswers[0] === QUESTIONS[0].correct) correctCount++;
      if (updatedAnswers[1] === QUESTIONS[1].correct) correctCount++;
      if (updatedAnswers[2] === QUESTIONS[2].correct) correctCount++;

      // Determine rank dynamically
      let computedRank = 15;
      if (correctCount === 3) {
        computedRank = Math.floor(Math.random() * 5) + 3; // Rank 3-7 (Unlocks high match badges!)
      } else if (correctCount === 2) {
        computedRank = Math.floor(Math.random() * 7) + 8; // Rank 8-14
      } else {
        computedRank = Math.floor(Math.random() * 100) + 50; 
      }
      setQuizRank(computedRank);
      onCompleteMockTest(computedRank);
      setQuizStep('result');
    }
  };

  const startQuiz = () => {
    setAnswers([]);
    setQuizRank(null);
    setQuizStep('q1');
  };

  // Compute completed topics stats
  let totalTopics = 0;
  let completedTopics = 0;
  studyRoadmap.forEach((mod) => {
    mod.topics.forEach((topic) => {
      totalTopics++;
      if (topic.completed) completedTopics++;
    });
  });

  const percentage = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return (
    <div className="space-y-4 overflow-y-auto no-scrollbar h-full px-1 pb-20 select-none relative">
      {/* 1. Header and progress tracker */}
      <div>
        <div className="flex justify-between items-center">
          <h2 className={`text-xl font-display font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Preparation <span className="text-teal-400">Roadmap</span>
          </h2>
          <button 
            onClick={onResetProgress}
            className="flex items-center gap-1 text-[10px] font-bold text-slate-500 hover:text-rose-500 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset progress</span>
          </button>
        </div>
        <p className="text-[11px] font-medium text-slate-500 mb-3 mt-0.5">
          Step-by-step syllabus list for SSC, Bank, and Technical Specialist exams
        </p>
      </div>

      {/* 2. Beautiful Clay Progress Dashboard */}
      <div className={isDark ? 'clay-card-dark p-5 relative overflow-hidden text-left' : 'clay-card-light p-5 relative overflow-hidden text-left'}>
        <div className="flex justify-between items-center mb-1">
          <div className="space-y-0.5">
            <span className={`text-[10px] uppercase font-bold tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Prep Journey Completion
            </span>
            <div className={`text-2xl font-display font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {percentage}% <span className="text-xs font-semibold text-teal-400">Active study load</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-teal-500/10 border-2 border-teal-500/20 flex items-center justify-center">
            {percentage === 100 ? (
              <Trophy className="w-5 h-5 text-amber-500 animate-bounce" />
            ) : (
              <BookOpen className="w-5 h-5 text-teal-400" />
            )}
          </div>
        </div>

        {/* Real-time progress bar */}
        <div className="w-full bg-slate-300/20 h-3 rounded-full mt-3 overflow-hidden">
          <div 
            style={{ width: `${percentage}%` }}
            className="h-full bg-linear-to-r from-teal-500 to-indigo-500 rounded-full transition-all duration-500"
          />
        </div>

        {/* Dynamic sub-row with points and badges info */}
        <div className="flex items-center gap-3 mt-3.5 pt-2 border-t border-dashed border-slate-500/25 text-[10px] font-bold">
          <span className="flex items-center gap-1 text-teal-400">
            ⭐ {points} XP
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-500/35" />
          <span className="flex items-center gap-1 text-rose-500">
            🔥 {streak} Days
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-500/35" />
          <span className="flex items-center gap-1 text-indigo-400">
            🏆 {completedMockTests} Mock Tests
          </span>
        </div>
      </div>

      {/* 3. Interactive Mock Test Challenge Card */}
      <div className={isDark ? 'clay-card-indigo-puffy-dark p-5 relative overflow-hidden text-left' : 'clay-card-indigo-puffy p-5 relative overflow-hidden text-left'}>
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-1">
            <span className="text-[8px] uppercase tracking-wider font-extrabold text-indigo-100 bg-indigo-505/20 bg-indigo-500/20 px-2 py-0.5 rounded-full border border-indigo-400/20 animate-pulse inline-block">
              LIVE CHALLENGE
            </span>
            <h4 className={`text-xs font-black uppercase tracking-wide leading-snug ${isDark ? 'text-indigo-200' : 'text-indigo-900'}`}>
              Weekly Speed Mock Challenge
            </h4>
            <p className="text-[10px] text-slate-500 leading-snug font-medium">
              Solve 3 instant math equations. Rank Top 10 to lock the 'Mock Elite' Milestone Badge!
            </p>
          </div>
          
          <button 
            onClick={() => { startQuiz(); setShowMockModal(true); }}
            className="bg-teal-500 hover:bg-teal-600 text-white font-extrabold text-[10px] tracking-wider uppercase px-4 py-3 rounded-2xl flex items-center gap-1.5 transition-all cursor-pointer select-none active:scale-95 shadow-[0_4px_10px_rgba(20,184,166,0.3)] shrink-0"
          >
            <Play className="w-3 h-3 fill-white" /> Start
          </button>
        </div>
      </div>

      {/* 4. Sliding Month Tabs */}
      <div className={`flex gap-1 p-1.5 rounded-[22px] ${isDark ? 'clay-inset-dark' : 'clay-inset-light'}`}>
        {studyRoadmap.map((mod) => (
          <button
            key={mod.id}
            onClick={() => setActiveMonthFilter(mod.month)}
            className={`flex-1 py-2 text-[10px] font-black text-center rounded-[16px] uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              activeMonthFilter === mod.month
                ? 'bg-indigo-500 text-white shadow-[0_4px_10px_rgba(99,102,241,0.25),inset_1px_1px_2px_rgba(255,255,255,0.4)]'
                : 'text-slate-400 hover:text-slate-800'
            }`}
          >
            {mod.month.split(' ')[1] ? `M ${mod.month.split(' ')[1]}` : mod.month}
          </button>
        ))}
      </div>

      {/* 5. Active Month List Content */}
      <div className="space-y-3">
        {studyRoadmap
          .filter((mod) => mod.month === activeMonthFilter)
          .map((mod) => (
            <div key={mod.id} className="space-y-2 text-left">
              <div className="flex items-center justify-between pl-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-505 bg-indigo-405" />
                  <h3 className={`text-xs font-black uppercase tracking-wider ${isDark ? 'text-slate-300' : 'text-slate-805'}`}>
                    {mod.title}
                  </h3>
                </div>
                {mod.month === 'Month 1' && (
                  <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded border ${
                    badges.includes('Completed Quantitative Aptitude')
                      ? 'bg-amber-500/10 border-amber-500/25 text-amber-500'
                      : 'bg-slate-500/10 border-slate-500/20 text-slate-500'
                  }`}>
                    {badges.includes('Completed Quantitative Aptitude') ? '👑 Badge Locked' : 'Badge Reward'}
                  </span>
                )}
              </div>

              {/* Topics block */}
              <div className="space-y-2">
                {mod.topics.map((topic, tIdx) => (
                  <div
                    key={tIdx}
                    onClick={() => onToggleTopic(mod.id, topic.name)}
                    className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition duration-150 ${
                      topic.completed
                        ? isDark 
                          ? 'bg-slate-800/40 border-teal-500/25 text-teal-400' 
                          : 'bg-teal-50/15 border-teal-500/10 text-teal-800 shadow-[0_2px_8px_rgba(20,184,166,0.02)]'
                        : isDark
                          ? 'bg-slate-805 border-slate-705 text-slate-300 hover:border-slate-650'
                          : 'bg-white border-slate-205 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3 pr-2">
                      {topic.completed ? (
                        <CheckCircle className="w-5 h-5 text-teal-400 shrink-0 animate-scaleUp" />
                      ) : (
                        <Circle className={`w-5 h-5 text-slate-400 shrink-0 ${isDark ? 'hover:text-slate-300' : 'hover:text-slate-600'}`} />
                      )}
                      <span className="text-xs font-bold leading-tight">
                        {topic.name}
                      </span>
                    </div>

                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${
                      topic.completed
                        ? 'bg-teal-500/10 text-teal-400'
                        : isDark ? 'bg-slate-755 text-slate-450' : 'bg-slate-100 text-slate-550'
                    }`}>
                      {topic.completed ? "+50 XP" : "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
      </div>

      {/* 6. Active Badges Unlocked Section */}
      <div className={`p-4 rounded-2xl text-left border ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}>
        <span className="text-[10px] uppercase font-black text-slate-400 tracking-wider">
          Earned Milestone Badges
        </span>
        <div className="flex gap-2.5 mt-2.5">
          {badges.length === 0 ? (
            <span className="text-slate-500 text-[10.5px] font-semibold block py-1.5">
              No badges unlocked yet! Complete Month 1 or Rank high in Mock test to claim your badges.
            </span>
          ) : (
            badges.map((b, idx) => (
              <div 
                key={idx} 
                className={`py-1.5 px-3 rounded-xl border flex items-center gap-2 ${
                  b === 'Completed Quantitative Aptitude' 
                    ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' 
                    : 'bg-teal-500/10 border-teal-500/20 text-teal-400'
                }`}
              >
                <Award className="w-4 h-4 shrink-0" />
                <span className="text-[9.5px] font-extrabold uppercase tracking-wide">
                  {b === 'Completed Quantitative Aptitude' ? 'Quant Master' : b === 'Ranked Top 10 in Mock Test' ? 'Mock Elite' : b}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 7. Strategy tip block */}
      <div className={`p-4 rounded-2xl text-left text-xs ${
        isDark ? 'bg-indigo-500/5 text-slate-400 border border-indigo-500/10' : 'bg-indigo-50/10 text-slate-600 border border-indigo-200/50'
      }`}>
        <div className="flex items-center gap-2 mb-1.5 font-bold text-indigo-400">
          <Award className="w-4 h-4 text-indigo-400" />
          <span>ROADMAP TIPS</span>
        </div>
        <p className="leading-relaxed font-semibold text-[11px]">
          Spend 1 hour daily testing equations, 1 hour completing analytical models in Month 2, and solve at least 1 mock exam challenge to secure high rankings.
        </p>
      </div>

      {/* Interactive Mock Test Modal Popup Overlay inside Simulator */}
      {showMockModal && (
        <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className={`w-full max-w-xs p-5 rounded-[24px] border border-slate-700/60 text-left space-y-4 relative overflow-hidden ${
            isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'
          }`}>
            <button 
              onClick={() => setShowMockModal(false)}
              className="absolute top-4 right-4 p-1 hover:bg-slate-500/10 rounded-full"
            >
              <X className="w-4 h-4 text-slate-400" />
            </button>

            {/* Step 1: Intro */}
            {quizStep === 'intro' && (
              <div className="space-y-3.5 text-center py-4">
                <span className="text-3xl">📝</span>
                <h3 className={`text-md font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Speed Mock Challenge
                </h3>
                <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                  Solve 3 core arithmetic mock questions back-to-back. Secure a correct answer streak to score a high Top-10 ranking!
                </p>
                <button 
                  onClick={startQuiz}
                  className="w-full bg-teal-500 hover:bg-teal-600 text-white font-extrabold text-xs tracking-wider uppercase py-2.5 rounded-xl transition"
                >
                  Go! Begin Exam
                </button>
              </div>
            )}

            {/* Questions Step */}
            {(quizStep === 'q1' || quizStep === 'q2' || quizStep === 'q3') && (
              <div className="space-y-4">
                {/* Micro progress indicator */}
                <div className="flex justify-between items-center text-[9px] font-extrabold uppercase text-slate-500 tracking-wider">
                  <span>Section: Quantitative Ability</span>
                  <span className="text-teal-400">
                    Question {quizStep === 'q1' ? '1' : quizStep === 'q2' ? '2' : '3'} of 3
                  </span>
                </div>

                <div className="space-y-2">
                  <p className={`text-xs font-extrabold leading-snug ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {quizStep === 'q1' ? QUESTIONS[0].text : quizStep === 'q2' ? QUESTIONS[1].text : QUESTIONS[2].text}
                  </p>
                </div>

                <div className="space-y-2">
                  {(quizStep === 'q1' ? QUESTIONS[0] : quizStep === 'q2' ? QUESTIONS[1] : QUESTIONS[2]).options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      onClick={() => handleAnswerSubmit(oIdx)}
                      className={`w-full p-2.5 rounded-xl border text-left text-xs font-bold transition-all ${
                        isDark 
                          ? 'bg-slate-800 border-slate-700/80 hover:bg-slate-750 hover:border-slate-600 text-slate-200' 
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Result step */}
            {quizStep === 'result' && (
              <div className="space-y-4 text-center py-2 animate-fadeIn">
                <span className="text-3xl block">🏆</span>
                
                <div className="space-y-1">
                  <h3 className={`text-md font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Mock Test Finished!
                  </h3>
                  <div className="inline-block px-3 py-1 bg-teal-500/10 border border-teal-500/25 rounded-xl">
                    <span className="text-teal-400 font-extrabold text-sm block">
                      Ranked #{quizRank} of 18,245
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-slate-500/10 border border-slate-500/10 rounded-xl text-left">
                  <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                    {quizRank && quizRank <= 10 ? (
                      <span className="text-amber-400 font-extrabold block mb-0.5">🎉 EXCELLENT WORK!</span>
                    ) : (
                      <span className="text-slate-350 font-extrabold block mb-0.5">GOOD ATTEMPT!</span>
                    )}
                    You have successfully completed this mock test, earning <strong className="text-teal-400">+200 XP</strong> prep points.
                    {quizRank && quizRank <= 10 && " Because you secured a rank in the Top 10, indeed you unlocked the 'Mock Elite' Achievement badge!"}
                  </p>
                </div>

                <button 
                  onClick={() => setShowMockModal(false)}
                  className="w-full bg-teal-500 hover:bg-teal-600 text-white font-extrabold text-xs tracking-wider uppercase py-2.5 rounded-xl transition"
                >
                  Claim Prep Points
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
