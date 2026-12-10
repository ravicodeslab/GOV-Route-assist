import { Job, CalendarEvent, StudyModule } from './types';

export const INITIAL_PROFILE = {
  name: "Arjun Sharma",
  age: 21,
  gender: "Male",
  qualification: "B.Tech",
  branch: "Computer Science (AIML)",
  state: "Andhra Pradesh",
  district: "Visakhapatnam",
  category: "General",
  languages: ["English", "Hindi", "Telugu"],
  careerInterests: ["Defense / Space", "Technical / IT", "Staff Selection"],
  careerGoal: "Become a Gazetted IT Specialist or Class-A Technical Officer"
};

export const SAMPLE_JOBS: Job[] = [
  {
    id: "ssc-cgl",
    title: "SSC CGL (Assistant Section Officer)",
    code: "SSC-CGL-2026",
    status: "Open",
    salary: "₹44,900 - ₹1,42,400 (Pay Level 7)",
    eligibility: "Bachelor's Degree in any discipline",
    lastDate: "2026-07-15",
    ageLimit: "18 - 30 Years",
    description: "The Staff Selection Commission Combined Graduate Level Examination is conducted to recruit personnel for Group B and C posts in various ministries, departments, and organizations of the Government of India.",
    selectionProcess: [
      "Tier I: Computer Based Examination (Qualifying)",
      "Tier II: Computer Based Examination (Paper I & II)",
      "Document Verification & Physical Standard Test (where applicable)"
    ],
    examPattern: "Tier I consists of General Intelligence, Reasoning, General Awareness, Quantitative Aptitude, and English (200 marks total). Tier II is highly specialized in Mathematics, English, Reasoning, and Computer Knowledge.",
    syllabus: [
      "Quantitative Aptitude (Arithmetic, Advanced Algebra, Geometry, Trigonometry)",
      "General Intelligence & Reasoning (Analogies, Code-Decode, Spatial)",
      "General Awareness (History, Polity, Geography, Current Affairs, Economy)",
      "English Language (Comprehension, Grammar, Vocabulary, Cloze Test)",
      "Computer Knowledge (Basic Software, Hardware, Networking, Cyber Security)"
    ],
    cutoff: "Tier I Cutoff (2025 General Category): 147.2 / 200 marks",
    officialWebsite: "https://ssc.gov.in",
    category: "SSC",
    state: "National",
    district: "All",
    minSalary: 44900
  },
  {
    id: "rrb-ntpc",
    title: "RRB NTPC (Commercial Apprentice / Goods Guard)",
    code: "RRB-NTPC-2026",
    status: "Upcoming",
    salary: "₹35,400 - ₹1,12,400 (Pay Level 6)",
    eligibility: "Bachelor's Degree from a recognized university",
    lastDate: "2026-08-30",
    ageLimit: "18 - 33 Years",
    description: "Railway Recruitment Boards Non-Technical Popular Categories (NTPC) recruits candidates for Assistant Station Master, Goods Guard, Traffic Assistant, and Senior Clerk posts across diverse railway zones.",
    selectionProcess: [
      "1st Stage Computer Based Test (CBT 1)",
      "2nd Stage Computer Based Test (CBT 2)",
      "Computer Based Aptitude Test (CBAT) or Typing Skill Test",
      "Document Verification & Medical Examination"
    ],
    examPattern: "CBT 1: 100 General Questions (General Awareness 40, Mathematics 30, General Intelligence & Reasoning 30) for 90 minutes. Normalization applies.",
    syllabus: [
      "Mathematics (Decimals, Fractions, LCM-HCF, Ratio-Proportion, Profit-Loss, Simple-Compound Interest)",
      "General Intelligence & Reasoning (Coding-Decoding, Cryptography, Venn Diagrams, Syllogism)",
      "General Awareness (Environmental Studies, Sports, Indian Arts and Culture, Famous Personalities, Space Programs)"
    ],
    cutoff: "CBT 1 Cutoff (Avg General Zone): 72.4 / 100 (normalized)",
    officialWebsite: "https://indianrailways.gov.in",
    category: "Railways",
    state: "National",
    district: "All",
    minSalary: 35400
  },
  {
    id: "ibps-po",
    title: "IBPS Bank PO (Probationary Officer)",
    code: "IBPS-PO-XVI",
    status: "Open",
    salary: "₹52,000 - ₹57,000 Starting Basic Pay",
    eligibility: "Graduate Degree in any discipline",
    lastDate: "2026-07-02",
    ageLimit: "20 - 30 Years",
    description: "Institute of Banking Personnel Selection organizes the Common Recruitment Process for Probationary Officers/Management Trainees in 11 public sector banks across India.",
    selectionProcess: [
      "Preliminary Examination (Online)",
      "Main Examination (Objective + Descriptive Essay)",
      "Common Personal Interview",
      "Provisional Bank Allotment"
    ],
    examPattern: "Prelims: English (30), Quantitative (35), Reasoning (35) with 20 minutes sectional timers. Mains: Data Analysis, Reasoning & Computer, General/Economy/Banking Awareness, Essay Writing.",
    syllabus: [
      "Quantitative Aptitude (Data Interpretation, Percentage, Quadratic Equations, Number Series)",
      "Reasoning Ability (Puzzles, Seating Arrangements, Syllogisms, Blood Relations)",
      "English Language (Reading Comprehension, Error Detection, Cloze Test)",
      "Financial/Banking Awareness (RBI Policies, Monetary Terms, Fintech Basics)"
    ],
    cutoff: "Prelims General Cutoff (2025): 54.5 / 100",
    officialWebsite: "https://ibps.in",
    category: "Banking",
    state: "National",
    district: "All",
    minSalary: 52000
  },
  {
    id: "appsc-group2",
    title: "APPSC Group 2 (Municipal Commissioner / Asst Commercial Tax Officer)",
    code: "APPSC-G2-2026",
    status: "Open",
    salary: "₹38,570 - ₹1,15,500 (Plus allowances)",
    eligibility: "Graduation (preference for Law / Commerce / Arts depending on post)",
    lastDate: "2026-06-30",
    ageLimit: "18 - 42 Years",
    description: "The Andhra Pradesh Public Service Commission conducts Group II services to recruit state administrators, junior corporate registers, deputy tahsildars, and municipal commissioners.",
    selectionProcess: [
      "Screening Test / Preliminary Exam (Single Section)",
      "Mains Examination (Paper I & Paper II, Computer Proficiency)",
      "Document Verification"
    ],
    examPattern: "Screening Test: 150 marks containing Indian History, Geography, Indian Society, Mental Ability, and Current Affairs. Mains: 2 papers of 150 marks each.",
    syllabus: [
      "Indian History (Ancient, Medieval, Modern with AP emphasis)",
      "Geography (Physical, Socio-Economic geography of India and AP)",
      "Indian Society (Castes, Tribes, Minorities, Women Rights, Social issues)",
      "Mental Ability (Analytic reasoning, Logical deductibility, basic math)",
      "Current Affairs (International, National, State level)"
    ],
    cutoff: "Screening Cutoff (2025 APPSC Group 2 General): 92.5 / 150 marks",
    officialWebsite: "https://psc.ap.gov.in",
    category: "State PSC",
    state: "Andhra Pradesh",
    district: "Visakhapatnam",
    minSalary: 38570
  },
  {
    id: "nic-scientist-b",
    title: "NIC Scientist 'B' (National Informatics Centre)",
    code: "NIC-SCB-2026",
    status: "Open",
    salary: "₹56,100 - ₹1,77,500 (Pay Matrix Level 10)",
    eligibility: "B.E/B.Tech/M.Sc/MCA in Computer Science, IT, Electronics, or AIML",
    lastDate: "2026-07-20",
    ageLimit: "21 - 30 Years",
    description: "National Informatics Centre under the Ministry of Electronics and Information Technology recruits high-caliber engineers to build, secure, and manage digital governance infrastructure, portals, and cloud architecture across India.",
    selectionProcess: [
      "Written Examination (120 Objective Multiple Choice Questions)",
      "Personal Technical & General Interview",
      "Final Merit Verification"
    ],
    examPattern: "Written Exam has 65% Computer Science syllabus and 35% Generic Aptitude. Negative marking of 0.25 applies.",
    syllabus: [
      "Generic Aptitude (Analytical Reasoning, Quantitative Ability, General English)",
      "Computer Science Core (Probability & Statistics, Digital Logic, Databases, Computer Networks, Operating Systems)",
      "Advanced Tech (Artificial Intelligence & Machine Learning, Cyber Security, Cryptography, Cloud Computing)"
    ],
    cutoff: "Written Exam General Cutoff (2025): 82.5 / 120 marks",
    officialWebsite: "https://www.calicut.nielit.in/nic",
    category: "Technical",
    state: "National",
    district: "All",
    minSalary: 56100
  },
  {
    id: "isro-ta",
    title: "ISRO Technical Assistant (Computer Science)",
    code: "ISRO-TA-CS",
    status: "Upcoming",
    salary: "₹44,900 - ₹1,42,400 (Level 7)",
    eligibility: "First Class Diploma in Engg/B.Sc. in Computer Science/IT",
    lastDate: "2026-09-10",
    ageLimit: "18 - 35 Years",
    description: "Indian Space Research Organisation (ISRO) conducts direct recruitment of Technical Assistants to work in critical space application centers, ground stations, and mission control labs.",
    selectionProcess: [
      "Written Test (80 MCQs based on Diploma CS curriculum)",
      "Hands-on Technical Skill Test (Go/No-Go qualifying format)",
      "Physical standards clearance"
    ],
    examPattern: "Written Test of 80 marks with 1.5-hour duration and 0.33 negative marking. Level matches technical diploma curriculum.",
    syllabus: [
      "Computer Programming (C, C++, Python essentials)",
      "Web Technologies (HTML, CSS, JS, Database connectivity)",
      "Computer Architecture, Digital Electronics, and Data Communication Protocols",
      "Software Engineering methodologies and basic OS concepts"
    ],
    cutoff: "Written Cutoff (Average): 64 / 80 marks",
    officialWebsite: "https://www.isro.gov.in",
    category: "Technical",
    state: "National",
    district: "All",
    minSalary: 44900
  },
  {
    id: "rrb-alp",
    title: "RRB ALP (Assistant Loco Pilot)",
    code: "RRB-ALP-2200",
    status: "Open",
    salary: "₹19,900 - ₹35,000 (Pay Level 2) + allow.",
    eligibility: "Diploma or Degree in Electrical / Mechanical / Electronics / Automobile Engg, or ITI",
    lastDate: "2026-08-15",
    ageLimit: "18 - 30 Years",
    description: "The Railway Recruitment Board (RRB) recruits Assistant Loco Pilots (ALP) to drive electric locomotives, check mechanical safety parameters, coordinate rail signals, and run high-efficiency traction systems.",
    selectionProcess: [
      "CBT 1 screening test (75 marks logic, math, science)",
      "CBT 2 comprehensive test (Part A: general content, Part B: trade-specific professional electrical test)",
      "Computer Based Aptitude Test (CBAT/Psycho-profile test)",
      "Vigilance eye-fitness check & safe medical clearance"
    ],
    examPattern: "CBT 1 tests generic logic and elementary physics. Part B of CBT 2 tests technical circuit, transformer, and alternating current fundamentals suitable for diplomas.",
    syllabus: [
      "Basic Electrical (Circuit theorems, Ohm's Law, batteries, electrical wiring safety)",
      "Electrical Machines (AC/DC generators, induction motors, transformer windings)",
      "Magnetic circuitry, electromagnetic inductors, and electrical grid layouts",
      "Electronics fundamentals, semiconductors, simple switches, and digital displays"
    ],
    cutoff: "CBT 1 Cutoff (Normalized general): 42.5 / 75 marks",
    officialWebsite: "https://rrcb.gov.in",
    category: "Railways",
    state: "National",
    district: "All",
    minSalary: 19900
  },
  {
    id: "ssc-je-ee",
    title: "SSC Junior Engineer (Electrical)",
    code: "SSC-JE-EE-2026",
    status: "Open",
    salary: "₹35,400 - ₹1,12,400 (Level 6)",
    eligibility: "3 Years Diploma or B.Tech/B.E. in Electrical/Electronics Engineering",
    lastDate: "2026-07-25",
    ageLimit: "18 - 32 Years",
    description: "Staff Selection Commission Combined Junior Engineer recruits electrical engineers for key administrative projects, energy grids, lighting, and substation maintenance in the CPWD, Military Engineer Services (MES), and administrative border road grids.",
    selectionProcess: [
      "Paper I: Computer Based Objective Test (200 marks, separate branches)",
      "Paper II: Objective technical subject descriptive test (300 marks in Electrical Engineering)",
      "Document Verification and Merit Order Choice"
    ],
    examPattern: "Paper I consists of 50 GK questions, 50 Analytical Reasoning, and 100 Electrical Technical questions. Paper II contains pure electrical engine systems.",
    syllabus: [
      "Circuit Law & Mesh analysis, AC system fundamentals, Magnetic properties",
      "Estimation and Costing in Power Substations, high-voltage wiring, earthing rules",
      "Electrical Machines & Transformers (Fractional kW motors, Single-phase machines)",
      "Generation, transmission and distribution of electric power, circuit breakers, grid safety"
    ],
    cutoff: "Paper I Cutoff (General Category Average): 121.5 / 200 marks",
    officialWebsite: "https://ssc.gov.in",
    category: "SSC",
    state: "National",
    district: "All",
    minSalary: 35400
  },
  {
    id: "rrb-je-ee",
    title: "RRB Junior Engineer (Electrical & Traction)",
    code: "RRB-JE-EE-2026",
    status: "Upcoming",
    salary: "₹35,400 - ₹1,12,400 (Level 6)",
    eligibility: "Diploma or Degree in Electrical / Electronics / EEE / Instrumentation",
    lastDate: "2026-09-30",
    ageLimit: "18 - 33 Years",
    description: "Railway Recruitment Board Junior Engineer (EE) manages, builds, and maintains overhead transmission lines, high-tension lines, railway grids, train sets, and electrical air-conditioning.",
    selectionProcess: [
      "CBT 1 Screening (100 MCQ math, general reasoning, G-science, GA)",
      "CBT 2 Core (50 Generic items + 100 Professional Electrical Technical Items)",
      "Medical Fitness clearance and document tally"
    ],
    examPattern: "CBT 1 is qualifying. CBT 2 technical paper level corresponds directly to Indian diploma/polytechnic core curriculum.",
    syllabus: [
      "Network analysis & Basic Electronics, digital switches",
      "Overhead AC railways traction power lines, overhead conductors, traction motors",
      "System protection, relays, high-capacity switch gears, grid parameters",
      "Microprocessors, controllers, instrumentation sensors, and signaling automation"
    ],
    cutoff: "CBT I Normalised Cutoff: 68.8 / 100 marks",
    officialWebsite: "https://indianrailways.gov.in",
    category: "Railways",
    state: "National",
    district: "All",
    minSalary: 35400
  }
];

