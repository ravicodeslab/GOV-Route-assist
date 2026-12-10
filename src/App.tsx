import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, Job, CalendarEvent, StudyModule, ApplicationTracker } from './types';
import { 
  INITIAL_PROFILE, 
  SAMPLE_JOBS, 
  SAMPLE_CALENDAR_EVENTS, 
  SAMPLE_STUDY_ROADMAPS 
} from './data';

// Component imports
import PhoneSimulator from './components/PhoneSimulator';
import SplashScreen from './components/SplashScreen';
import OnboardingScreen from './components/OnboardingScreen';
import HomeDashboard from './components/HomeDashboard';
import JobsScreen from './components/JobsScreen';
import JobDetailsModal from './components/JobDetailsModal';
import CareerGPSScreen from './components/CareerGPSScreen';
import StudyRoadmapScreen from './components/StudyRoadmapScreen';
import AIMentorScreen from './components/AIMentorScreen';
import ExamCalendarScreen from './components/ExamCalendarScreen';
import ApplicationTrackerScreen from './components/ApplicationTrackerScreen';
import ProfileScreen from './components/ProfileScreen';

export default function App() {
  const [step, setStep] = useState<'splash' | 'onboarding' | 'active'>('splash');
  const [activeTab, setActiveTab] = useState<'home' | 'jobs' | 'gps' | 'mentor' | 'profile' | 'roadmap' | 'calendar' | 'tracker'>('home');
  const [darkMode, setDarkMode] = useState<boolean>(true);

  // Core profile information state
  const [profile, setProfile] = useState<UserProfile>({ ...INITIAL_PROFILE });

  // Core study roadmap state with checked topics
  const [studyRoadmap, setStudyRoadmap] = useState<StudyModule[]>([ ...SAMPLE_STUDY_ROADMAPS ]);

  // Gamification & Streak States
  const [points, setPoints] = useState<number>(450);
  const [badges, setBadges] = useState<string[]>(['Completed Quantitative Aptitude']);
  const [streak, setStreak] = useState<number>(4);
  const [lastCheckedIn, setLastCheckedIn] = useState<string>('');
  const [completedMockTests, setCompletedMockTests] = useState<number>(2);

  // Application tracker list state (initialized for all sample jobs as Not Applied)
  const [applications, setApplications] = useState<ApplicationTracker[]>(
    SAMPLE_JOBS.map(job => ({
      jobId: job.id,
      jobTitle: job.title,
      jobCode: job.code,
      status: 'Not Applied',
      lastUpdated: new Date().toLocaleDateString()
    }))
  );

  // Active viewing job details
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // Toggle study topic completed state
  const handleToggleTopic = (moduleId: string, topicName: string) => {
    let wasCompletedAfterToggle = false;

    setStudyRoadmap(prev => {
      const nextState = prev.map(mod => {
        if (mod.id === moduleId) {
          return {
            ...mod,
            topics: mod.topics.map(t => {
              if (t.name === topicName) {
                wasCompletedAfterToggle = !t.completed;
                return { ...t, completed: !t.completed };
              }
              return t;
            })
          };
        }
        return mod;
      });

      // Grant Completed Quantitative Aptitude badge if month 1 is completed
      const m1 = nextState.find(m => m.id === 'mod-1');
      if (m1 && m1.topics.every(t => t.completed)) {
        setBadges(curr => {
          if (!curr.includes('Completed Quantitative Aptitude')) {
            return [...curr, 'Completed Quantitative Aptitude'];
          }
          return curr;
        });
      }

      return nextState;
    });

    setPoints(p => wasCompletedAfterToggle ? p + 50 : Math.max(0, p - 50));
  };

  // Reset progress and gamification
  const handleResetSyllabus = () => {
    setStudyRoadmap(prev => prev.map(mod => ({
      ...mod,
      topics: mod.topics.map(t => ({ ...t, completed: false }))
    })));
    setPoints(0);
    setBadges([]);
    setStreak(1);
    setCompletedMockTests(0);
    setLastCheckedIn('');
  };

  // Completed Mock Test handler
  const handleCompleteMockTest = (rank: number) => {
    setPoints(curr => curr + 200);
    setCompletedMockTests(cnt => cnt + 1);
    if (rank <= 10) {
      setBadges(curr => {
        if (!curr.includes('Ranked Top 10 in Mock Test')) {
          return [...curr, 'Ranked Top 10 in Mock Test'];
        }
        return curr;
      });
    }
  };

  // Claim Streak / Daily Check In
  const handleDailyCheckIn = () => {
    const todayStr = new Date().toLocaleDateString();
    if (lastCheckedIn !== todayStr) {
      setStreak(s => s + 1);
      setPoints(p => p + 25);
      setLastCheckedIn(todayStr);
      return true;
    }
    return false;
  };

  // Mark job as applied directly from details drawer
  const handleApplyJob = (jobId: string) => {
    setApplications(prev => prev.map(app => {
      if (app.jobId === jobId) {
        return {
          ...app,
          status: 'Applied',
          lastUpdated: new Date().toLocaleDateString()
        };
      }
      return app;
    }));
  };

  // Cycle application tracker through the five sequential steps
  const handleCycleStatus = (jobId: string) => {
    const stepsOrder = [
      'Not Applied',
      'Applied',
      'Admit Card Released',
      'Exam Scheduled',
      'Result Pending'
    ] as const;

    setApplications(prev => prev.map(app => {
      if (app.jobId === jobId) {
        const currentIdx = stepsOrder.indexOf(app.status);
        const nextIdx = (currentIdx + 1) % stepsOrder.length;
        return {
          ...app,
          status: stepsOrder[nextIdx],
          lastUpdated: new Date().toLocaleDateString()
        };
      }
      return app;
    }));
  };

  const handleSelectJobById = (id: string) => {
    const found = SAMPLE_JOBS.find(j => j.id === id);
    if (found) setSelectedJob(found);
  };

  // Onboarding completion trigger
  const handleCompleteOnboarding = (completedProfile: UserProfile) => {
    setProfile(completedProfile);
    setStep('active');
    setActiveTab('home');
  };

  // Calculate study completion percentage dynamically
  let totalTopics = 0;
  let completedTopics = 0;
  studyRoadmap.forEach(module => {
    module.topics.forEach(t => {
      totalTopics++;
      if (t.completed) completedTopics++;
    });
  });
  const studyPercentage = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return (
    <div className={`min-h-screen transition-all ${darkMode ? 'bg-slate-950 text-white' : 'bg-slate-300/30 text-slate-800'}`}>
      
      {/* 1. Phone Simulator Device Wrap */}
      <PhoneSimulator
        activeTab={activeTab === 'roadmap' || activeTab === 'calendar' || activeTab === 'tracker' ? 'jobs' : activeTab}
        setActiveTab={(tab) => {
          setSelectedJob(null);
          setActiveTab(tab);
        }}
        isOnboarded={step === 'active'}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        profileName={profile.name ? profile.name.split(' ')[0] : 'Candidate'}
        studyPercentage={studyPercentage}
      >
        <AnimatePresence mode="wait">
          
          {/* Splash State */}
          {step === 'splash' && (
            <motion.div
              key="splash"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <SplashScreen 
                onStart={() => setStep('onboarding')} 
                darkMode={darkMode}
              />
            </motion.div>
          )}

          {/* Onboarding State */}
          {step === 'onboarding' && (
            <motion.div
              key="onboarding"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <OnboardingScreen 
                onComplete={handleCompleteOnboarding} 
                darkMode={darkMode}
              />
            </motion.div>
          )}

          {/* Core Interactive Dashboard View */}
          {step === 'active' && activeTab === 'home' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <HomeDashboard
                profile={profile}
                jobs={SAMPLE_JOBS}
                calendarEvents={SAMPLE_CALENDAR_EVENTS}
                studyRoadmap={studyRoadmap}
                setActiveTab={setActiveTab}
                setSelectedJob={setSelectedJob}
                darkMode={darkMode}
                points={points}
                badges={badges}
                streak={streak}
                onDailyCheckIn={handleDailyCheckIn}
                completedMockTests={completedMockTests}
              />
            </motion.div>
          )}

          {/* Target Jobs Selection List */}
          {step === 'active' && activeTab === 'jobs' && (
            <motion.div
              key="jobs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <JobsScreen
                jobs={SAMPLE_JOBS}
                profile={profile}
                onSelectJob={setSelectedJob}
                darkMode={darkMode}
              />
            </motion.div>
          )}

          {/* Career GPS Timeline & Recommendations */}
          {step === 'active' && activeTab === 'gps' && (
            <motion.div
              key="gps"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <CareerGPSScreen
                profile={profile}
                jobs={SAMPLE_JOBS}
                onSelectJob={setSelectedJob}
                darkMode={darkMode}
              />
            </motion.div>
          )}

          {/* AI Mentor Screen */}
          {step === 'active' && activeTab === 'mentor' && (
            <motion.div
              key="mentor"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <AIMentorScreen
                profile={profile}
                darkMode={darkMode}
              />
            </motion.div>
          )}

          {/* Profile Management Screen */}
          {step === 'active' && activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <ProfileScreen
                profile={profile}
                onUpdateProfile={setProfile}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
              />
            </motion.div>
          )}

          {/* STUDY CHECKLIST SCREEN */}
          {step === 'active' && activeTab === 'roadmap' && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <StudyRoadmapScreen
                studyRoadmap={studyRoadmap}
                onToggleTopic={handleToggleTopic}
                onResetProgress={handleResetSyllabus}
                darkMode={darkMode}
                points={points}
                badges={badges}
                streak={streak}
                completedMockTests={completedMockTests}
                onCompleteMockTest={handleCompleteMockTest}
              />
            </motion.div>
          )}

          {/* EXAM CALENDAR SCREEN */}
          {step === 'active' && activeTab === 'calendar' && (
            <motion.div
              key="calendar"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <ExamCalendarScreen
                calendarEvents={SAMPLE_CALENDAR_EVENTS}
                darkMode={darkMode}
              />
            </motion.div>
          )}

          {/* APPLICATION TRACKER SCREEN */}
          {step === 'active' && activeTab === 'tracker' && (
            <motion.div
              key="tracker"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <ApplicationTrackerScreen
                applications={applications}
                onCycleStatus={handleCycleStatus}
                onSelectJobById={handleSelectJobById}
                darkMode={darkMode}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </PhoneSimulator>

      {/* 2. Floating Job Details modal drawer */}
      <AnimatePresence>
        {selectedJob && (
          <JobDetailsModal
            key="details-drawer"
            job={selectedJob}
            onClose={() => setSelectedJob(null)}
            onApply={handleApplyJob}
            trackerStatus={applications.find(a => a.jobId === selectedJob.id)?.status || 'Not Applied'}
            darkMode={darkMode}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
