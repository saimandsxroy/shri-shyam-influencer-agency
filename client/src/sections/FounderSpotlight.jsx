import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaInstagram, FaLinkedinIn, FaCrown } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';

const leadershipTeam = [
  {
    name: 'Himanshu',
    role: 'Head of Brand Partnerships',
    image: '/team/himanshu-full.jpg',
    webpImage: '/team/himanshu-full.webp',
    width: 485,
    height: 500,
    featured: false,
    linkedinUrl: 'https://www.linkedin.com/in/himanshu-thfc-54b039417/',
    instagramUrl: '',
  },
  {
    name: 'Vivek Mehta',
    role: 'Founder',
    image: '/team/vivek-full.jpg',
    webpImage: '/team/vivek-full.webp',
    width: 456,
    height: 472,
    featured: true,
    linkedinUrl: 'https://www.linkedin.com/in/vivek-mehta-thfc',
    instagramUrl: '',
  },
  {
    name: 'Mrinmoy Ghosh',
    role: 'Co-Founder',
    image: '/team/mrinmoy-full.jpg',
    webpImage: '/team/mrinmoy-full.webp',
    width: 482,
    height: 504,
    featured: false,
    linkedinUrl: 'https://www.linkedin.com/in/mrinmoy-ghosh-894a7b340',
    instagramUrl: '',
  },
];

