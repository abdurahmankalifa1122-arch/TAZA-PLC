import { useState, useEffect, type FormEvent } from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { CONTACT_DETAILS, PRODUCTS } from '../data/companyData';

interface ContactSectionProps {
  selectedProduct: string;
}

export function ContactSection({ selectedProduct }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [topic, setTopic] = useState(selectedProduct || 'General Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setTopic(selectedProduct);
      setSubmitted(false);
    }
  }, [selectedProduct]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const trimmedContact = contactInfo.trim();
    if (!trimmedContact) {
      nextErrors.contactInfo = 'Please provide an email address or phone number.';
    } else {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
      const isPhone = /^[+\d\s()-]{7,20}$/.test(trimmedContact);
      if (!isEmail && !isPhone) {
        nextErrors.contactInfo = 'Enter a valid email address or phone number.';
      }
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const formattedSummary = `TAZA PLC Inquiry\nName: ${name.trim()}\nContact: ${contactInfo.trim()}\nTopic: ${topic}\nMessage: ${message.trim()}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setName('');
    setContactInfo('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
    setCopied(false);
  };

  const whatsappUrl = CONTACT_DETAILS.whatsappNumberRaw
    ? `https://wa.me/${CONTACT_DETAILS.whatsappNumberRaw}?text=${encodeURIComponent(
        `Hello TAZA PLC, I would like to inquire about ${topic}.`
      )}`
    : null;

  return (
    <section
      id="contact"
      className="bg-white border-t border-[#E3EAF1] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading + Verified Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#1976B9]">
                Contact TAZA PLC
              </p>
              <h2 className="font-['Manrope'] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-[#123B70]">
                Let&apos;s Connect.
              </h2>
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
                Have a question or interested in our products? Our team is ready to assist.
              </p>
            </div>

            {/* Contact Channels List */}
            <div className="rounded-2xl border border-[#E3EAF1] bg-[#F2F7FB]/40 divide-y divide-[#E3EAF1]">
              {/* Phone */}
              <div className="p-4 sm:p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-white border border-[#E3EAF1] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#123B70]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#123B70]">Phone</p>
                    {CONTACT_DETAILS.phoneDisplay ? (
                      <p className="text-sm font-medium text-[#172B42] mt-0.5 tabular-nums">
                        {CONTACT_DETAILS.phoneDisplay}
                      </p>
                    ) : (
                      <p className="text-sm text-[#64748B] italic mt-0.5">
                        [Editable Placeholder: Verified phone pending]
                      </p>
                    )}
                  </div>
                </div>
                {CONTACT_DETAILS.phoneHref && (
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="inline-flex items-center justify-center min-h-[38px] px-3.5 py-1.5 text-xs font-semibold text-white bg-[#123B70] hover:bg-[#1976B9] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Call Now
                  </a>
                )}
              </div>

              {/* WhatsApp */}
              <div className="p-4 sm:p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-white border border-[#E3EAF1] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4 text-[#42B883]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#123B70]">WhatsApp</p>
                    {CONTACT_DETAILS.whatsappDisplay ? (
                      <p className="text-sm font-medium text-[#172B42] mt-0.5 tabular-nums">
                        {CONTACT_DETAILS.whatsappDisplay}
                      </p>
                    ) : (
                      <p className="text-sm text-[#64748B] italic mt-0.5">
                        [Editable Placeholder: Verified WhatsApp pending]
                      </p>
                    )}
                  </div>
                </div>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-[38px] px-3.5 py-1.5 text-xs font-semibold text-white bg-[#42B883] hover:bg-[#369e6f] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Message
                  </a>
                )}
              </div>

              {/* Email */}
              <div className="p-4 sm:p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-white border border-[#E3EAF1] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#1976B9]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#123B70]">Email</p>
                    {CONTACT_DETAILS.email ? (
                      <a
                        href={`mailto:${CONTACT_DETAILS.email}`}
                        className="text-sm font-medium text-[#1976B9] hover:underline mt-0.5 block break-all"
                      >
                        {CONTACT_DETAILS.email}
                      </a>
                    ) : (
                      <p className="text-sm text-[#64748B] italic mt-0.5">
                        [Editable Placeholder: Verified email pending]
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Physical Address */}
              <div className="p-4 sm:p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white border border-[#E3EAF1] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#123B70]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#123B70]">Physical Address</p>
                  {CONTACT_DETAILS.address ? (
                    <p className="text-sm text-[#172B42] mt-0.5 leading-relaxed">
                      {CONTACT_DETAILS.address}
                    </p>
                  ) : (
                    <p className="text-sm text-[#64748B] italic mt-0.5">
                      [Editable Placeholder: Verified factory &amp; office address pending]
                    </p>
                  )}
                </div>
              </div>
            </div>

            {CONTACT_DETAILS.socialLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {CONTACT_DETAILS.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#123B70] bg-[#F2F7FB] border border-[#E3EAF1] hover:border-[#19A9D6] rounded-lg transition-colors"
                  >
                    <span>{social.label}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Interactive Product & Trade Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E3EAF1] bg-white p-6 sm:p-8 shadow-[0_12px_36px_rgba(18,59,112,0.05)]">
              {submitted ? (
                <div className="space-y-5 py-4">
                  <div className="w-12 h-12 rounded-xl bg-[#42B883]/15 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-[#42B883]" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-['Manrope'] text-xl font-bold text-[#123B70]">
                      Inquiry Prepared
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">
                      Thank you, <span className="font-medium text-[#172B42]">{name}</span>.
                      Your inquiry regarding <span className="font-medium text-[#172B42]">{topic}</span> is ready below.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E3EAF1] bg-[#F2F7FB]/60 p-4 text-xs sm:text-sm text-[#172B42] whitespace-pre-line leading-relaxed">
                    {formattedSummary}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#123B70] hover:bg-[#1976B9] rounded-lg transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#42B883]" aria-hidden="true" />
                          <span>Copied Summary</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Inquiry Summary</span>
                        </>
                      )}
                    </button>

                    {CONTACT_DETAILS.email && (
                      <a
                        href={`mailto:${CONTACT_DETAILS.email}?subject=${encodeURIComponent(
                          `Inquiry: ${topic}`
                        )}&body=${encodeURIComponent(formattedSummary)}`}
                        className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#123B70] bg-[#F2F7FB] border border-[#E3EAF1] hover:border-[#19A9D6] rounded-lg transition-colors"
                      >
                        Open in Email App
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#64748B] hover:text-[#123B70] transition-colors cursor-pointer"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-['Manrope'] text-xl font-bold text-[#123B70]">
                      Send an Inquiry
                    </h3>
                    <p className="text-sm text-[#64748B]">
                      Share your product interest, wholesale needs, or general question.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-[#123B70]"
                      >
                        Full Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                        }}
                        placeholder="Your full name"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#172B42] bg-white border rounded-lg transition-colors focus:outline-none focus:border-[#19A9D6] ${
                          errors.name ? 'border-red-500' : 'border-[#E3EAF1]'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-600" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="inquiry-contact"
                        className="block text-xs font-semibold text-[#123B70]"
                      >
                        Email or Phone Number
                      </label>
                      <input
                        id="inquiry-contact"
                        type="text"
                        value={contactInfo}
                        onChange={(e) => {
                          setContactInfo(e.target.value);
                          if (errors.contactInfo)
                            setErrors((prev) => ({ ...prev, contactInfo: '' }));
                        }}
                        placeholder="name@company.com or phone"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#172B42] bg-white border rounded-lg transition-colors focus:outline-none focus:border-[#19A9D6] ${
                          errors.contactInfo ? 'border-red-500' : 'border-[#E3EAF1]'
                        }`}
                      />
                      {errors.contactInfo && (
                        <p className="text-xs text-red-600" role="alert">
                          {errors.contactInfo}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="inquiry-topic"
                      className="block text-xs font-semibold text-[#123B70]"
                    >
                      Product or Inquiry Topic
                    </label>
                    <select
                      id="inquiry-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#172B42] bg-white border border-[#E3EAF1] rounded-lg transition-colors focus:outline-none focus:border-[#19A9D6]"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Wholesale & Distribution">Wholesale &amp; Distribution</option>
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold text-[#123B70]"
                    >
                      Message
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                      }}
                      placeholder="Tell us what products or quantities you are interested in..."
                      className={`w-full px-3.5 py-2.5 text-sm text-[#172B42] bg-white border rounded-lg transition-colors focus:outline-none focus:border-[#19A9D6] resize-y ${
                        errors.message ? 'border-red-500' : 'border-[#E3EAF1]'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-7 py-3 text-sm font-semibold text-white bg-[#123B70] hover:bg-[#1976B9] rounded-lg transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19A9D6]"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
