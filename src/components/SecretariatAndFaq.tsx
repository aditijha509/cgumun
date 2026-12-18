import { FAQS, SECRETARIAT } from '../data/munData';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';

export function SecretariatAndFaq() {
  const [leadMember, ...otherMembers] = SECRETARIAT;

  return (
    <>
      {/* Secretariat Section */}
      <section
        id="secretariat"
        className="bg-[#030303] py-20 lg:py-28 border-b border-white/[0.08]"
      >
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#F4F1EA] text-balance">
              Led by seasoned chairs and{' '}
              <em className="font-serif italic font-normal text-[#E5DFD3]">policy fellows.</em>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {leadMember && (
              <Card className="flex flex-col justify-between lg:col-span-5">
                <CardHeader className="pb-0">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#101012] font-mono text-xs font-medium text-[#E5DFD3]">
                      {leadMember.initials}
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-[#F4F1EA]">{leadMember.name}</h3>
                      <p className="text-xs text-[#8E8A81]">{leadMember.role}</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-8">
                  <p className="text-base leading-relaxed text-[#D6CFC2]">
                    “{leadMember.statement}”
                  </p>
                </CardContent>

                <CardFooter className="pt-4 border-t border-white/[0.07]">
                  <p className="text-xs text-[#757168]">{leadMember.affiliation}</p>
                </CardFooter>
              </Card>
            )}

            <Card className="lg:col-span-7 divide-y divide-white/[0.08]">
              {otherMembers.map((member) => (
                <div key={member.name} className="p-6 sm:p-8 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#101012] font-mono text-xs font-medium text-[#E5DFD3]">
                        {member.initials}
                      </div>
                      <div>
                        <h3 className="text-base font-medium text-[#F4F1EA]">{member.name}</h3>
                        <p className="text-xs text-[#8E8A81]">{member.role}</p>
                      </div>
                    </div>
                    <p className="text-xs text-[#757168]">{member.affiliation}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#A19D94]">“{member.statement}”</p>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-[#030303] py-20 lg:py-28 border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#F4F1EA] text-balance">
                Essential delegate{' '}
                <em className="font-serif italic font-normal text-[#E5DFD3]">briefings.</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9A958C]">
                Clear answers regarding accreditation, written memorials, and rules of procedure.
              </p>
            </div>

            <div className="lg:col-span-8">
              <Accordion
                type="single"
                collapsible
                defaultValue={FAQS[0].id}
                className="border-t border-white/[0.09]"
              >
                {FAQS.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