const FounderSpotlight = () => {
  const prefersReducedMotion = useReducedMotion();
  const [notice, setNotice] = useState('');

  const handleMissingInstagram = (leaderName) => {
    setNotice(`${leaderName}'s Instagram link will be live soon.`);
    setTimeout(() => setNotice(''), 2400);
  };

  return (
    <section
      id="founder"
      style={{
        background:
          'linear-gradient(180deg, #FFF5E8 0%, #FFE4C2 55%, #FFF3E2 100%)',
      }}
      className="relative py-20 lg:py-24 text-[#240A03] overflow-hidden border-t border-[#240A03]/10"
    >
      {/* Subtle Ambient Warm Flame Glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 15%, rgba(255, 106, 0, 0.14), transparent 65%), radial-gradient(ellipse 45% 40% at 15% 80%, rgba(255, 176, 32, 0.14), transparent 65%), radial-gradient(ellipse 45% 40% at 85% 75%, rgba(217, 43, 4, 0.10), transparent 65%)',
        }}
      />

      <div className="max-w-[1240px] w-full mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.95, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-14"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/85 border border-[#FF6A00]/25 font-label text-[10.5px] font-bold tracking-[0.2em] text-[#D92B04] shadow-sm mb-4">
            MEET THE MINDS
          </span>

          <h2 className="text-[36px] sm:text-[46px] lg:text-[52px] font-bold tracking-tight leading-[1.1] text-[#240A03] mb-3.5">
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06]">
              Leadership
            </span>
          </h2>

          <p className="text-[15px] sm:text-[16px] text-[#5A2C1B] leading-relaxed">
            The creative minds and strategic thinkers behind The Hidden Fox Co.
          </p>
        </motion.div>

        {/* 3 Real Interactive Leadership Cards Featuring Each Leader's Styled Pose Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-7 items-stretch">
          {leadershipTeam.map((leader, idx) => (
            <motion.article
              key={leader.name}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0.95, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.06, 0.12),
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative rounded-[28px] overflow-hidden bg-gradient-to-b from-white to-[#FFF7EC] border transition-all duration-300 flex flex-col justify-between p-5 sm:p-6 text-center ${
                leader.featured
                  ? 'border-[#FF6A00]/65 shadow-[0_24px_60px_rgba(255,106,0,0.18),0_10px_28px_rgba(36,10,3,0.08)] hover:border-[#D92B04] hover:-translate-y-1.5 lg:-mt-2 lg:mb-2'
                  : 'border-[#240A03]/10 shadow-[0_18px_45px_rgba(36,10,3,0.08)] hover:border-[#FF6A00]/55 hover:-translate-y-1.5 hover:shadow-[0_24px_55px_rgba(255,106,0,0.14)]'
              }`}
            >
              {/* Luminous Top Accent Bar */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-8 right-8 h-[2.5px] rounded-full pointer-events-none"
                style={{
                  background: leader.featured
                    ? 'linear-gradient(90deg, transparent 4%, #FFB020 35%, #FF6A00 65%, #D92B04 90%, transparent 96%)'
                    : 'linear-gradient(90deg, transparent 10%, #FF6A00 50%, transparent 90%)',
                }}
              />

              {/* Leader Creative Pose Photo Frame */}
              <div className="relative w-full h-[300px] sm:h-[325px] rounded-2xl overflow-hidden bg-[#FFF8EE] mb-4 flex items-center justify-center">
                <picture className="w-full h-full flex items-center justify-center">
                  <source srcSet={leader.webpImage} type="image/webp" />
                  <img
                    src={leader.image}
                    alt={`${leader.name} — ${leader.role} at The Hidden Fox Co.`}
                    width={leader.width}
                    height={leader.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain object-bottom mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.03] select-none"
                  />
                </picture>
                {/* Soft bottom feather blending seamlessly into card surface */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#FFFBF4] to-transparent pointer-events-none"
                />
              </div>

              {/* Leader Identity & Role Badge */}
              <div className="space-y-2 mb-5">
                {leader.featured ? (
                  <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#D92B04] text-white font-label text-[10px] font-bold tracking-[0.16em] shadow-[0_4px_14px_rgba(217,43,4,0.3)]">
                    <FaCrown size={11} />
                    <span>{leader.role}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FFF2DF] border border-[#FF6A00]/20 text-[#7A3E24] font-label text-[10px] font-bold tracking-[0.15em]">
                    {leader.role}
                  </span>
                )}

                <h3 className="text-[24px] sm:text-[26px] font-bold tracking-tight text-[#240A03] leading-tight">
                  {leader.name}
                </h3>
              </div>

              {/* Fast Interactive Instagram & LinkedIn Action Pills */}
              <div className="grid grid-cols-2 gap-2.5">
                {leader.instagramUrl ? (
                  <a
                    href={leader.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${leader.name} on Instagram`}
                    className="group/btn flex items-center justify-between px-3.5 py-2.5 rounded-full bg-white hover:bg-[#FFF8F2] border border-[#240A03]/12 hover:border-[#e1306c]/75 hover:shadow-[0_6px_16px_rgba(225,48,108,0.18)] text-[#240A03] text-[13px] font-semibold transition-all duration-150 ease-out active:scale-[0.98]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FaInstagram size={15} className="text-[#e1306c] flex-shrink-0" />
                      <span>Instagram</span>
                    </span>
                    <FiArrowUpRight
                      size={14}
                      className="text-[#8B4D32] group-hover/btn:text-[#e1306c] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all duration-150 flex-shrink-0"
                    />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleMissingInstagram(leader.name)}
                    aria-label={`${leader.name} Instagram`}
                    className="group/btn flex items-center justify-between px-3.5 py-2.5 rounded-full bg-white hover:bg-[#FFF8F2] border border-[#240A03]/12 hover:border-[#e1306c]/75 hover:shadow-[0_6px_16px_rgba(225,48,108,0.18)] text-[#240A03] text-[13px] font-semibold transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FaInstagram size={15} className="text-[#e1306c] flex-shrink-0" />
                      <span>Instagram</span>
                    </span>
                    <FiArrowUpRight
                      size={14}
                      className="text-[#8B4D32] group-hover/btn:text-[#e1306c] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all duration-150 flex-shrink-0"
                    />
                  </button>
                )}

                <a
                  href={leader.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${leader.name} (${leader.role}) on LinkedIn`}
                  className="group/btn flex items-center justify-between px-3.5 py-2.5 rounded-full bg-white hover:bg-[#F4F9FF] border border-[#240A03]/12 hover:border-[#0077b5]/80 hover:shadow-[0_6px_16px_rgba(0,119,181,0.20)] text-[#240A03] text-[13px] font-semibold transition-all duration-150 ease-out active:scale-[0.98]"
                >
                  <span className="inline-flex items-center gap-2">
                    <FaLinkedinIn size={14} className="text-[#0077b5] flex-shrink-0" />
                    <span>LinkedIn</span>
                  </span>
                  <FiArrowUpRight
                    size={14}
                    className="text-[#8B4D32] group-hover/btn:text-[#0077b5] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all duration-150 flex-shrink-0"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {notice && (
          <div
            role="status"
            className="mt-6 text-center text-[13px] font-medium text-[#7A3E24]"
          >
            {notice}
          </div>
        )}
      </div>
    </section>
  );
};

export default FounderSpotlight;
