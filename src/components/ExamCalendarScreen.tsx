import { useState } from 'react';
import { CalendarEvent } from '../types';
import { SAMPLE_CALENDAR_EVENTS } from '../data';
import { Calendar, Bell, CheckCircle, Flame, Megaphone, Info } from 'lucide-react';

interface ExamCalendarScreenProps {
  calendarEvents: CalendarEvent[];
  darkMode: boolean;
}

export default function ExamCalendarScreen({ calendarEvents, darkMode }: ExamCalendarScreenProps) {
  const isDark = darkMode;
  const [selectedMonth, setSelectedMonth] = useState<'June' | 'July' | 'August' | 'September'>('June');
  const [filterType, setFilterType] = useState<'all' | 'application' | 'exam' | 'result'>('all');

  // Month configurations
  const monthsData = {
    June: {
      name: "June 2026",
      daysInMonth: 30,
      startOffset: 1, // Mon start
      monthNum: "06"
    },
    July: {
      name: "July 2026",
      daysInMonth: 31,
      startOffset: 3, // Wed start
      monthNum: "07"
    },
    August: {
      name: "August 2026",
      daysInMonth: 31,
      startOffset: 6, // Sat start
      monthNum: "08"
    },
    September: {
      name: "September 2026",
      daysInMonth: 30,
      startOffset: 2, // Tue start
      monthNum: "09"
    }
  };

  const activeMonth = monthsData[selectedMonth];

  // Filter events
  const filteredEvents = calendarEvents.filter((ev) => {
    const isCurrentMonth = ev.date.startsWith(`2026-${activeMonth.monthNum}`);
    if (!isCurrentMonth) return false;
    if (filterType !== 'all') {
      return ev.type === filterType;
    }
    return true;
  });

  // Check if a day has events
  const getEventsForDay = (dayNum: number): CalendarEvent[] => {
    const formattedDay = dayNum < 10 ? `0${dayNum}` : `${dayNum}`;
    const dateStr = `2026-${activeMonth.monthNum}-${formattedDay}`;
    return calendarEvents.filter((e) => e.date === dateStr);
  };

  // Generate blank grids for start offset
  const grids = [];
  for (let i = 0; i < activeMonth.startOffset; i++) {
    grids.push(<div key={`empty-${i}`} className="h-8" />);
  }
  
  // Fill month days
  for (let day = 1; day <= activeMonth.daysInMonth; day++) {
    const dayEvents = getEventsForDay(day);
    const hasEvents = dayEvents.length > 0;
    
    // Primary event type
    const mainType = hasEvents ? dayEvents[0].type : null;
    
    let ringClass = '';
    let textClass = isDark ? 'text-slate-300' : 'text-slate-700';

    if (hasEvents) {
      if (mainType === 'application') {
        ringClass = 'bg-amber-500/20 text-amber-500 ring-2 ring-amber-500 font-bold';
      } else if (mainType === 'exam') {
        ringClass = 'bg-rose-500/20 text-rose-500 ring-2 ring-rose-500 font-bold';
      } else if (mainType === 'result') {
        ringClass = 'bg-emerald-500/20 text-emerald-500 ring-2 ring-emerald-500 font-bold';
      } else {
        ringClass = 'bg-teal-500/20 text-teal-500 ring-2 ring-teal-500 font-bold';
      }
    }

    grids.push(
      <div 
        key={`day-${day}`}
        className="flex flex-col items-center justify-center h-8 relative select-none"
      >
        <span className={`w-7 h-7 flex items-center justify-center rounded-full text-[11px] font-mono leading-none ${ringClass} ${textClass}`}>
          {day}
        </span>
        {dayEvents.length > 1 && (
          <span className="absolute bottom-[1px] right-[2px] w-1.5 h-1.5 rounded-full bg-slate-400" />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4 overflow-y-auto no-scrollbar h-full px-1 pb-4 select-none text-left">
      {/* Header */}
      <div>
        <h2 className={`text-xl font-display font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-905'}`}>
          Exam <span className="text-teal-400">Calendar Hub</span>
        </h2>
        <p className="text-[11px] font-medium text-slate-500 mb-3 mt-0.5">
          National schedules for registrations, screenings, and results
        </p>
      </div>

      {/* Month slider bar */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {(Object.keys(monthsData) as Array<keyof typeof monthsData>).map((mName) => (
          <button
            key={mName}
            onClick={() => setSelectedMonth(mName)}
            className={`px-3 py-1.5 text-[10px] shrink-0 font-black rounded-lg uppercase tracking-wider transition ${
              selectedMonth === mName
                ? 'bg-teal-505 bg-teal-500 text-white'
                : isDark
                  ? 'bg-slate-805 text-slate-400 hover:text-slate-300'
                  : 'bg-white text-slate-650 hover:text-slate-800 border border-slate-200'
            }`}
          >
            {mName} 2026
          </button>
        ))}
      </div>

      {/* Grid calendar box */}
      <div className={`p-4 rounded-2xl border ${
        isDark ? 'bg-slate-800/80 border-slate-700/60' : 'bg-white border-slate-200 shadow-sm shadow-slate-100'
      }`}>
        <div className="flex justify-between items-center mb-4">
          <span className={`text-[11px] font-black uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-800'}`}>
            {activeMonth.name} Edition
          </span>
          <div className="flex gap-2 text-[8px] font-bold font-mono">
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Register</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> Exam</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Result</span>
          </div>
        </div>

        {/* Days of week */}
        <div className="grid grid-cols-7 gap-1 text-center font-bold text-[9px] text-slate-400 uppercase tracking-widest mb-2 border-b border-slate-400/10 pb-1.5">
          <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
        </div>

        {/* Month grid days */}
        <div className="grid grid-cols-7 gap-y-2 gap-x-1">
          {grids}
        </div>
      </div>

      {/* Schedules Category Filters */}
      <div className="flex gap-1.5">
        {(['all', 'application', 'exam', 'result'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`flex-1 py-1 text-[9px] font-black text-center rounded-lg uppercase tracking-wide border transition ${
              filterType === type
                ? 'bg-slate-800 border-slate-700 text-teal-400'
                : isDark
                  ? 'bg-slate-805/40 border-slate-705 text-slate-400 hover:text-slate-300'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {type === 'all' ? 'All' : type === 'application' ? 'Register' : type}
          </button>
        ))}
      </div>

      {/* Month schedules lists */}
      <div className="space-y-2">
        <h4 className={`text-[10px] font-extrabold uppercase tracking-widest pl-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Schedules for {selectedMonth}
        </h4>

        {filteredEvents.length === 0 ? (
          <div className={`p-4 text-center rounded-2xl border ${isDark ? 'bg-slate-805 border-slate-700/50 text-slate-400' : 'bg-slate-50/50 border-slate-200 text-slate-500'}`}>
            <span className="text-[11px] font-semibold block">No special schedules logged.</span>
          </div>
        ) : (
          filteredEvents.map((ev) => (
            <div 
              key={ev.id}
              className={`p-3 rounded-2xl border flex items-start gap-3 text-xs justify-between transition ${
                isDark ? 'bg-slate-805 border-slate-700/50' : 'bg-white border-slate-150'
              }`}
            >
              <div className="flex gap-2.5 items-start">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  ev.type === 'application'
                    ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                    : ev.type === 'exam'
                      ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                      : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                }`}>
                  {ev.type === 'application' ? <Megaphone className="w-4 h-4" /> : <Flame className="w-4 h-4" />}
                </div>

                <div>
                  <span className={`font-bold block text-xs leading-snug ${isDark ? 'text-white' : 'text-slate-800'}`}>
                    {ev.title}
                  </span>
                  <span className="text-[10.5px] text-slate-400 block mt-0.5 leading-snug">
                    {ev.description}
                  </span>
                  <span className="text-[9.5px] font-mono text-slate-500 block mt-1">
                    Exam Code: {ev.jobCode}
                  </span>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <span className="text-[10.5px] font-bold font-mono text-slate-400 block">
                  {ev.date.split('-')[2]} {new Date(ev.date).toLocaleString('default', { month: 'short' })}
                </span>
                <span className={`text-[9px] font-bold uppercase ${
                  ev.type === 'application' ? 'text-amber-500' : ev.type === 'exam' ? 'text-rose-500' : 'text-emerald-500'
                }`}>
                  {ev.type}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
