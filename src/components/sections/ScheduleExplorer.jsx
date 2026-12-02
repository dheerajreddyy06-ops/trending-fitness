import React, { useState } from 'react';
import { Clock, MapPin, User, Flame, ArrowUpRight, Filter } from 'lucide-react';
import { SCHEDULE } from '../../data/clubData';

export default function ScheduleExplorer({ onBookClass }) {
  const [selectedDay, setSelectedDay] = useState('Mon');
  const [selectedType, setSelectedType] = useState('All');

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const types = ['All', 'Strength', 'Conditioning', 'Mobility', 'Recovery'];

  const filteredSchedule = SCHEDULE.filter((item) => {
    const matchDay = item.day === selectedDay;
    const matchType = selectedType === 'All' || item.type === selectedType;
    return matchDay && matchType;
  });

  return (
    <section id="schedule" className="py-20 md:py-32 bg-[#080808] text-white relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#D7FF36] text-[#080808] text-[11px] font-black uppercase tracking-widest">
              Bespoke Timetable
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-[0.92]">
              MASTERCLASSES &amp; SESSIONS.
            </h2>
          </div>
          <p className="text-white/70 font-medium text-sm sm:text-base max-w-md leading-relaxed">
            Small-group masterclasses strictly capped at 8 athletes to ensure continuous 1:1 biomechanical feedback.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="space-y-6 mb-12">
          {/* Day Selector */}
          <div className="flex flex-wrap items-center gap-2 pb-1">
            {days.map((day) => (
              <button
                type="button"
                key={day}
                onClick={() => setSelectedDay(day)}
                aria-pressed={selectedDay === day}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${
                  selectedDay === day
                    ? 'bg-[#D7FF36] text-[#080808] shadow-md'
                    : 'bg-[#141518] text-white/75 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Type Selector */}
          <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-white/10">
            <div className="text-xs uppercase tracking-widest text-[#D7FF36] font-black mr-2 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Discipline:</span>
            </div>
            {types.map((type) => (
              <button
                type="button"
                key={type}
                onClick={() => setSelectedType(type)}
                aria-pressed={selectedType === type}
                className={`px-3.5 py-1.5 min-h-8 rounded-lg text-xs font-bold transition-all duration-200 ${
                  selectedType === type
                    ? 'bg-white text-[#080808] shadow-sm'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Class Cards Grid */}
        <div className="space-y-4">
          {filteredSchedule.length > 0 ? (
            filteredSchedule.map((session) => {
              const isFull = session.capacity === 'Fully Booked';

              return (
                <div
                  key={session.id}
                  className="tf-fade-item p-6 sm:p-8 rounded-3xl bg-[#141518] hover:bg-[#1A1C20] border border-white/10 hover:border-[#D7FF36]/50 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6 group shadow-lg"
                >
                    {/* Time & Class Name */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                      <div className="flex items-center gap-2 text-[#D7FF36] font-display font-black text-sm tracking-widest sm:w-36">
                        <Clock className="w-4 h-4" />
                        <span>{session.time}</span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <h3 className="font-display font-black text-lg sm:text-xl text-white group-hover:text-[#D7FF36] transition-colors uppercase tracking-tight">
                            {session.name}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white border border-white/15">
                            {session.type}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/75 font-medium">
                          <span className="flex items-center gap-1.5 font-bold text-white">
                            <User className="w-3.5 h-3.5 text-[#D7FF36]" aria-hidden="true" />
                            {session.instructor}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-white/50" aria-hidden="true" />
                            {session.room}
                          </span>
                          <span className="flex items-center gap-1 text-white/75">
                            <Flame className="w-3.5 h-3.5 text-[#D7FF36]" aria-hidden="true" />
                            Intensity: {session.intensity}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Booking Trigger & Availability */}
                    <div className="flex items-center justify-between md:justify-end gap-4 sm:gap-6 pt-4 md:pt-0 border-t md:border-t-0 border-white/10">
                      <span
                        className={`text-xs font-bold tracking-wide ${
                          isFull ? 'text-amber-400' : 'text-[#D7FF36]'
                        }`}
                      >
                        {session.capacity}
                      </span>

                      <button
                        type="button"
                        onClick={() => onBookClass(session)}
                        disabled={isFull}
                        className={`px-5 sm:px-6 py-3 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                          isFull
                            ? 'bg-white/10 text-white/50 cursor-not-allowed'
                            : 'bg-[#D7FF36] hover:bg-white text-[#080808] shadow-md'
                        }`}
                      >
                        <span>{isFull ? 'Waitlist Full' : 'Request Spot'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-16 text-center rounded-3xl bg-[#141518] border border-white/10">
                <p className="text-white/75 font-medium text-sm">
                  No public small-group masterclasses scheduled for this selection. Private 1:1 sessions are available by appointment.
                </p>
              </div>
            )}
        </div>
      </div>
    </section>
  );
}