export const SAMPLE_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: "ev-1",
    date: "2026-06-30",
    type: "application",
    title: "Last Date: APPSC Group 2",
    description: "Final portal closure for fee payment and online form submission.",
    jobCode: "APPSC-G2-2026"
  },
  {
    id: "ev-2",
    date: "2026-07-02",
    type: "application",
    title: "Last Date: IBPS PO Apply",
    description: "Portal shuts at 11:59 PM. Ensure scanned document uploads are finalized.",
    jobCode: "IBPS-PO-XVI"
  },
  {
    id: "ev-3",
    date: "2026-07-15",
    type: "application",
    title: "Last Date: SSC CGL Registration",
    description: "Submit digital applications. Correction window opens 3 days after.",
    jobCode: "SSC-CGL-2026"
  },
  {
    id: "ev-4",
    date: "2026-07-20",
    type: "application",
    title: "Last Date: NIC Scientist B",
    description: "Final deadline to submit engineering qualifications and resume details.",
    jobCode: "NIC-SCB-2026"
  },
  {
    id: "ev-5",
    date: "2026-08-10",
    type: "notification",
    title: "Release: RRB NTPC Notification",
    description: "Official recruitment gazette released defining vacancies per railway zone.",
    jobCode: "RRB-NTPC-2026"
  },
  {
    id: "ev-6",
    date: "2026-08-22",
    type: "exam",
    title: "Exam Day: APPSC Group 2 Prelims",
    description: "State-wide written screening. Carry printed admit cards and original Photo ID.",
    jobCode: "APPSC-G2-2026"
  },
  {
    id: "ev-7",
    date: "2026-09-05",
    type: "result",
    title: "Result Out: APPSC Group 2 Prelims",
    description: "List of candidates qualified for Mains published on state portal.",
    jobCode: "APPSC-G2-2026"
  },
  {
    id: "ev-8",
    date: "2026-09-12",
    type: "exam",
    title: "Exam Day: SSC CGL Tier I",
    description: "Four slots daily across regional computer testing centers.",
    jobCode: "SSC-CGL-2026"
  }
];

