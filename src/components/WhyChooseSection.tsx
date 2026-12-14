import { ShieldCheck, CheckCircle2, Users, TrendingUp } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/companyData';

const ICONS = {
  quality: ShieldCheck,
  reliable: CheckCircle2,
  customer: Users,
  improvement: TrendingUp,
} as const;

export function WhyChooseSection() {
  return (
    <section
      id="why-taza"
      className="bg-[#F2F7FB] border-t border-[#E3EAF1] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10 lg:mb-12">
          <p className="text-sm font-semibold text-[#1976B9]">
            Our Core Principles
          </p>
          <h2 className="font-['Manrope'] text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold leading-tight text-[#123B70]">
            Why Choose TAZA PLC?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const IconComponent = ICONS[item.id as keyof typeof ICONS] || ShieldCheck;
            return (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-[#E3EAF1] p-6 space-y-4 transition-colors duration-200 hover:border-[#19A9D6]"
              >
                <div className="w-11 h-11 rounded-lg bg-[#F2F7FB] border border-[#E3EAF1] flex items-center justify-center text-[#123B70]">
                  <IconComponent className="w-5 h-5 text-[#1976B9]" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-['Manrope'] text-lg font-bold text-[#123B70]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
