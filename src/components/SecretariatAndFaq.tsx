import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQS, SECRETARIAT } from '../data/munData';

export function SecretariatAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  return (
    <>
      {/* Secretariat Section */}
      <section
        id="secretariat"
        className="bg-[#030303] py-20 lg:py-28 border-b border-white/[0.08]"
      >
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E8A81] uppercase">
              03. The Secretariat
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#F4F1EA] text-balance">
              Led by seasoned chairs and{' '}
              <em className="font-serif italic font-normal text-[#E5DFD3]">policy fellows.</em>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {SECRETARIAT.map((member) => (
              <div
                key={member.name}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#080809] p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#101012] font-mono text-xs font-medium text-[#E5DFD3]">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-[#F4F1EA]">{member.name}</h3>
                      <p className="text-xs text-[#8E8A81]">{member.role}</p>
                    </div>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-[#A19D94]">
                    “{member.statement}”
                  </p>
                </div>

                <p className="mt-6 pt-4 border-t border-white/[0.07] text-xs text-[#757168]">
                  {member.affiliation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-[#030303] py-20 lg:py-28 border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8E8A81] uppercase">
                04. Protocol & Logistics
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#F4F1EA] text-balance">
                Essential delegate{' '}
                <em className="font-serif italic font-normal text-[#E5DFD3]">briefings.</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9A958C]">
                Clear answers regarding accreditation, written memorials, and rules of procedure.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/[0.09] border-t border-b border-white/[0.09]">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]/60"
                    >
                      <span className="text-base font-medium text-[#F4F1EA]">{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#8E8A81] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#F4F1EA]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8 text-sm leading-relaxed text-[#9A958C]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
