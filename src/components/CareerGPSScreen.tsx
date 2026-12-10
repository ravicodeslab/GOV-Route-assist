import { useState } from 'react';
import { motion } from 'motion/react';
import { UserProfile, Job } from '../types';
import { 
  Milestone, 
  Sparkles, 
  MapPin, 
  ArrowRight, 
  ArrowDown, 
  GraduationCap, 
  Compass, 
  Award, 
  ChevronRight, 
  Lightbulb,
  Building,
  Activity,
  ArrowUpRight
} from 'lucide-react';

interface CareerGPSScreenProps {
  profile: UserProfile;
  jobs: Job[];
  onSelectJob: (job: Job) => void;
  darkMode: boolean;
}

export default function CareerGPSScreen({ profile, jobs, onSelectJob, darkMode }: CareerGPSScreenProps) {
  const isDark = darkMode;
  const [activeSubTab, setActiveSubTab] = useState<'recommendations' | 'gps'>('recommendations');

  // Logic to determine priority recommendations based on student's actual profile
  const isElectricalOrMech = profile.branch.toLowerCase().includes('electrical') || 
                             profile.branch.toLowerCase().includes('eee') || 
                             profile.branch.toLowerCase().includes('mechanical') || 
                             profile.branch.toLowerCase().includes('civil');

  const isTechUser = profile.qualification.toLowerCase().includes('tech') || 
                     profile.qualification.toLowerCase().includes('diploma') ||
                     profile.qualification.toLowerCase().includes('mca') ||
                     profile.qualification.toLowerCase().includes('bca') ||
                     profile.qualification.toLowerCase().includes('science');

  // Let's retrieve recommendation cards dynamically based on spec branch
  const getRecommendations = () => {
    if (isElectricalOrMech) {
      return {
        priority: [
          {
            id: 'ssc-je-ee',
            title: "SSC Junior Engineer (Electrical)",
            desc: "Class-B Central Engineering Cadre.",
            badge: "99% Profile Match",
            reason: `With your outstanding spec background in ${profile.qualification} (${profile.branch}), you skip standard administrative hurdles. Paper II is completely dedicated to your professional Electrical traction concepts.`
          },
          {
            id: 'rrb-alp',
            title: "RRB Assistant Loco Pilot",
            desc: "Direct Locomotive traction crew.",
            badge: "96% Railways Match",
            reason: `Your specialized EEE diploma/degree makes you instantly eligible for huge railway vacancy blocks. The trade-specific CBT part-B is fully aligned with your academic electrical coursework.`
          }
        ],
        longTerm: [
          {
            id: 'rrb-je-ee',
            title: "RRB Junior Engineer (Electrical)",
            desc: "Critical Traction power layout supervisor.",
            badge: "94% Regional Match",
            reason: `Highly demanding railway project roles managing overhead high-voltage grids where ${profile.branch} expertise is heavily valued.`
          }
        ]
      };
    }

    if (isTechUser) {
      return {
        priority: [
          {
            id: 'nic-scientist-b',
            title: "NIC Scientist 'B'",
            desc: "Class-A Gazetted Technical Post.",
            badge: "98% Profile Match",
            reason: `With your specialized degree in ${profile.qualification} (${profile.branch}), you skip 80% of standard non-tech competitors. 65% of the written exam questions come directly from your college CS curriculum.`
          },
          {
            id: 'ssc-cgl',
            title: "SSC CGL (ASO / Examiner)",
            desc: "Premier Central Administrative Role.",
            badge: "85% Generalist Match",
            reason: "Provides stable promotion tracks within Intelligence Bureau (IB) or MEA where security engineering, database and analytical competencies are highly valued."
          }
        ],
        longTerm: [
          {
            id: 'isro-ta',
            title: "ISRO Technical Assistant",
            desc: "Critical Space Ground System operator.",
            badge: "92% Diploma/CS Match",
            reason: `Direct technical assistance role in prestigious labs where ${profile.branch} skills are immediately deployed on space informatics.`
          }
        ]
      };
    }

    return {
      priority: [
        {
          id: 'ssc-cgl',
          title: "SSC CGL (Statistical Investigator)",
          desc: "Highly respected analytical cadre.",
          badge: "95% Non-Tech Match",
          reason: `Given your degree of ${profile.qualification}, SSC CGL offers the maximum vacancies. Your category (${profile.category}) has strong historic clearing percentages in this sector.`
        },
        {
          id: 'ibps-po',
          title: "IBPS Bank PO",
          desc: "Managerial banking officer track.",
          badge: "90% Fast-Track Match",
          reason: "Public Sector Banks execute common recruitments annually. This offers the absolute fastest joining pipeline (within 8 months of starting preparation)."
        }
      ],
      longTerm: [
        {
          id: 'appsc-group2',
          title: "APPSC Group 2 State Cadre",
          desc: "State administrator / Tahsildar.",
          badge: "88% Regional Match",
          reason: `Excellent long-term growth residing within the State of ${profile.state}. Promotes to IAS/SCS officer ranks in late-stage tenure.`
        }
      ]
    };
  };

  const recommendations = getRecommendations();

  return (
    <div className="space-y-4 overflow-y-auto no-scrollbar h-full px-1 pb-4 select-none">
      {/* Tab Selector */}
      <div>
        <h2 className={`text-xl font-display font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Career <span className="text-teal-400">Nav GPS</span>
        </h2>
        <p className="text-[11px] font-medium text-slate-500 mb-3 mt-0.5">
          AI generated routes and priority exam targets mapped to your profile
        </p>

        {/* Navigation Selector */}
        <div className={`grid grid-cols-2 p-1 rounded-xl border ${
          isDark ? 'bg-slate-800/60 border-slate-700/60' : 'bg-slate-100 border-slate-205'
        }`}>
          <button 
            onClick={() => setActiveSubTab('recommendations')}
            className={`py-2 text-[10px] font-bold text-center rounded-lg uppercase tracking-wider transition ${
              activeSubTab === 'recommendations'
                ? 'bg-teal-500 text-white shadow-xs'
                : isDark ? 'text-slate-400 hover:text-slate-350' : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            🤖 AI Match Targets
          </button>
          <button 
            onClick={() => setActiveSubTab('gps')}
            className={`py-2 text-[10px] font-bold text-center rounded-lg uppercase tracking-wider transition ${
              activeSubTab === 'gps'
                ? 'bg-teal-500 text-white shadow-xs'
                : isDark ? 'text-slate-400 hover:text-slate-350' : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            📍 GPS Career Path
          </button>
        </div>
      </div>

      {/* Screen 6: AI Career Recommendation */}
      {activeSubTab === 'recommendations' && (
        <div className="space-y-4">
          
          {/* Summary Box */}
          <div className={`p-4 rounded-2xl flex gap-3 border ${
            isDark ? 'bg-slate-850/45 border-slate-700/40 text-slate-300' : 'bg-teal-50/20 border-teal-500/10 text-slate-700'
          }`}>
            <Sparkles className="w-6 h-6 text-teal-400 shrink-0" />
            <div className="text-xs">
              <span className={`font-black block uppercase mb-0.5 text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                AI Target Summary Description
              </span>
              <span>
                Based on your specialized {profile.qualification} degree in {profile.branch} (Age {profile.age}), we recommend prioritizing a blend of technical specialist examinations and top-tier central services.
              </span>
            </div>
          </div>

          {/* Section: Priority Jobs */}
          <div className="space-y-2.5">
            <h3 className={`text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              <Award className="w-4 h-4 text-emerald-400" />
              <span>Priority Targets (High Success Rates)</span>
            </h3>

            <div className="space-y-3">
              {recommendations.priority.map((rec) => {
                const fullJob = jobs.find(j => j.id === rec.id);
                return (
                  <div 
                    key={rec.id}
                    className={`p-4 rounded-2xl text-left border relative transition ${
                      isDark ? 'bg-slate-805 border-slate-700/60 hover:bg-slate-800' : 'bg-white border-slate-150 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1.5">
                      <div>
                        <span className="text-[10px] bg-teal-500/10 border border-teal-500/20 text-teal-400 px-2 py-0.5 rounded font-black font-mono">
                          {rec.badge}
                        </span>
                        <h4 className={`text-sm font-black tracking-tight mt-1 ml-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {rec.title}
                        </h4>
                      </div>
                      
                      {fullJob && (
                        <button 
                          onClick={() => onSelectJob(fullJob)}
                          className="flex items-center gap-0.5 text-[10px] text-teal-400 font-bold hover:underline cursor-pointer"
                        >
                          Syllabus <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    
                    <span className="text-[11px] font-bold text-amber-500 block mb-2">{rec.desc}</span>
                    
                    {/* Why Card / AI Explanation */}
                    <div className={`p-3 rounded-xl text-xs space-y-1 border ${
                      isDark ? 'bg-slate-800/40 border-slate-700/30' : 'bg-slate-50 border-slate-150'
                    }`}>
                      <div className="flex items-center gap-1.5 mb-1 text-slate-400 font-bold text-[10px]">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                        <span>AI ADVISOR EXPLANATION</span>
                      </div>
                      <p className={`leading-relaxed text-[11px] ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        {rec.reason}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section: Long-Term Targets */}
          <div className="space-y-2.5">
            <h3 className={`text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              <Milestone className="w-4 h-4 text-indigo-400" />
              <span>Recommended Long-Term Targets</span>
            </h3>

            <div className="space-y-3">
              {recommendations.longTerm.map((rec) => {
                const fullJob = jobs.find(j => j.id === rec.id);
                return (
                  <div 
                    key={rec.id}
                    className={`p-4 rounded-2xl text-left border relative transition ${
                      isDark ? 'bg-slate-805 border-slate-700/60 hover:bg-slate-800' : 'bg-white border-slate-150 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1.5">
                      <div>
                        <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded font-black font-mono">
                          {rec.badge}
                        </span>
                        <h4 className={`text-sm font-black tracking-tight mt-1 ml-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {rec.title}
                        </h4>
                      </div>
                      
                      {fullJob && (
                        <button 
                          onClick={() => onSelectJob(fullJob)}
                          className="flex items-center gap-0.5 text-[10px] text-teal-400 font-bold hover:underline cursor-pointer"
                        >
                          Syllabus <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    
                    <span className="text-[11px] font-bold text-amber-500 block mb-2">{rec.desc}</span>
                    <p className={`leading-relaxed text-[11.5px] ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {rec.reason}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Screen 7: Career GPS (Visual vertical timeline mapping transitions) */}
      {activeSubTab === 'gps' && (
        <div className="space-y-5 py-2">
          
          {/* Pathways Header Description */}
          <div className="text-left text-xs mb-1">
            <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Navigate your promotion hierarchies from selection day to cabinet advisor postings in this comprehensive career progression path.
            </p>
          </div>

          {/* Timeline Wrapper */}
          <div className="relative pl-6 space-y-6 text-left border-l-2 border-slate-300/40 ml-2">
            
            {/* Timeline Item 1: Gate entry */}
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-teal-400 border-4 border-slate-900 shadow shadow-teal-400/50" />
              <div className="space-y-1">
                <span className="text-[9px] font-mono font-bold bg-teal-500/10 text-teal-400 px-2 py-0.5 rounded uppercase">
                  M1: Gate Entry
                </span>
                <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-905'}`}>
                  Academic Student & Aspirant
                </h4>
                <p className={`text-[11.5px] leading-relaxed font-semibold pr-20 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Current standing in {profile.state}. Resolves core quantitative concepts, static general studies and practices mocks.
                </p>
              </div>
            </motion.div>

            {/* Timeline Item 2: Selection Day */}
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-amber-400 border-4 border-slate-900 shadow shadow-amber-400/50" />
              <div className="space-y-1">
                <span className="text-[9px] font-mono font-bold bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded uppercase">
                  M2: Recruitment Clear
                </span>
                <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-905'}`}>
                  {isTechUser ? "NIC Scientist-B / Specialist Officer" : "Assistant Section Officer (ASO)"}
                </h4>
                <p className={`text-[11.5px] leading-relaxed font-semibold pr-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Joins with Grade Pay Level 7 to 10. Relocates to administrative centers, starts probationary training cycles.
                </p>
              </div>
            </motion.div>

            {/* Timeline Item 3: Administration */}
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-indigo-400 border-4 border-slate-900 shadow shadow-indigo-400/50" />
              <div className="space-y-1">
                <span className="text-[9px] font-mono font-bold bg-indigo-505/10 text-indigo-400 px-2 py-0.5 rounded uppercase">
                  M3: Corporate/State Service
                </span>
                <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-905'}`}>
                  Senior Deputy Director / Sub-Divisional Manager
                </h4>
                <p className={`text-[11.5px] leading-relaxed font-semibold pr-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Secured Promotion within 5-8 years of pristine service logs. Manages whole departments, implements critical state-level automation systems.
                </p>
              </div>
            </motion.div>

            {/* Timeline Item 4: Long-Term Growth */}
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-emerald-400 border-4 border-slate-900 shadow shadow-emerald-400/50" />
              <div className="space-y-1">
                <span className="text-[9px] font-mono font-bold bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded uppercase">
                  M4: Peak Tenure Authority
                </span>
                <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-905'}`}>
                  Joint General Secretary / Senior Tech Advisor
                </h4>
                <p className={`text-[11.5px] leading-relaxed font-semibold pr-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Direct advisor to state cabinets or regional ministries. Head of high budget space, technology or regional public operations.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Prompt Suggestion Card */}
          <div className={`p-4 rounded-2xl text-left border ${
            isDark ? 'bg-slate-800/40 border-slate-700/55' : 'bg-slate-50 border-slate-150'
          }`}>
            <h5 className={`text-xs font-bold flex items-center gap-1.5 mb-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Compass className="w-4 h-4 text-teal-400 animate-spin" />
              <span>GPS Tracking Guidance</span>
            </h5>
            <p className={`text-[11px] leading-relaxed pr-2 font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              To advance to Stage M2, start solving previous year's cutoffs from the 'Jobs' section, and map your study logs weekly inside 'Study Plan'.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
