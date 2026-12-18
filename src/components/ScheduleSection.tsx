import { useState } from 'react';
import { SCHEDULE_DAYS } from '../data/munData';
import { Card } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function ScheduleSection() {
  const [activeDayId, setActiveDayId] = useState(SCHEDULE_DAYS[0].id);

  return (
    <section id="schedule" className="bg-[#030303] py-20 lg:py-28 border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        <Tabs
          value={activeDayId}
          onValueChange={setActiveDayId}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left Sticky Editorial Intro + Day Selector */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#F4F1EA] text-balance">
                Seventy-two hours of{' '}
                <em className="font-serif italic font-normal text-[#E5DFD3]">deliberation.</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9A958C]">
                Structured parliamentary sessions paired with unscheduled backroom crises and
                formal plenary voting.
              </p>
            </div>

            <TabsList
              aria-label="Conference days"
              className="flex flex-col items-stretch gap-2 border-0 bg-transparent p-0"
            >
              {SCHEDULE_DAYS.map((day) => (
                <TabsTrigger
                  key={day.id}
                  value={day.id}
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-transparent px-4 py-3.5 text-left text-[#8E8A81] hover:border-white/20 hover:text-[#D6CFC2] data-[state=active]:border-[#F4F1EA]/40 data-[state=active]:bg-[#0D0D0F] data-[state=active]:text-[#F4F1EA]"
                >
                  <span className="text-sm font-medium">{day.label}</span>
                  <span className="font-mono text-xs tabular-nums opacity-80">{day.date}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Right Day Agenda Timeline */}
          <div className="lg:col-span-8">
            {SCHEDULE_DAYS.map((day) => (
              <TabsContent key={day.id} value={day.id} className="mt-0">
                <Card>
                  <div className="border-b border-white/[0.08] px-6 py-5 sm:px-8 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono text-[#8E8A81] tabular-nums">{day.date}</p>
                      <h3 className="mt-1 text-lg font-medium text-[#F4F1EA]">{day.theme}</h3>
                    </div>
                  </div>

                  <div className="divide-y divide-white/[0.07]">
                    {day.items.map((item) => (
                      <div
                        key={`${day.id}-${item.time}`}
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
                          <p className="mt-1.5 text-sm leading-relaxed text-[#9A958C]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
}
