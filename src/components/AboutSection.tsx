import { useState } from 'react';
import { Factory } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import aboutFacilityImg from '../assets/images/about_taza_facility_1797222873278.jpg';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-white border-t border-[#E3EAF1] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Facility Image */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden border border-[#E3EAF1] bg-[#F2F7FB] p-2 sm:p-2.5">
              {!imgError ? (
                <img
                  src={aboutFacilityImg}
                  alt="Modern detergent manufacturing interior with stainless steel mixing tanks"
                  onError={() => setImgError(true)}
                  loading="lazy"
                  className="w-full h-auto aspect-[4/3] object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full aspect-[4/3] rounded-xl bg-gradient-to-br from-[#F2F7FB] to-[#E3EAF1] flex flex-col items-center justify-center p-6 text-center">
                  <Factory className="w-10 h-10 text-[#123B70] mb-3" aria-hidden="true" />
                  <p className="font-['Manrope'] font-bold text-[#123B70]">
                    Modern Manufacturing Operations
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Company Introduction & Verified / Placeholder Facts */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#1976B9]">
                Company Overview
              </p>
              <h2 className="font-['Manrope'] text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold leading-tight text-[#123B70]">
                About TAZA PLC
              </h2>
              <p className="text-lg font-medium text-[#172B42] leading-snug">
                Driven by quality, consistency, and a commitment to better cleaning solutions.
              </p>
            </div>

            <p className="text-base leading-relaxed text-[#64748B]">
              TAZA PLC is focused on manufacturing dependable detergent and cleaning
              products designed for everyday household hygiene and commercial reliability.
              Our operations prioritize consistent product preparation, durable packaging,
              and steady responsiveness to the communities and partners we serve.
            </p>

            {/* Structured Corporate Profile Table with Explicit Editable Placeholders */}
            <div className="rounded-xl border border-[#E3EAF1] bg-[#F2F7FB]/50 divide-y divide-[#E3EAF1]">
              {COMPANY_INFO.aboutFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4"
                >
                  <span className="text-xs font-semibold text-[#123B70] shrink-0">
                    {fact.label}
                  </span>
                  <span
                    className={`text-sm sm:text-right ${
                      fact.isPlaceholder
                        ? 'text-[#64748B] italic'
                        : 'text-[#172B42] font-medium'
                    }`}
                  >
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
