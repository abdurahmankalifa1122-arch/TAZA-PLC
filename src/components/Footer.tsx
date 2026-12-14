import { COMPANY_INFO, CONTACT_DETAILS } from '../data/companyData';
import tazaLogo from '../assets/official/taza-logo.png';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Manufacturing', href: '#manufacturing' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#F2F7FB] border-t-2 border-t-[#123B70] border-[#E3EAF1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#home');
              }}
              className="inline-flex items-center gap-2.5 bg-white border border-[#E3EAF1] rounded-xl px-3 py-2"
            >
              <img
                src={tazaLogo}
                alt="TAZA PLC official logo"
                width={38}
                height={39}
                className="h-8 w-auto object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <span className="font-['Manrope'] text-base font-extrabold tracking-tight text-[#123B70]">
                TAZA PLC
              </span>
            </a>

            <p className="text-sm text-[#64748B] leading-relaxed max-w-sm">
              {COMPANY_INFO.shortDescription}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-['Manrope'] text-sm font-bold text-[#123B70]">
              Navigation
            </h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="inline-block py-0.5 text-sm text-[#64748B] hover:text-[#123B70] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Summary */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-['Manrope'] text-sm font-bold text-[#123B70]">
              Corporate Contact
            </h3>
            <div className="space-y-2 text-sm text-[#64748B]">
              <p>
                <span className="font-medium text-[#172B42]">Phone: </span>
                {CONTACT_DETAILS.phoneDisplay ? (
                  <a
                    href={CONTACT_DETAILS.phoneHref ?? undefined}
                    className="hover:text-[#123B70] transition-colors tabular-nums"
                  >
                    {CONTACT_DETAILS.phoneDisplay}
                  </a>
                ) : (
                  <span className="italic">Verified phone pending</span>
                )}
              </p>
              <p>
                <span className="font-medium text-[#172B42]">Email: </span>
                {CONTACT_DETAILS.email ? (
                  <a
                    href={`mailto:${CONTACT_DETAILS.email}`}
                    className="hover:text-[#123B70] transition-colors break-all"
                  >
                    {CONTACT_DETAILS.email}
                  </a>
                ) : (
                  <span className="italic">Verified email pending</span>
                )}
              </p>
              <p>
                <span className="font-medium text-[#172B42]">Address: </span>
                {CONTACT_DETAILS.address ?? (
                  <span className="italic">Verified address pending</span>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 pt-6 border-t border-[#E3EAF1] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B]">
          <p>&copy; {currentYear} TAZA PLC. All rights reserved.</p>
          <p>Detergent Manufacturing &amp; Cleaning Solutions</p>
        </div>
      </div>
    </footer>
  );
}
