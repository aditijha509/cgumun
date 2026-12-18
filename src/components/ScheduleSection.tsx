import { useState } from 'react';
import { SCHEDULE_DAYS } from '../data/munData';

export function ScheduleSection() {
  const [activeDayId, setActiveDayId] = useState(SCHEDULE_DAYS[0].id);
  const activeDay = SCHEDULE_DAYS.find((d) => d.id === activeDayId) ?? SCHEDULE_DAYS[0];

  return (
    <section id="schedule" className="bg-[#030303] py-20 lg:py-28 border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Intro + Day Selector */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#8E8A81] uppercase">
                02. Conference Cadence
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#F4F1EA] text-balance">
                Seventy-two hours of{' '}
                <em className="font-serif italic font-normal text-[#E5DFD3]">deliberation.</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9A958C]">
                Structured parliamentary sessions paired with unscheduled backroom crises and
                formal plenary voting.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Conference days"
              className="flex flex-col gap-2"
            >
              {SCHEDULE_DAYS.map((day) => {
                const isSelected = day.id === activeDay.id;
                return (
                  <button
                    key={day.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveDayId(day.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]/60 ${
                      isSelected
                        ? 'border-[#F4F1EA]/40 bg-[#0D0D0F] text-[#F4F1EA]'
                        : 'border-white/[0.08] bg-transparent text-[#8E8A81] hover:border-white/20 hover:text-[#D6CFC2]'
                    }`}
                  >
                    <span className="text-sm font-medium">{day.label}</span>
                    <span className="font-mono text-xs tabular-nums opacity-80">{day.date}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Day Agenda Timeline */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-white/[0.09] bg-[#080809]">
              <div className="border-b border-white/[0.08] px-6 py-5 sm:px-8 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-mono text-[#8E8A81] tabular-nums">{activeDay.date}</p>
                  <h3 className="mt-1 text-lg font-medium text-[#F4F1EA]">{activeDay.theme}</h3>
                </div>
              </div>

              <div className="divide-y divide-white/[0.07]">
                {activeDay.items.map((item) => (
                  <div
                    key={`${activeDay.id}-${item.time}`}
                    className="grid grid-cols-1 gap-3 px-6 py-6 sm:grid-cols-12 sm:gap-6 sm:px-8"
                  >
                    <div className="sm:col-span-4">
                      <p className="font-mono text-sm font-medium text-[#E5DFD3] tabular-nums">
                        {item.time}
                      </p>
                      <p className="mt-1 text-xs text-[#757168]">{item.venue}</p>
                    </div>
                    <div className="sm:col-span-8">
                      <h4 className="text-base font-medium text-[#F4F1EA]">{item.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#9A958C]">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
