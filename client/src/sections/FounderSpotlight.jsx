import { motion } from 'framer-motion';
import { FiUsers, FiTrendingUp } from 'react-icons/fi';
import { FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';
import Tilt3DCard, { DepthLayer } from '../components/Tilt3DCard';

const founderHighlights = [
  'Founded and scaled an influencer marketing agency.',
  'Built a growing network of creators across All over world.',
  'Managed creator onboarding and collaboration opportunities.',
  'Supported brands with influencer discovery and campaign execution.',
];

const FounderSpotlight = () => {
  return (
    <section
      id="founder"
      className="relative min-h-screen bg-[#0b1026] text-white overflow-hidden flex items-center"
    >
      {/* Full-bleed Ambient Radial Glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 18% 22%, rgba(80, 78, 216, 0.24), transparent 45%), radial-gradient(circle at 73% 48%, rgba(139, 92, 246, 0.18), transparent 50%), radial-gradient(circle at 30% 85%, rgba(222, 13, 64, 0.12), transparent 50%)',
        }}
      />

      <div className="max-w-[1300px] w-full mx-auto px-6 pt-28 pb-16 lg:pt-32 lg:pb-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* LEFT: Founder Bio, Agency Identity & Direct Contact */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-7 relative z-10"
          >
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-md backdrop-blur-sm">
              <img src="/image%20copy.png" alt="The Hidden Fox Co." className="w-5 h-5 rounded-sm object-contain" />
              <span className="font-label text-[11px] text-[#ffc201] font-bold tracking-[0.18em] uppercase">
                THE HIDDEN FOX CO. · FOUNDER
              </span>
            </div>

            {/* Large Full-Page Headline */}
            <div>
              <h2 className="text-[42px] sm:text-[56px] lg:text-[64px] font-bold tracking-tight leading-[1.06] text-white">
                Content Creator &amp;{' '}
                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#ffc201] via-[#ff6b8b] to-[#de0d40]">
                  Founder.
                  <span className="absolute left-0 -bottom-1.5 w-full h-[3.5px] rounded-full bg-gradient-to-r from-[#ffc201] to-[#de0d40]" />
                </span>
              </h2>
            </div>

            {/* Founder Bullets */}
            <ul className="space-y-3.5 text-[15px] sm:text-[16px] text-gray-300 leading-relaxed list-none pl-0 max-w-[540px]">
              {founderHighlights.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 flex-shrink-0 w-2 h-2 rounded-full bg-[#de0d40] shadow-[0_0_10px_rgba(222,13,64,0.85)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Direct Info Pills */}
            <div className="flex flex-wrap gap-3 pt-1">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[13px] text-gray-200">
                <span>📍</span> Patna, Bihar, India
              </span>
              <a
                href="tel:+919060293631"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[13px] text-white hover:border-[#ffc201]/50 transition-colors"
              >
                <span>📞</span> +91 90602 93631
              </a>
              <a
                href="mailto:partnerships@thehiddenfoxco.com"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[13px] text-gray-200 hover:text-white hover:border-[#504ed8]/60 transition-colors"
              >
                <span>✉️</span> partnerships@thehiddenfoxco.com
              </a>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://forms.gle/4n6Fokv6zaYuiSik9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#de0d40] to-[#ff2a5f] hover:shadow-[0_12px_32px_rgba(222,13,64,0.45)] text-white text-[14px] font-semibold px-7 py-4 rounded-xl transition-all duration-300"
              >
                <span>Start a Campaign</span>
                <span>→</span>
              </a>
              <a
                href="#campaigns"
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white text-[14px] font-semibold px-6 py-4 rounded-xl transition-all duration-300"
              >
                <span>▶ See Results</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT: 3D Arched Portrait + External Floating 3D Glass Badges */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex justify-center items-center py-4 lg:py-0"
          >
            <div className="relative w-full max-w-[460px] sm:max-w-[540px] mx-auto">
              <Tilt3DCard
                maxTilt={7}
                perspective={1100}
                scaleOnHover={1.012}
                glare={false}
                className="relative flex justify-center items-end pt-4 pb-2"
              >
                {/* Soft 3D Halo Behind Arch */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-10 top-6 bottom-6 rounded-t-[220px] bg-gradient-to-b from-[#6d6af0]/20 via-[#de0d40]/10 to-transparent blur-2xl pointer-events-none"
                  style={{ transform: 'translateZ(-20px)' }}
                />

                {/* Glowing 3D Arch Portal Frame */}
                <div
                  className="relative w-[300px] sm:w-[360px] lg:w-[390px] h-[410px] sm:h-[480px] lg:h-[510px] rounded-t-[200px] rounded-b-[28px] p-[1.5px] shadow-[0_35px_90px_rgba(80,78,216,0.28)]"
                  style={{
                    background: 'linear-gradient(180deg, rgba(168,85,247,0.45) 0%, rgba(80,78,216,0.22) 55%, rgba(11,16,38,0.0) 100%)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Inner Arch Container */}
                  <div className="relative w-full h-full rounded-t-[198px] rounded-b-[26px] overflow-hidden bg-gradient-to-b from-[#1e1a4a] via-[#13173f] to-[#0b1026]">
                    {/* Founder Portrait — zoomed cleanly onto subject, cropping distracting ceiling sign */}
                    <img
                      src="/contact_photo.jpg"
                      alt="The Hidden Fox Co. Founder — Content Creator & Founder"
                      className="w-full h-full object-cover object-[52%_68%] scale-[1.24]"
                    />

                    {/* Studio-like edge vignette & bottom melt into #0b1026 */}
                    <div
                      className="absolute inset-0 pointer-events-none z-10"
                      style={{
                        background:
                          'linear-gradient(to bottom, rgba(11,16,38,0.78) 0%, transparent 24%), linear-gradient(to top, #0b1026 6%, rgba(11,16,38,0.55) 26%, transparent 52%), radial-gradient(ellipse 68% 68% at 50% 50%, transparent 48%, rgba(11,16,38,0.78) 88%, #0b1026 100%)',
                      }}
                    />

                    {/* Subtle purple/crimson rim sheen inside arch */}
                    <div
                      className="absolute inset-0 pointer-events-none z-10"
                      style={{
                        boxShadow: 'inset 0 12px 40px rgba(139, 92, 246, 0.16)',
                      }}
                    />
                  </div>
                </div>

                {/* Floating 3D Stat Card 1 (Mid-Left, outside arch just like reference) */}
                <DepthLayer
                  depth={48}
                  className="absolute top-[115px] sm:top-[130px] -left-2 sm:-left-10 z-30"
                >
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-[#141a38]/80 backdrop-blur-xl border border-white/[0.12] border-r-2 border-r-[#a855f7] shadow-[0_20px_45px_rgba(0,0,0,0.45)]"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6d6af0] to-[#a855f7] flex items-center justify-center text-white shadow-md">
                      <FiUsers size={18} />
                    </div>
                    <div>
                      <p className="text-[15px] font-bold text-white leading-tight">30,000+</p>
                      <p className="text-[12px] text-emerald-400 font-medium">Verified Creators</p>
                    </div>
                  </motion.div>
                </DepthLayer>

                {/* Floating 3D Stat Card 2 (Top-Right, outside arch edge like reference) */}
                <DepthLayer
                  depth={56}
                  className="absolute top-[52px] sm:top-[64px] -right-2 sm:-right-8 z-30"
                >
                  <motion.div
                    animate={{ y: [0, 7, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                    className="flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-[#141a38]/80 backdrop-blur-xl border border-white/[0.12] border-l-2 border-l-emerald-400 shadow-[0_20px_45px_rgba(0,0,0,0.45)]"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                      <FiTrendingUp size={18} />
                    </div>
                    <div>
                      <p className="text-[15px] font-bold text-white leading-tight">500+ Brands</p>
                      <p className="text-[12px] text-[#ffc201] font-medium">▲ ₹25Cr+ Executed</p>
                    </div>
                  </motion.div>
                </DepthLayer>

                {/* Floating 3D Vertical Social Dock (Bottom-Left, outside arch like reference) */}
                <DepthLayer
                  depth={40}
                  className="absolute bottom-14 left-0 sm:-left-4 z-30"
                >
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                    className="flex flex-col gap-3 p-3 rounded-2xl bg-[#141a38]/80 backdrop-blur-xl border border-white/[0.12] border-r-2 border-r-[#de0d40] shadow-[0_20px_45px_rgba(0,0,0,0.45)]"
                  >
                    <a
                      href="#campaigns"
                      aria-label="Instagram Campaigns"
                      className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#e1306c]/25 flex items-center justify-center text-gray-200 hover:text-white transition-colors"
                    >
                      <FaInstagram size={16} />
                    </a>
                    <a
                      href="#campaigns"
                      aria-label="YouTube Campaigns"
                      className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#ff0000]/25 flex items-center justify-center text-gray-200 hover:text-white transition-colors"
                    >
                      <FaYoutube size={16} />
                    </a>
                    <a
                      href="#services"
                      aria-label="LinkedIn Campaigns"
                      className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#0077b5]/25 flex items-center justify-center text-gray-200 hover:text-white transition-colors"
                    >
                      <FaLinkedinIn size={15} />
                    </a>
                  </motion.div>
                </DepthLayer>
              </Tilt3DCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderSpotlight;