export const SAMPLE_STUDY_ROADMAPS: StudyModule[] = [
  {
    id: "mod-1",
    month: "Month 1",
    title: "Quantitative Aptitude & Basics",
    topics: [
      { name: "Number Systems & Simplification", completed: true },
      { name: "Ratio, Proportion, Percentages & Fractions", completed: true },
      { name: "Profit, Loss, Discount & Average", completed: false },
      { name: "Time, Speed, Distance & Work Calculations", completed: false }
    ]
  },
  {
    id: "mod-2",
    month: "Month 2",
    title: "Reasoning Ability & Analytical Logic",
    topics: [
      { name: "Coding-Decoding & Word Analogies", completed: true },
      { name: "Syllogism, Venn Diagrams & Set Logic", completed: false },
      { name: "Seating Arrangements & Puzzle Formats", completed: false },
      { name: "Direction Sense & Blood Relationship Structures", completed: false }
    ]
  },
  {
    id: "mod-3",
    month: "Month 3",
    title: "General Awareness & Static GK",
    topics: [
      { name: "Indian Polity (Constitution, Core Articles)", completed: false },
      { name: "Indian History (Nationalist Epochs, Socio-economic)", completed: false },
      { name: "General Science & Environmental Facts", completed: false },
      { name: "Monthly National & State Current Affairs", completed: false }
    ]
  },
  {
    id: "mod-4",
    month: "Month 4",
    title: "Strategy & Mock Test Series",
    topics: [
      { name: "Previous Years Solved Question Papers", completed: false },
      { name: "Full-Length Mock Challenge Exam 1 & 2", completed: false },
      { name: "Sectional Speed Tests & Negative Mark Control", completed: false },
      { name: "Mistakes Diary & Revision of Weak Syllabus Topics", completed: false }
    ]
  }
];

