import { useState } from 'react';
import { Cog } from 'lucide-react';
import { MANUFACTURING_PILLARS } from '../data/companyData';
import fillingLineImg from '../assets/images/manufacturing_filling_line_1797222874447.jpg';
import qualityProcessImg from '../assets/images/manufacturing_quality_process_1797222874534.jpg';

export function ManufacturingSection() {
  const [fillingImgErr, setFillingImgErr] = useState(false);
  const [dispatchImgErr, setDispatchImgErr] = useState(false);

  return (
    <section
      id="manufacturing"
      className="bg-white border-t border-[#E3EAF1] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-[#1976B9]">
            Production &amp; Operations
          </p>
          <h2 className="font-['Manrope'] text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold leading-tight text-[#123B70]">
            Quality Behind Every Product
          </h2>
          <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
            Every product begins with disciplined preparation, clean production lines,
            and practical packaging built for dependable daily use.
          </p>
        </div>

        {/* Two Manufacturing Visuals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <figure className="rounded-2xl overflow-hidden border border-[#E3EAF1] bg-[#F2F7FB]/50 p-2 sm:p-2.5">
            {!fillingImgErr ? (
              <img
                src={fillingLineImg}
                alt="Automated liquid detergent filling and capping production line"
                loading="lazy"
                onError={() => setFillingImgErr(true)}
                className="w-full h-auto aspect-[4/3] object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full aspect-[4/3] rounded-xl bg-[#F2F7FB] flex items-center justify-center p-6">
                <Cog className="w-8 h-8 text-[#123B70]" aria-hidden="true" />
              </div>
            )}
            <figcaption className="px-2 pt-3 pb-1.5 text-sm text-[#64748B]">
              <span className="font-semibold text-[#123B70]">Bottling &amp; Sealing:</span>{' '}
              Clean-line liquid filling and secure closure across container formats.
            </figcaption>
          </figure>

          <figure className="rounded-2xl overflow-hidden border border-[#E3EAF1] bg-[#F2F7FB]/50 p-2 sm:p-2.5">
            {!dispatchImgErr ? (
              <img
                src={qualityProcessImg}
                alt="Clean detergent packaging and palletized warehouse dispatch staging area"
                loading="lazy"
                onError={() => setDispatchImgErr(true)}
                className="w-full h-auto aspect-[4/3] object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full aspect-[4/3] rounded-xl bg-[#F2F7FB] flex items-center justify-center p-6">
                <Cog className="w-8 h-8 text-[#123B70]" aria-hidden="true" />
              </div>
            )}
            <figcaption className="px-2 pt-3 pb-1.5 text-sm text-[#64748B]">
              <span className="font-semibold text-[#123B70]">Packaging &amp; Dispatch:</span>{' '}
              Organized carton preparation ready for reliable supply and distribution.
            </figcaption>
          </figure>
        </div>

        {/* 3-Step Process Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E3EAF1] border border-[#E3EAF1] rounded-2xl bg-[#F2F7FB]/40">
          {MANUFACTURING_PILLARS.map((pillar) => (
            <div key={pillar.step} className="p-6 sm:p-7 space-y-2.5">
              <p className="font-['Manrope'] text-sm font-bold text-[#19A9D6] tabular-nums">
                {pillar.step}.
              </p>
              <h3 className="font-['Manrope'] text-lg font-bold text-[#123B70]">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
