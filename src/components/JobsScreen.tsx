import { useState } from 'react';
import { Job, UserProfile } from '../types';
import { 
  Search, 
  Filter, 
  Briefcase, 
  ChevronRight, 
  Sparkles, 
  MapPin, 
  Coins, 
  SlidersHorizontal,
  X,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface JobsScreenProps {
  jobs: Job[];
  profile: UserProfile;
  onSelectJob: (job: Job) => void;
  darkMode: boolean;
}

export default function JobsScreen({ jobs, profile, onSelectJob, darkMode }: JobsScreenProps) {
  const isDark = darkMode;
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTabFilter, setActiveTabFilter] = useState<'all' | 'eligible' | 'open' | 'upcoming'>('all');
  
  // Advanced Filter state variables
  const [showFilters, setShowFilters] = useState(false);
  const [minSalaryFilter, setMinSalaryFilter] = useState<number>(0);
  const [preferredState, setPreferredState] = useState<string>('All');
  const [preferredDistrict, setPreferredDistrict] = useState<string>('All');
  const [examCategory, setExamCategory] = useState<string>('All');

  // Multi-attribute profile filter helper
  const isEligible = (job: Job) => {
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
  };

  // Run all active filters in chain
  const filteredJobs = jobs.filter(job => {
    // 1. Search term (code, title, or description)
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;
    
    // 2. Main tab filter
    if (activeTabFilter === 'eligible' && !isEligible(job)) return false;
    if (activeTabFilter === 'open' && job.status !== 'Open') return false;
    if (activeTabFilter === 'upcoming' && job.status !== 'Upcoming') return false;

    // 3. Minimum Salary filter
    if (minSalaryFilter > 0 && job.minSalary < minSalaryFilter) return false;

    // 4. Preferred State filter
    if (preferredState !== 'All') {
      if (preferredState === 'National') {
        if (job.state !== 'National') return false;
      } else {
        // Arjun is from Andhra Pradesh, so we can check
        if (job.state !== preferredState && job.state !== 'National') return false;
      }
    }

    // 5. Preferred District filter
    if (preferredDistrict !== 'All') {
      if (job.district && job.district !== 'All' && job.district !== preferredDistrict) return false;
    }

    // 6. Exam category filter
    if (examCategory !== 'All') {
      if (examCategory === 'UPSC') {
        // Map UPSC and Technical Together
        if (job.category !== 'UPSC' && job.category !== 'Technical') return false;
      } else {
        if (job.category !== examCategory) return false;
      }
    }
    
    return true;
  });

  const resetFilters = () => {
    setMinSalaryFilter(0);
    setPreferredState('All');
    setPreferredDistrict('All');
    setExamCategory('All');
  };

  const hasActiveAdvancedFilters = minSalaryFilter > 0 || preferredState !== 'All' || preferredDistrict !== 'All' || examCategory !== 'All';

  return (
    <div className="space-y-4 overflow-y-auto no-scrollbar h-full px-1 pb-16 select-none">
      {/* Search and Filters Bar */}
      <div>
        <h2 className={`text-xl font-display font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Available <span className="text-teal-400">Government Jobs</span>
        </h2>
        <p className="text-[10px] font-medium text-slate-500 mb-2 mt-0.5">
          Based on {profile.qualification} ({profile.branch}) rules
        </p>

        {/* Search, toggle button */}
        <div className="flex gap-2">
          <div className={`flex-1 flex items-center gap-2.5 px-3.5 py-3 rounded-[24px] border-2 transition-all ${
            isDark 
              ? 'bg-slate-950 border-slate-850 focus-within:border-teal-500 shadow-[inset_3px_3px_6px_rgba(0,0,0,0.5)]' 
              : 'bg-slate-100 border-slate-200 focus-within:border-teal-500 shadow-[inset_3px_3px_6px_rgba(100,116,139,0.12)]'
          }`}>
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input 
              type="text" 
              placeholder="Search code, title or post..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full outline-none text-xs bg-transparent border-none font-bold ${
                isDark ? 'text-white placeholder-slate-500' : 'text-slate-800 placeholder-slate-450'
              }`}
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="p-0.5 hover:bg-slate-500/10 rounded-full cursor-pointer">
                <X className="w-3.5 h-3.5 text-slate-400" />
              </button>
            )}
          </div>

          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`px-3.5 rounded-2xl border-2 flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
              hasActiveAdvancedFilters
                ? 'bg-teal-500 border-teal-400 text-white shadow-md shadow-teal-500/20'
                : showFilters
                  ? 'bg-teal-500/10 border-teal-500 text-teal-400'
                  : isDark 
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-xs'
            }`}
            title="Toggle Advanced Filters"
          >
            <SlidersHorizontal className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Accordion Bento Advanced Filter Panel */}
      {showFilters && (
        <div className={isDark ? 'clay-card-dark p-4 space-y-3.5' : 'clay-card-light p-4 space-y-3.5'}>
          <div className="flex justify-between items-center pb-1 border-b border-dashed border-slate-500/20">
            <span className="text-[11px] uppercase tracking-wider font-black text-teal-500 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Advanced Filters
            </span>
            {hasActiveAdvancedFilters && (
              <button 
                onClick={resetFilters} 
                className="text-[10px] font-black text-amber-500 hover:underline cursor-pointer flex items-center gap-1"
              >
                Reset All <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="space-y-1.5 text-xs text-left">
            <span className="text-[10px] uppercase font-bold text-slate-400">Exam Category</span>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'SSC', 'Banking', 'UPSC', 'Railways', 'State PSC'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setExamCategory(cat)}
                  className={`px-3 py-1.5 text-[10px] font-extrabold rounded-full transition-all border ${
                    examCategory === cat
                      ? 'bg-teal-500 border-teal-400 text-white shadow-xs'
                      : isDark
                        ? 'bg-slate-900 border-slate-800 text-slate-400'
                        : 'bg-white border-slate-200 text-slate-605 hover:bg-slate-50 shadow-xs'
                  }`}
                >
                  {cat === 'UPSC' ? '🏛️ UPSC / Tech' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Preferred State Filter */}
          <div className="space-y-1.5 text-xs text-left">
            <span className="text-[10px] uppercase font-bold text-slate-400">Preferred State</span>
            <select
              value={preferredState}
              onChange={(e) => setPreferredState(e.target.value)}
              className={`w-full p-2.5 text-[10px] font-black rounded-xl border-2 outline-none cursor-pointer ${
                isDark ? 'bg-slate-955 border-slate-800 text-white bg-slate-950' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            >
              <option value="All">🌐 All States</option>
              <option value="National">🇮🇳 National</option>
              <option value="Central Government">🏛️ Central Government</option>
              <option value="Andhra Pradesh">🌾 Andhra Pradesh</option>
              <option value="Telangana">💎 Telangana</option>
            </select>
          </div>

          {/* Minimum Salary Range Filter */}
          <div className="space-y-1.5 text-xs text-left">
            <div className="flex justify-between items-center text-[10px]">
              <span className="uppercase font-bold text-slate-400">Minimum monthly salary</span>
              <span className="font-extrabold text-teal-400 font-mono">
                {minSalaryFilter === 0 ? 'Any Pay Scale' : `₹${minSalaryFilter.toLocaleString()}+`}
              </span>
            </div>
            
            <div className="flex gap-2">
              {[0, 35000, 45000, 55000].map((sal) => (
                <button
                  key={sal}
                  onClick={() => setMinSalaryFilter(sal)}
                  className={`flex-1 py-1.5 px-2 text-[9px] font-black border-2 rounded-xl transition-all ${
                    minSalaryFilter === sal
                      ? 'bg-teal-500 border-teal-400 text-white shadow-xs'
                      : isDark
                        ? 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-755'
                        : 'bg-white border-slate-205 text-slate-600 hover:bg-slate-50 shadow-xs'
                  }`}
                >
                  {sal === 0 ? 'Any' : `₹${(sal/1000)}k+`}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Tab Filter Header */}
      <div className={`flex gap-1 p-1.5 rounded-[22px] ${isDark ? 'clay-inset-dark' : 'clay-inset-light'}`}>
        {(['all', 'eligible', 'open', 'upcoming'] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveTabFilter(filter)}
            className={`flex-1 py-1.5 px-2.5 text-[10px] font-black text-center rounded-[16px] uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              activeTabFilter === filter
                ? 'bg-teal-500 text-white shadow-[0_4px_10px_rgba(20,184,166,0.25),inset_1px_1px_2px_rgba(255,255,255,0.4)]'
                : 'text-slate-400 hover:text-slate-800'
            }`}
          >
            {filter === 'eligible' ? '🎓 Eligible' : filter}
          </button>
        ))}
      </div>

      {/* Jobs list */}
      <div className="space-y-3">
        {filteredJobs.length === 0 ? (
          <div className="text-center py-10 space-y-2.5 rounded-[24px] border border-dashed border-slate-500/20 p-5">
            <span className="text-2xl block">🔍</span>
            <p className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              No listings matched your criteria.
            </p>
            <button 
              onClick={() => { resetFilters(); setSearchTerm(''); setActiveTabFilter('all'); }}
              className="text-[10px] font-bold uppercase tracking-wider bg-teal-500/10 border border-teal-500/30 text-teal-400 hover:bg-teal-500/20 px-3 py-1.5 rounded-lg transition-all"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          filteredJobs.map((job) => {
            const matchesCategory = isEligible(job);
            
            return (
              <div 
                key={job.id}
                onClick={() => onSelectJob(job)}
                className={`p-4 rounded-2xl cursor-pointer text-left transition duration-200 relative group border ${
                  isDark 
                    ? 'bg-slate-800/85 border-slate-700/60 hover:bg-slate-800' 
                    : 'bg-white border-slate-150 hover:bg-slate-50/80 shadow-[0_4px_12px_rgba(15,23,42,0.02)]'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-mono font-bold text-slate-400 block tracking-widest uppercase">
                      {job.code} • <span className="text-teal-500 font-extrabold">{job.category}</span>
                    </span>
                    <h3 className={`text-sm font-black tracking-tight leading-snug pr-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {job.title}
                    </h3>
                  </div>

                  {/* Status Tag */}
                  <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    job.status === 'Open'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10'
                      : job.status === 'Upcoming'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/10'
                        : 'bg-slate-500/10 text-slate-400 border border-slate-500/10'
                  }`}>
                    {job.status}
                  </span>
                </div>

                {/* Salary & Eligibility tags */}
                <div className="flex flex-wrap gap-2 text-[10px] text-slate-400 mt-2 mb-3">
                  <span className={`px-2 py-0.5 rounded-lg flex items-center gap-1 ${isDark ? 'bg-slate-750' : 'bg-slate-100'} font-semibold text-teal-400`}>
                    <Coins className="w-3 h-3" /> {job.salary.split(' ')[0]}
                  </span>
                  <span className={`px-2 py-0.5 rounded-lg flex items-center gap-1 ${isDark ? 'bg-slate-750' : 'bg-slate-100'} font-medium`}>
                    <MapPin className="w-3 h-3" /> {job.state}
                  </span>
                  <span className={`px-2 py-0.5 rounded-lg max-w-[140px] truncate ${isDark ? 'bg-slate-750' : 'bg-slate-100'} font-medium`}>
                    🎓 {job.eligibility}
                  </span>
                </div>

                <div className={`h-px ${isDark ? 'bg-slate-700/50' : 'bg-slate-100'} mb-3`} />

                {/* Card footer details */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-semibold text-slate-400">
                    Apply by: <strong className="text-amber-500">{job.lastDate}</strong>
                  </span>
                  
                  <div className="flex items-center gap-1 text-teal-400 text-xs font-bold font-display">
                    {matchesCategory && (
                      <span className="text-[8px] uppercase tracking-wider font-extrabold bg-teal-500/15 border border-teal-500/25 text-teal-400 rounded-md px-1.5 py-0.5 flex items-center gap-1 mr-1 animate-pulse">
                        <Sparkles className="w-2.5 h-2.5" /> High Match
                      </span>
                    )}
                    <span>View</span>
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition" />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
