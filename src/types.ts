export interface UserProfile {
  name: string;
  age: number;
  gender: string;
  qualification: string;
  branch: string;
  state: string;
  district: string;
  category: string;
  languages: string[];
  careerInterests: string[];
  careerGoal: string;
}

export interface Job {
  id: string;
  title: string;
  code: string;
  status: 'Open' | 'Upcoming' | 'Closed';
  salary: string;
  eligibility: string;
  lastDate: string;
  ageLimit: string;
  description: string;
  selectionProcess: string[];
  examPattern: string;
  syllabus: string[];
  cutoff: string;
  officialWebsite: string;
  category: 'SSC' | 'Banking' | 'Railways' | 'UPSC' | 'State PSC' | 'Technical';
  state: string; // "National" or specific state
  district?: string; // "All" or specific district
  minSalary: number; // e.g., 44900
}

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  type: 'notification' | 'application' | 'exam' | 'result';
  title: string;
  description: string;
  jobCode: string;
}

export interface ApplicationTracker {
  jobId: string;
  jobTitle: string;
  jobCode: string;
  status: 'Not Applied' | 'Applied' | 'Admit Card Released' | 'Exam Scheduled' | 'Result Pending';
  lastUpdated: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export interface StudyModule {
  id: string;
  month: string;
  title: string;
  topics: { name: string; completed: boolean }[];
}