export const PRELOADED_FAQ = [
  {
    question: "Can I apply for SSC CGL?",
    answer: "Yes, if you hold a Bachelor's Degree in any discipline. Graduates in their final year can also apply provisionally. Since your age is above 18, you qualify for ASO, Inspector, and Tax Assistant positions. SSC CGL has four main section papers testing general logic, numericals, English, and general awareness."
  },
  {
    question: "Which government exam suits me?",
    answer: "Because you have a technical background (B.Tech in computer science, AIML, or engineering), you are a perfect match for technical/IT gazetted posts like NIC Scientist 'B' (Lvl 10) or ISRO Technical Assistant. For high volume and managerial roles, you also match standard administrative exams like SSC CGL and Bank PO which offer high stability."
  },
  {
    question: "What should I study first?",
    answer: "Focus 40% of your initial time on Quantitative Aptitude and General Intelligence. Since these are highly scoreable subjects and form the bulk of Tier I screenings (SSC, Railways, Bank PO), securing solid basics early is vital. Dedicate 2 hours daily to static GA and current affairs to finish papers quickly."
  },
  {
    question: "How much starting salary will I get?",
    answer: "Top-tier center posts like NIC Scientist 'B' start in Pay Level 10 (basic ₹56,100, grossing ~₹95,000/mo inclusive of HRA, DA, transport allowances). Administrative services like SSC CGL Assistant Section Officer (Pay level 7) clear about ₹72,000 - ₹80,000/mo depending on your posting in Tier X cities."
  }
];

