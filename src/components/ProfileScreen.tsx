import { useState } from 'react';
import { UserProfile } from '../types';
import { 
  User, 
  Settings, 
  Check, 
  Edit, 
  MapPin, 
  Award, 
  Compass, 
  Moon, 
  Sun, 
  GraduationCap, 
  Languages, 
  Heart,
  Save
} from 'lucide-react';

interface ProfileScreenProps {
  profile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function ProfileScreen({ 
  profile, 
  onUpdateProfile, 
  darkMode, 
  setDarkMode 
}: ProfileScreenProps) {
  const isDark = darkMode;
  const [isEditing, setIsEditing] = useState(false);
  const [tempProfile, setTempProfile] = useState<UserProfile>({ ...profile });

  const statesOfIndia = ["Andhra Pradesh", "Telangana", "Central Government", "Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "Uttar Pradesh", "Bihar", "West Bengal", "Gujarat"];
  const categories = ["General", "OBC", "SC", "ST", "EWS"];
  const popularQualifications = ["B.Tech", "M.Tech", "B.Sc", "B.Com", "BA", "Diploma", "MCA", "BCA"];
  const branches = ["Computer Science (AIML)", "Information Technology", "Electronics & Comm", "Electrical & Electronics (EEE)", "Mechanical Engg", "Civil Engg", "Commerce & Finance", "Arts & Humanity", "General Science"];

  const handleSave = () => {
    onUpdateProfile(tempProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempProfile({ ...profile });
    setIsEditing(false);
  };

  return (
    <div className="space-y-4 overflow-y-auto no-scrollbar h-full px-1 pb-4 select-none text-left">
      {/* 1. Header Profile Header */}
      <div className="flex justify-between items-center pb-2 border-b border-slate-400/10">
        <h2 className={`text-xl font-display font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-905'}`}>
          Career <span className="text-teal-400">Profile Vault</span>
        </h2>
        
        {/* Toggle editing state button */}
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className={`p-2 rounded-xl flex items-center gap-1 text-[11px] font-extrabold cursor-pointer transition ${
              isDark 
                ? 'bg-slate-800 hover:bg-slate-700 text-teal-400' 
                : 'bg-teal-50 hover:bg-teal-100 text-teal-600'
            }`}
          >
            <Edit className="w-4.5 h-4.5" />
            <span>Edit Profile</span>
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className={`px-3 py-1.5 rounded-xl text-[10.5px] font-bold cursor-pointer transition ${
                isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-3.5 py-1.5 rounded-xl text-[10.5px] bg-teal-500 hover:bg-teal-600 text-white font-bold flex items-center gap-1 cursor-pointer transition"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save</span>
            </button>
          </div>
        )}
      </div>

      {/* 2. Visual Bento-Avatar Block */}
      <div className={`p-4 rounded-3xl relative overflow-hidden flex items-center gap-4 ${
        isDark ? 'clay-card-dark' : 'clay-card-light'
      }`}>
        {/* Avatar Graphic */}
        <div className="relative shrink-0">
          <div className="w-16 h-16 rounded-3xl bg-linear-to-tr from-teal-500 to-indigo-500 flex items-center justify-center text-white font-black text-2xl shadow-md">
            {profile.name.charAt(0)}
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center border-2 border-slate-900">
            <Award className="w-3.5 h-3.5 text-white" />
          </div>
        </div>

        {/* Essential welcome lines */}
        <div className="space-y-0.5">
          <h3 className={`text-base font-black truncate max-w-[200px] leading-snug ${isDark ? 'text-white' : 'text-slate-905'}`}>
            {profile.name}
          </h3>
          <p className="text-[11px] font-bold text-teal-400 block">{profile.qualification} • {profile.branch}</p>
          <div className="flex items-center gap-1 text-[10px] text-slate-400 font-semibold mt-1">
            <MapPin className="w-3.5 h-3.5 text-rose-500" />
            <span>{profile.state}</span>
          </div>
        </div>
      </div>

      {/* 3. Dark Mode Toggle Module */}
      <div className={`p-3.5 rounded-2xl flex items-center justify-between border ${
        isDark ? 'bg-slate-805 border-slate-705' : 'bg-white border-slate-150'
      }`}>
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isDark ? 'bg-slate-800 text-teal-400' : 'bg-slate-100 text-amber-500'}`}>
            {isDark ? <Moon className="w-4.5 h-4.5" /> : <Sun className="w-4.5 h-4.5" />}
          </div>
          <div>
            <span className={`text-xs font-bold block ${isDark ? 'text-white' : 'text-slate-800'}`}>App Theme Mood</span>
            <span className="text-[10px] text-slate-400 block font-semibold">{isDark ? 'Dark Cosmic slate' : 'Light Clean minimalist'}</span>
          </div>
        </div>

        {/* Toggle Switch */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`w-11 h-6 rounded-full p-0.5 transition-colors relative cursor-pointer ${
            isDark ? 'bg-teal-500' : 'bg-slate-200'
          }`}
        >
          <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
            isDark ? 'translate-x-5' : 'translate-x-0'
          }`} />
        </button>
      </div>

      {/* 4. Form Info Panels (Editable or Static) */}
      <div className="space-y-4">
        {/* Core fields card */}
        <div className={`p-4 rounded-2xl border space-y-3.5 text-xs ${
          isDark ? 'bg-slate-805 border-slate-750' : 'bg-white border-slate-200'
        }`}>
          <h4 className={`text-[10px] uppercase font-extrabold tracking-widest block border-b border-slate-400/10 pb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Core Demographics
          </h4>

          {isEditing ? (
            <div className="space-y-3">
              {/* Name */}
              <div className="space-y-1 text-left">
                <label className="text-[10px] font-bold text-slate-400">Full Name</label>
                <input 
                  type="text" 
                  value={tempProfile.name}
                  onChange={(e) => setTempProfile({ ...tempProfile, name: e.target.value })}
                  className={`w-full p-2.5 rounded-xl border text-xs outline-none bg-transparent ${isDark ? 'text-white border-slate-700' : 'text-slate-850 border-slate-205'}`}
                />
              </div>

              {/* Age & Category row */}
              <div className="grid grid-cols-2 gap-3 text-left">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400">Age</label>
                  <input 
                    type="number" 
                    value={tempProfile.age}
                    onChange={(e) => setTempProfile({ ...tempProfile, age: Number(e.target.value) || 21 })}
                    className={`w-full p-2.5 rounded-xl border text-xs outline-none bg-transparent ${isDark ? 'text-white border-slate-700' : 'text-slate-850 border-slate-205'}`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400">Category</label>
                  <select 
                    value={tempProfile.category}
                    onChange={(e) => setTempProfile({ ...tempProfile, category: e.target.value })}
                    className={`w-full p-2.5 rounded-xl border text-xs outline-none bg-transparent ${isDark ? 'text-white border-slate-700' : 'text-slate-850 border-slate-205'}`}
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              {/* Academic Grid */}
              <div className="grid grid-cols-2 gap-3 text-left">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400">Qualification</label>
                  <select 
                    value={tempProfile.qualification}
                    onChange={(e) => setTempProfile({ ...tempProfile, qualification: e.target.value })}
                    className={`w-full p-2.5 rounded-xl border text-xs outline-none bg-transparent ${isDark ? 'text-white border-slate-700' : 'text-slate-850 border-slate-250'}`}
                  >
                    {popularQualifications.map(q => <option key={q} value={q}>{q}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400">Specialization (Branch)</label>
                  <select 
                    value={tempProfile.branch}
                    onChange={(e) => setTempProfile({ ...tempProfile, branch: e.target.value })}
                    className={`w-full p-2.5 rounded-xl border text-xs outline-none bg-transparent ${isDark ? 'text-white border-slate-700' : 'text-slate-850 border-slate-250'}`}
                  >
                    {branches.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
              </div>

              {/* Location Selector */}
              <div className="space-y-1 text-left w-full">
                <label className="text-[10px] font-bold text-slate-400">State</label>
                <select 
                  value={tempProfile.state}
                  onChange={(e) => setTempProfile({ ...tempProfile, state: e.target.value, district: 'All' })}
                  className={`w-full p-2.5 rounded-xl border text-xs outline-none bg-transparent ${isDark ? 'text-white border-slate-700 bg-slate-900' : 'text-slate-850 border-slate-300 bg-white'}`}
                >
                  {statesOfIndia.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 text-xs">
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Social Category</span>
                <span className={`font-black ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{profile.category}</span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-405 font-bold block uppercase">Age Limit Guard</span>
                <span className={`font-black ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{profile.age} Years Old</span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Gender Identity</span>
                <span className={`font-black ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{profile.gender}</span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-405 font-bold block uppercase">Linguistic Profile</span>
                <span className={`font-black ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{profile.languages.join(', ')}</span>
              </div>
            </div>
          )}
        </div>

        {/* 5. Career GPS preferences details block */}
        <div className={`p-4 rounded-2xl border space-y-3 text-xs ${
          isDark ? 'bg-slate-850/45 border-slate-700/60' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-1.5 border-b border-slate-400/10 pb-1.5">
            <Compass className="w-4 h-4 text-emerald-400" />
            <h4 className={`text-[10px] uppercase font-extrabold tracking-widest ${isDark ? 'text-slate-350' : 'text-slate-655'}`}>
              Career compass goals
            </h4>
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Professional Goal Statement</span>
            <p className={`font-black text-xs leading-relaxed ${isDark ? 'text-slate-100' : 'text-slate-805'}`}>
              "{profile.careerGoal}"
            </p>
          </div>

          <div className="space-y-1.5 pt-1">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Target Specialties</span>
            <div className="flex flex-wrap gap-1.5 text-[9px]">
              {profile.careerInterests.map(interest => (
                <span 
                  key={interest} 
                  className={`px-2.5 py-1 rounded-lg font-extrabold tracking-wide uppercase border ${
                    isDark 
                      ? 'bg-slate-800 border-slate-700 text-teal-400' 
                      : 'bg-white border-slate-200 text-teal-600'
                  }`}
                >
                  🎯 {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
