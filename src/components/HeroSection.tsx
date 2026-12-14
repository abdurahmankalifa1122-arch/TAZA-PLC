import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import tazaHeroImage from '../assets/official/taza-hero.png';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F2F7FB] via-[#F7FAFD] to-white"
    >
      {/* Subtle architectural background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[480px] h-[480px] rounded-full bg-[#19A9D6]/[0.06] blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Supporting Copy, CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-semibold tracking-wide text-[#1976B9]">
              TAZA PLC · Detergent Manufacturing
            </p>

            <h1 className="font-['Manrope'] text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.12] tracking-tight text-[#123B70]">
              Everyday Cleanliness. Quality You Can Trust.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#64748B] max-w-xl">
              Discover quality cleaning solutions from TAZA PLC, committed to
              delivering reliable detergent products.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('#products')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#123B70] hover:bg-[#1976B9] rounded-lg transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19A9D6]"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-[#123B70] bg-white border border-[#E3EAF1] hover:border-[#19A9D6] hover:bg-[#F2F7FB]/60 rounded-lg transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19A9D6]"
              >
                Contact Our Team
              </button>
            </div>

            {/* Clean unboxed trust attributes */}
            <div className="pt-6 border-t border-[#E3EAF1] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#42B883] shrink-0" aria-hidden="true" />
                <span>Household &amp; Bulk Packaging</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#42B883] shrink-0" aria-hidden="true" />
                <span>Consistent Quality Focus</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#42B883] shrink-0" aria-hidden="true" />
                <span>Modern Production</span>
              </span>
            </div>
          </div>

          {/* Right Column: Official Supplied TAZA PLC Main Visual */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[560px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 rounded-3xl border border-[#19A9D6]/20 bg-[#F2F7FB]/60 -z-10"
              />
              <div className="rounded-2xl overflow-hidden bg-white border border-[#E3EAF1] shadow-[0_16px_44px_rgba(18,59,112,0.08)] p-2 sm:p-3">
                {!imgError ? (
                  <img
                    src={tazaHeroImage}
                    alt="Official TAZA PLC detergent and cleaning product range including TAZA Berekina, Dish Wash, Laundry Gel, Window Cleaner, Hand Wash, and Disinfectant"
                    width={1229}
                    height={1280}
                    onError={() => setImgError(true)}
                    className="w-full h-auto aspect-[1229/1280] object-contain rounded-xl bg-white"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full aspect-[1229/1280] rounded-xl bg-gradient-to-br from-[#F2F7FB] to-[#E3EAF1] flex flex-col items-center justify-center p-8 text-center">
                    <p className="font-['Manrope'] text-xl font-bold text-[#123B70]">
                      TAZA PLC Product Lineup
                    </p>
                    <p className="text-sm text-[#64748B] mt-2">
                      Household and commercial detergent solutions
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