export function getAIMentorResponse(userMessage: string, profile: any): string {
  const norm = userMessage.toLowerCase();
  
  if (norm.includes("ssc") || norm.includes("cgl")) {
    return `Hi ${profile.name}, SSC CGL is highly competitive, but with your background in ${profile.qualification} ${profile.branch}, your analytical mindset will accelerate your progress in Quantitative Aptitude and Analytical Reasoning. I recommend aiming for the Assistant Section Officer (ASO) in MEA or Cyber Control because of your IT affinity. Complete Month 1's Math module first! Code: SSC-CGL-2026.`;
  }
  
  if (norm.includes("nic") || norm.includes("scientist") || norm.includes("tech") || norm.includes("it")) {
    return `Excellent focus, ${profile.name}! Due to your qualification of ${profile.qualification} (${profile.branch}), you are directly eligible for premium Specialist Officer positions. The NIC Scientist 'B' exam devotes 65% weightage purely to computer science, network security, AI, and operating systems. This represents a rare opportunity where your academic degree acts as an incredible shield against standard generalist competitors.`;
  }

  if (norm.includes("study") || norm.includes("prepare") || norm.includes("start")) {
    return `${profile.name}, here is your personal starter kit: \n1st: Consolidate Arithmetic & Logic inside Month 1 & Month 2. \n2nd: Keep a 30-minute window every evening to read current news. \n3rd: Solve at least 15 free online mock tests. This helps control timer anxiety under pressure. Check 'Study Plan' from your Home Dashboard.`;
  }

  if (norm.includes("syllabus") || norm.includes("syllabus") || norm.includes("pattern")) {
    return `Most central exams share a 100-question preliminary format: 30% Quant, 30% Reasoning, 30% GA/General English, and 10% computer basics. For specialist posts (like NIC or ISRO), expect a separate part-B testing core technical branches. You can inspect complete syllabus guidelines inside the 'Eligible Jobs' panel!`;
  }

  return `Hello ${profile.name}! I am your GovRoute AI Advisor. I have mapped your profile info (${profile.qualification} in ${profile.branch} from ${profile.state}). I highly recommend evaluating the NIC Scientist B and SSC CGL postings. Ask me about specific strategy plans, exact subject list recommendations, or preparation tips!`;
}
