import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FiCopy,
  FiCheck,
  FiX,
  FiMail,
  FiMapPin,
  FiArrowUpRight,
  FiPlus,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const inquiryOptions = [
  {
    title: "I'm a Brand",
    subtitle: 'Launch your next influencer campaign',
    href: 'https://forms.gle/4n6Fokv6zaYuiSik9',
    featured: true,
  },
  {
    title: "I'm a Creator",
    subtitle: 'Join our growing creator network',
    href: 'https://forms.gle/Zr5DsQnwhCDivK1m8',
    featured: false,
  },
  {
    title: "Let's Collaborate",
    subtitle: 'Partnerships and business opportunities',
    href: 'https://forms.gle/7E1kSLdcofJZ63zY6',
    featured: false,
  },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=25.614231267601676,85.12056024921601';

const Contact = () => {
  const [draftBrief, setDraftBrief] = useState('');
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('fox_draft_brief');
      if (saved) setDraftBrief(saved);
    } catch {
      // Ignore storage read errors
    }
    const handleBrief = (e) => {
      if (e.detail) setDraftBrief(e.detail);
    };
    window.addEventListener('fox:draft-brief', handleBrief);
    return () => window.removeEventListener('fox:draft-brief', handleBrief);
  }, []);

  const handleCopyBrief = () => {
    if (!draftBrief) return;
    navigator.clipboard
      ?.writeText(draftBrief)
      .then(() => {
        setCopiedBrief(true);
        setTimeout(() => setCopiedBrief(false), 2000);
      })
      .catch(() => {});
  };

  const clearBrief = () => {
    setDraftBrief('');
    try {
      sessionStorage.removeItem('fox_draft_brief');
    } catch {
      // Ignore
    }
  };

  const whatsappHref = draftBrief
    ? `https://wa.me/919060293631?text=${encodeURIComponent(draftBrief)}`
    : 'https://wa.me/919060293631?text=Hi!%20I%20would%20like%20to%20connect%20with%20The%20Hidden%20Fox%20Co.';

  return (
    <section
      id="contact"
      style={{
        background:
          'linear-gradient(180deg, #FFF3E2 0%, #FFE4C2 60%, #FFE6C6 100%)',
      }}
      className="text-[#240A03] py-14 sm:py-16 lg:py-20 relative overflow-hidden border-t border-[#240A03]/10"
    >
      {/* Subtle warm radial flame aura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(255,106,0,0.12),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(217,43,4,0.08),transparent_50%)] pointer-events-none"
      />

      <div className="max-w-[1160px] mx-auto px-6 relative z-10">
        {/* Main Two-Column One-Frame Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
          {/* LEFT COLUMN (6 cols): Editorial Headline + Compact Horizontal Founder Card */}
          <motion.div
            initial={{ opacity: 0.95, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-6"
          >
            <div>
              <span className="font-label text-[11px] text-[#D92B04] font-bold tracking-[0.2em] block mb-2.5">
                LET&apos;S CONNECT
              </span>
              <h2
                className="text-[34px] sm:text-[42px] lg:text-[46px] font-bold tracking-tight leading-[1.08] text-[#240A03]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Great things begin
                <span className="block italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] mt-0.5 pb-1">
                  with a conversation
                </span>
              </h2>
              <p className="text-[14px] text-[#5A2C1B] mt-2 leading-relaxed">
                Brands, creators, and ambitious ideas. Let&apos;s talk.
              </p>
            </div>

            {/* Compact Dark Espresso Horizontal Founder Card */}
            <div className="group/founder relative rounded-[24px] bg-gradient-to-br from-[#2B1206] via-[#220E05] to-[#160803] border border-[#FF6A00]/25 hover:border-[#FF6A00]/80 shadow-[0_20px_50px_rgba(36,10,3,0.18)] hover:shadow-[0_24px_60px_rgba(255,106,0,0.22)] transition-all duration-300 p-5 sm:p-6 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[1.5px] pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 8%, #FFB020 45%, #FF6A00 75%, transparent 92%)',
                }}
              />

              <div className="relative z-10 flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
                {/* Circular Framed Original Founder Photograph with Subtle Zoom */}
                <div className="relative flex-shrink-0 w-[132px] h-[132px] sm:w-[152px] sm:h-[152px] rounded-full p-1 bg-gradient-to-br from-[#FFB020]/55 via-[#FF6A00]/35 to-transparent shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#1A0904]">
                    <picture className="w-full h-full block">
                      <source srcSet="/contact_photo.webp" type="image/webp" />
                      <img
                        src="/contact_photo.jpg"
                        alt="Vivek Mehta, Founder of The Hidden Fox Co. Influencer Marketing Agency in Patna, Bihar"
                        width="560"
                        height="578"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover/founder:scale-105"
                      />
                    </picture>
                  </div>
                </div>

                {/* Founder Copy Right Side */}
                <div className="text-center sm:text-left space-y-2 flex-1">
                  <span className="font-label text-[10px] text-[#FF8547] font-bold tracking-[0.18em] block">
                    MEET OUR FOUNDER
                  </span>
                  <h3
                    className="text-[22px] sm:text-[24px] font-bold text-white leading-[1.2]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    The person
                    <span className="block">behind the fox.</span>
                  </h3>
                  <p className="text-[12px] text-[#C8B2A4]">
                    Patna, Bihar ·{' '}
                    <a
                      href="tel:+919060293631"
                      className="hover:text-[#FFB020] transition-colors"
                    >
                      +91 90602 93631
                    </a>
                  </p>
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSc9317o3ZpQz6hJL_X4JqXTrUVo4i2CVmXO3HLh066cxiu-QA/viewform"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#E8D7CC] hover:text-[#FFB020] transition-colors duration-300 pt-0.5 group/link"
                  >
                    <span>Connect with us</span>
                    <FiArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>

              <div className="relative z-10 mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-label tracking-[0.18em] text-[#B89B8B]">
                <span>THE HIDDEN FOX CO.</span>
                <span>FOUNDER &amp; AGENCY</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN (6 cols): Compact "How can we help you?" Panel */}
          <motion.div
            initial={{ opacity: 0.95, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="w-full relative overflow-hidden bg-white/95 border border-[#240A03]/10 rounded-[26px] p-6 sm:p-7 shadow-[0_20px_55px_rgba(36,10,3,0.08)] flex flex-col justify-between gap-4">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 8%, #FF6A00 50%, transparent 92%)',
                }}
              />

              <div>
                <h3 className="text-[22px] sm:text-[24px] font-bold text-[#240A03] tracking-tight">
                  How can we help you?
                </h3>
                <p className="text-[13px] text-[#5A2C1B] mt-1">
                  Choose the opportunity that fits you.
                </p>
              </div>

              {/* Pre-filled Brief from Creator Squad / ROI Calculator */}
              {draftBrief && (
                <div className="bg-[#FFF3E2] border border-[#FF6A00]/40 rounded-xl p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[9px] text-[#D92B04] font-bold tracking-wider uppercase">
                      Drafted Campaign Brief
                    </span>
                    <button
                      type="button"
                      onClick={clearBrief}
                      aria-label="Clear drafted brief"
                      className="text-[#7A3E24] hover:text-[#240A03] transition-colors"
                    >
                      <FiX size={13} />
                    </button>
                  </div>
                  <p className="text-[11.5px] text-[#240A03] leading-snug break-words">
                    {draftBrief}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-1 text-[10.5px] font-semibold bg-white hover:bg-[#FFF5E8] text-[#240A03] border border-[#240A03]/12 px-2.5 py-1 rounded-md transition-colors"
                    >
                      {copiedBrief ? (
                        <FiCheck size={11} className="text-emerald-600" />
                      ) : (
                        <FiCopy size={11} />
                      )}
                      <span>{copiedBrief ? 'Copied' : 'Copy'}</span>
                    </button>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10.5px] font-semibold bg-[#25d366]/15 hover:bg-[#25d366]/25 text-emerald-700 px-2.5 py-1 rounded-md transition-colors"
                    >
                      WhatsApp →
                    </a>
                  </div>
                </div>
              )}

              {/* Three Interactive Cards */}
              <div className="flex flex-col gap-3">
                {inquiryOptions.map((option, idx) => (
                  <motion.a
                    key={option.title}
                    href={option.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0.95, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.45,
                      delay: 0.08 + idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`group/card flex items-center justify-between gap-4 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 border transition-all duration-300 ease-out hover:-translate-y-[5px] ${
                      option.featured
                        ? 'bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] text-white border-[#FF6A00] shadow-[0_10px_26px_rgba(217,43,4,0.28)] hover:shadow-[0_16px_34px_rgba(255,106,0,0.42)] hover:border-[#FFB020]'
                        : 'bg-[#FFF8F0] hover:bg-white text-[#240A03] border-[#240A03]/10 hover:border-[#FF6A00]/75 hover:shadow-[0_12px_28px_rgba(255,106,0,0.16)]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover/card:scale-105 ${
                          option.featured
                            ? 'bg-white/20 text-white'
                            : 'bg-[#FF6A00]/14 text-[#D92B04]'
                        }`}
                      >
                        <FiPlus size={16} />
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-[15.5px] sm:text-[16px] font-bold tracking-tight leading-tight">
                          {option.title}
                        </h4>
                        <p
                          className={`text-[12px] mt-0.5 truncate ${
                            option.featured ? 'text-white/90' : 'text-[#5A2C1B]'
                          }`}
                        >
                          {option.subtitle}
                        </p>
                      </div>
                    </div>

                    <FiArrowUpRight
                      size={18}
                      className={`flex-shrink-0 transition-transform duration-300 group-hover/card:translate-x-1 group-hover/card:-translate-y-0.5 ${
                        option.featured
                          ? 'text-white'
                          : 'text-[#D92B04]'
                      }`}
                    />
                  </motion.a>
                ))}
              </div>

              <p className="text-[12px] text-[#7A3E24] pt-0.5">
                Select an option to get started.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Compact Single-Row Bottom Contact Bar */}
        <motion.div
          initial={{ opacity: 0.95, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-7 rounded-2xl bg-white/95 backdrop-blur-md border border-[#240A03]/10 shadow-[0_12px_32px_rgba(36,10,3,0.07)] px-4 py-3 sm:px-6 sm:py-3.5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:divide-x sm:divide-[#240A03]/10">
            {/* Email */}
            <a
              href="mailto:partnerships@thehiddenfoxco.com"
              className="group/bar flex items-center gap-3 sm:pr-4 py-1 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="w-9 h-9 rounded-xl bg-[#FFF3E2] border border-[#FF6A00]/20 text-[#D92B04] flex items-center justify-center flex-shrink-0 group-hover/bar:border-[#FF6A00] transition-colors">
                <FiMail size={16} />
              </span>
              <div className="min-w-0">
                <span className="text-[13px] font-bold text-[#240A03] block leading-tight">
                  Email Us
                </span>
                <span className="inline-flex items-center gap-1 text-[11.5px] text-[#5A2C1B] group-hover/bar:text-[#D92B04] truncate transition-colors">
                  <span className="truncate">partnerships@thehiddenfoxco.com</span>
                  <FiArrowUpRight
                    size={12}
                    className="flex-shrink-0 transition-transform duration-300 group-hover/bar:translate-x-0.5 group-hover/bar:-translate-y-0.5"
                  />
                </span>
              </div>
            </a>

            {/* Google Maps */}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/bar flex items-center gap-3 sm:px-5 py-1 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="w-9 h-9 rounded-xl bg-[#FFF3E2] border border-[#FF6A00]/20 text-[#D92B04] flex items-center justify-center flex-shrink-0 group-hover/bar:border-[#FF6A00] transition-colors">
                <FiMapPin size={16} />
              </span>
              <div className="min-w-0">
                <span className="text-[13px] font-bold text-[#240A03] block leading-tight">
                  Patna, Bihar Office
                </span>
                <span className="inline-flex items-center gap-1 text-[11.5px] text-[#5A2C1B] group-hover/bar:text-[#D92B04] transition-colors">
                  <span>Open in Google Maps</span>
                  <FiArrowUpRight
                    size={12}
                    className="flex-shrink-0 transition-transform duration-300 group-hover/bar:translate-x-0.5 group-hover/bar:-translate-y-0.5"
                  />
                </span>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group/bar flex items-center gap-3 sm:pl-5 py-1 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="w-9 h-9 rounded-xl bg-[#25d366]/15 border border-[#25d366]/30 text-emerald-700 flex items-center justify-center flex-shrink-0 group-hover/bar:border-[#25d366] transition-colors">
                <FaWhatsapp size={17} />
              </span>
              <div className="min-w-0">
                <span className="text-[13px] font-bold text-[#240A03] block leading-tight">
                  WhatsApp
                </span>
                <span className="inline-flex items-center gap-1 text-[11.5px] text-[#5A2C1B] group-hover/bar:text-emerald-700 transition-colors">
                  <span>Start a conversation</span>
                  <FiArrowUpRight
                    size={12}
                    className="flex-shrink-0 transition-transform duration-300 group-hover/bar:translate-x-0.5 group-hover/bar:-translate-y-0.5"
                  />
                </span>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
