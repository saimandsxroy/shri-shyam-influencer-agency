import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCopy, FiCheck, FiX } from 'react-icons/fi';
import Tilt3DCard, { DepthLayer } from '../components/Tilt3DCard';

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
    navigator.clipboard?.writeText(draftBrief).then(() => {
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2000);
    }).catch(() => {});
  };

  const clearBrief = () => {
    setDraftBrief('');
    try {
      sessionStorage.removeItem('fox_draft_brief');
    } catch {
      // Ignore
    }
  };

  return (
    <section id="contact" className="bg-[#0f1634] text-white py-20 lg:py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(80,78,216,0.12),transparent_50%)] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">

        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[36px] sm:text-[44px] lg:text-[48px] font-bold tracking-tight text-white"
          >
            Contact The Hidden Fox Co.
          </motion.h2>
        </div>

        {/* Original 3-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* COLUMN 1: Contact Info Boxes (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 flex flex-col"
          >
            {/* Box 1: India */}
            <Tilt3DCard
              maxTilt={5}
              sheenColor="rgba(255, 194, 1, 0.12)"
              className="relative bg-gradient-to-b from-[#151d40] to-[#091337] border border-white/[0.08] rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)] flex flex-col text-left h-full"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[1.5px] z-20 pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent 8%, #ffc201 50%, transparent 92%)' }}
              />
              {/* Photo */}
              <div className="relative w-full h-[340px] overflow-hidden flex-shrink-0">
                <img
                  src="/contact_photo.jpg"
                  alt="The Hidden Fox Co. Founder"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
                {/* Gradient overlay fading into card */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#091337]" />
              </div>
              {/* Text Content */}
              <DepthLayer depth={16} className="p-6 flex flex-col justify-between flex-1">
                {/* Founder Info */}
                <div>
                  <h4 className="text-[11px] text-[#ffc201] font-bold tracking-wider uppercase mb-3">Founder</h4>
                  <ul className="space-y-2.5 text-[13px] text-gray-300 leading-relaxed list-none pl-0">
                    <li className="flex items-start gap-2">
                      <span className="text-[#de0d40] mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#de0d40]" />
                      <span>Founded and scaled an influencer marketing agency.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#de0d40] mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#de0d40]" />
                      <span>Built a growing network of creators across All over world.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#de0d40] mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#de0d40]" />
                      <span>Managed creator onboarding and collaboration opportunities.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#de0d40] mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#de0d40]" />
                      <span>Supported brands with influencer discovery and campaign execution.</span>
                    </li>
                  </ul>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-white/10 my-6" />

                {/* Agency & Address Info */}
                <div>
                  <h3 className="text-[15px] font-bold text-white tracking-tight uppercase">THE HIDDEN FOX CO.</h3>
                  <span className="text-[12px] text-gray-400 font-medium block mt-1 mb-4">Content Creator &amp; Founder</span>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[16px] flex-shrink-0">📍</span>
                      <span className="text-[13px] text-gray-300">Patna, Bihar, India</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[16px] flex-shrink-0">📞</span>
                      <a href="tel:+919060293631" className="text-[13px] text-white hover:text-[#de0d40] transition-colors">
                        +91 90602 93631
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[16px] flex-shrink-0">✉️</span>
                      <a href="mailto:partnerships@thehiddenfoxco.com" className="text-[13px] text-gray-300 hover:text-white transition-colors">
                        partnerships@thehiddenfoxco.com
                      </a>
                    </div>
                  </div>
                </div>
              </DepthLayer>
            </Tilt3DCard>
          </motion.div>

          {/* COLUMN 2: Form Links (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-4"
          >
            <div className="relative overflow-hidden bg-gradient-to-b from-[#151d40] to-[#091337] border border-white/[0.08] rounded-2xl p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] flex flex-col gap-5 text-left">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[1.5px] pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent 8%, #de0d40 50%, transparent 92%)' }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-24 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 65% 80% at 50% 0%, rgba(222, 13, 64, 0.14), transparent 75%)' }}
              />
              {/* Header */}
              <div>
                <h3 className="text-[18px] font-bold text-white tracking-tight">Get In Touch</h3>
                <p className="text-[13px] text-gray-400 mt-1.5 leading-relaxed">Choose the right form below to connect with us. Each link opens a dedicated Google Form tailored for you.</p>
              </div>

              {/* Pre-filled Brief from Creator Squad / ROI Calculator */}
              {draftBrief && (
                <div className="bg-[#504ed8]/15 border border-[#504ed8]/40 rounded-xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[9px] text-[#ffc201] font-bold tracking-wider uppercase">
                      Your Drafted Campaign Brief
                    </span>
                    <button
                      type="button"
                      onClick={clearBrief}
                      aria-label="Clear drafted brief"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <FiX size={14} />
                    </button>
                  </div>
                  <p className="text-[12px] text-gray-200 leading-relaxed break-words">{draftBrief}</p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition-colors"
                    >
                      {copiedBrief ? <FiCheck size={12} className="text-green-400" /> : <FiCopy size={12} />}
                      <span>{copiedBrief ? 'Copied' : 'Copy Brief'}</span>
                    </button>
                    <a
                      href={`https://wa.me/919060293631?text=${encodeURIComponent(draftBrief)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#25d366]/20 hover:bg-[#25d366]/30 text-[#4ade80] px-3 py-1.5 rounded-lg transition-colors"
                    >
                      WhatsApp →
                    </a>
                  </div>
                </div>
              )}

              {/* Form Links */}
              <div className="flex flex-col gap-3">
                <a
                  href="https://forms.gle/4n6Fokv6zaYuiSik9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-[#de0d40] hover:bg-[#ff2a5f] text-white rounded-xl px-5 py-4 transition-all duration-300 group shadow-lg shadow-[#de0d40]/20"
                >
                  <div>
                    <p className="text-[13px] font-bold">Brand Campaign Form</p>
                    <p className="text-[11px] text-white/70 mt-0.5">For brands looking to run influencer campaigns</p>
                  </div>
                  <span className="text-[18px] group-hover:translate-x-1 transition-transform duration-200">↗</span>
                </a>

                <a
                  href="https://forms.gle/Zr5DsQnwhCDivK1m8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl px-5 py-4 transition-all duration-300 group"
                >
                  <div>
                    <p className="text-[13px] font-bold">Creator Collaboration Form</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">For creators wanting to join our network</p>
                  </div>
                  <span className="text-[18px] group-hover:translate-x-1 transition-transform duration-200">↗</span>
                </a>

                <a
                  href="https://forms.gle/7E1kSLdcofJZ63zY6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl px-5 py-4 transition-all duration-300 group"
                >
                  <div>
                    <p className="text-[13px] font-bold">Work With Us</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">Partnerships, collaborations &amp; opportunities</p>
                  </div>
                  <span className="text-[18px] group-hover:translate-x-1 transition-transform duration-200">↗</span>
                </a>
              </div>

              {/* Why Choose section */}
              <div className="border-t border-white/10 pt-5">
                <p className="text-[11px] text-[#ffc201] font-bold tracking-wider uppercase mb-3">Why Choose The Hidden Fox Co.?</p>
                <ul className="space-y-2">
                  {[
                    'Trusted Creator Network',
                    'End-to-End Campaign Management',
                    'Brand & Creator Partnerships',
                    'Performance-Driven Marketing',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="flex-shrink-0 w-4 h-4 rounded-full bg-[#de0d40]/15 flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-[#de0d40]" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
                        </svg>
                      </span>
                      <span className="text-[12px] text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* COLUMN 3: Map (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-4"
          >
            <div className="w-full h-full min-h-[400px] lg:min-h-full rounded-2xl overflow-hidden border border-white/[0.08] shadow-[0_24px_60px_rgba(0,0,0,0.45)] relative">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[1.5px] z-20 pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent 8%, #38bdf8 50%, transparent 92%)' }}
              />
              <iframe
                title="The Hidden Fox Co. Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14390.875704386766!2d85.12056024921601!3d25.614231267601676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f29937c52d4f05%3A0x83c1c04d0c173f40!2sPatna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px', height: '100%' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
