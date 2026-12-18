import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaYoutube, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import Tilt3DCard, { DepthLayer } from '../components/Tilt3DCard';
import SmartVideo from '../components/SmartVideo';

const igPhones = [
  { src: '/WhatsApp Video 2026-06-10 at 10.39.13 (1).mp4', label: null, title: 'Instagram Creator Campaign 1' },
  { src: '/WhatsApp Video 2026-06-10 at 10.39.14 (1).mp4', label: 'Dandruff Routine', title: 'Dandruff Routine Reel' },
  { src: '/WhatsApp Video 2026-06-10 at 10.39.14 (2).mp4', label: 'ASMR night time routine', title: 'ASMR night time routine Reel' },
];

const liPhones = [
  { src: '/WhatsApp Video 2026-06-10 at 10.39.16.mp4', title: 'LinkedIn Creator Campaign 1' },
  { src: '/WhatsApp Video 2026-06-10 at 10.39.16 (1).mp4', title: 'LinkedIn Creator Campaign 2' },
  { src: '/WhatsApp Video 2026-06-10 at 10.39.16 (2).mp4', title: 'LinkedIn Creator Campaign 3' },
];

const PhoneFan3D = ({ phones }) => {
  const [activeIdx, setActiveIdx] = useState(1);

  return (
    <div className="relative w-full max-w-[440px] h-full flex justify-center items-center perspective-1400">
      {phones.map((phone, idx) => {
        const offset = idx - activeIdx;
        const isCenter = offset === 0;
        const wrappedOffset = offset > 1 ? -1 : offset < -1 ? 1 : offset;
        const rotateY = wrappedOffset * -24;
        const translateX = wrappedOffset * 112;
        const translateZ = isCenter ? 65 : -30;
        const scale = isCenter ? 1 : 0.88;

        return (
          <motion.button
            key={phone.src}
            type="button"
            onClick={() => setActiveIdx(idx)}
            onMouseEnter={() => setActiveIdx(idx)}
            aria-label={`Focus ${phone.title}`}
            animate={{
              x: translateX,
              z: translateZ,
              rotateY,
              scale,
            }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            style={{
              transformStyle: 'preserve-3d',
              zIndex: isCenter ? 30 : 15 - Math.abs(wrappedOffset),
            }}
            className="absolute w-[148px] sm:w-[185px] lg:w-[205px] aspect-[9/19] bg-white rounded-[30px] p-[6px] shadow-[0_28px_60px_rgba(0,0,0,0.48)] border-2 border-white/40 overflow-hidden cursor-pointer focus:outline-none"
          >
            <div className="w-full h-full rounded-[24px] overflow-hidden bg-black relative">
              <SmartVideo
                src={phone.src}
                title={phone.title}
                className="w-full h-full object-cover"
              />
              {phone.label && (
                <div className="absolute bottom-3 left-3 right-3 text-[7px] sm:text-[9px] text-white/85 font-medium pointer-events-none drop-shadow-sm bg-black/25 px-1.5 py-0.5 rounded text-left">
                  {phone.label}
                </div>
              )}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};

const PlatformMarketing = () => {
  return (
    <section className="pt-20 pb-14 lg:pt-24 lg:pb-16 bg-[#f6faff] overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-6 space-y-28 lg:space-y-44 pb-4">

        {/* ─── YOUTUBE SECTION (Slide 1 — Static while Slide 2 overlaps) ─── */}
        <div
          className="sticky top-[84px] sm:top-[96px] z-10 relative bg-[#0d0220] rounded-[32px] p-8 sm:p-12 lg:p-16 min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex items-center text-white overflow-hidden shadow-2xl border border-white/10"
        >
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
            style={{ background: 'linear-gradient(90deg, transparent 8%, #ff2a5f 50%, transparent 92%)' }}
          />
          {/* Subtle glow background */}
          <div className="absolute right-0 top-0 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6">
              {/* Header Badge */}
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-transparent border-2 border-white/25 rounded-full">
                <FaYoutube className="text-[#ff0000] w-6 h-6 flex-shrink-0" />
                <h2 className="font-display text-[16px] sm:text-[20px] font-bold tracking-tight text-white">
                  YouTube Influencer Marketing
                </h2>
              </div>

              {/* Subheading */}
              <p className="text-[15px] sm:text-[17px] text-gray-300 font-normal leading-relaxed">
                Influence your potential customers on YouTube through top Youtubers
              </p>

              {/* Hire Button */}
              <div>
                <a
                  href="#contact"
                  className="inline-block bg-white text-[#ff0000] font-display text-[15px] font-bold px-8 py-3.5 rounded-xl hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md"
                >
                  Hire Top Youtubers
                </a>
              </div>

              {/* Bullets grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-white/10">
                {[
                  'Unboxing Videos',
                  'Vlogs',
                  'Product Videos',
                  'Community Posts',
                  'Long & Short Format',
                  'Memes',
                ].map((bullet, idx) => (
                  <div key={idx} className="flex items-center gap-3.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white flex-shrink-0" />
                    <span className="text-[14px] sm:text-[15px] text-gray-300 font-medium">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Media Column — Large 3D YouTube Display */}
            <div className="lg:col-span-6 flex justify-center items-center relative">
              <div className="absolute -top-6 left-6 flex gap-1 font-mono text-[5px] text-white/30 tracking-widest uppercase">
                . . . . . . . . . . .
              </div>

              <div className="w-full max-w-[560px] h-[350px] sm:h-[410px] lg:h-[455px]">
                <Tilt3DCard
                  maxTilt={9}
                  perspective={1200}
                  sheenColor="rgba(255, 0, 0, 0.14)"
                  className="relative w-full h-full bg-white rounded-2xl p-3 shadow-[0_28px_60px_rgba(0,0,0,0.5)] border border-white/20"
                >
                  <DepthLayer depth={18} className="w-full h-full flex flex-col">
                    <div className="relative w-full flex-1 min-h-0 rounded-xl overflow-hidden bg-black">
                      <SmartVideo
                        src="/WhatsApp Video 2026-06-10 at 10.39.13.mp4"
                        title="YouTube Influencer Integration Reel"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Mockup UI at the bottom */}
                    <div className="flex justify-between items-center mt-2 px-1">
                      <div className="w-4 h-4 rounded-full bg-gray-300" />
                      <div className="flex gap-2.5 flex-1 mx-3">
                        <div className="h-2 w-14 bg-gray-300 rounded-full" />
                        <div className="h-2 w-8 bg-gray-200 rounded-full" />
                      </div>
                      <div className="flex gap-2">
                        <div className="w-8 h-2 bg-gray-300 rounded-full" />
                        <div className="w-6 h-2 bg-gray-200 rounded-full" />
                      </div>
                    </div>
                  </DepthLayer>
                </Tilt3DCard>
              </div>

              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/20 select-none text-[20px] font-light">
                ▽
              </div>
            </div>
          </div>
        </div>

        {/* ─── INSTAGRAM SECTION (Slide 2 — Overlaps Slide 1, static while Slide 3 overlaps) ─── */}
        <div
          className="sticky top-[96px] sm:top-[110px] z-20 relative bg-gradient-to-r from-[#833ab4] via-[#de0d40] to-[#fcb045] rounded-[32px] p-8 sm:p-12 lg:p-16 min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex items-center text-white overflow-hidden shadow-[0_-24px_60px_rgba(9,19,55,0.4),0_28px_65px_rgba(0,0,0,0.35)] border border-white/15"
        >
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
            style={{ background: 'linear-gradient(90deg, transparent 8%, #ffc201 50%, transparent 92%)' }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6">
              {/* Header Badge */}
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-transparent border-2 border-white/25 rounded-full">
                <FaInstagram className="text-white w-6 h-6 flex-shrink-0" />
                <h2 className="font-display text-[16px] sm:text-[20px] font-bold tracking-tight text-white">
                  Instagram Influencer Marketing
                </h2>
              </div>

              {/* Subheading */}
              <p className="text-[15px] sm:text-[17px] text-gray-200 font-normal leading-relaxed">
                Inspire your prospects on Instagram through top Instagrammers in India.
              </p>

              {/* Hire Button */}
              <div>
                <a
                  href="#contact"
                  className="inline-block bg-white text-[#833ab4] font-display text-[15px] font-bold px-8 py-3.5 rounded-xl hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md"
                >
                  Hire Top Instagramers
                </a>
              </div>

              {/* Bullets grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-white/10">
                {[
                  'Posts',
                  'UGC',
                  'Stories',
                  'Reviews',
                  'Reels',
                  'Memes',
                ].map((bullet, idx) => (
                  <div key={idx} className="flex items-center gap-3.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white flex-shrink-0" />
                    <span className="text-[14px] sm:text-[15px] text-white/95 font-medium">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Media Column - Interactive 3D Phone Fan */}
            <div className="lg:col-span-6 flex justify-center items-center h-[360px] sm:h-[430px] lg:h-[460px] relative">
              <PhoneFan3D phones={igPhones} />
            </div>
          </div>
        </div>

        {/* ─── LINKEDIN SECTION (Slide 3 — Overlaps Slide 2) ─── */}
        <div
          className="sticky top-[108px] sm:top-[124px] z-30 relative bg-[#0d5bbb] rounded-[32px] p-8 sm:p-12 lg:p-16 min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex items-center text-white overflow-hidden shadow-[0_-24px_60px_rgba(9,19,55,0.4),0_28px_65px_rgba(0,0,0,0.35)] border border-white/15"
        >
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
            style={{ background: 'linear-gradient(90deg, transparent 8%, #38bdf8 50%, transparent 92%)' }}
          />
          {/* Subtle glow background */}
          <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6">
              {/* Header Badge */}
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-transparent border-2 border-white/25 rounded-full">
                <FaLinkedinIn className="text-white w-5 h-5 flex-shrink-0" />
                <h2 className="font-display text-[16px] sm:text-[20px] font-bold tracking-tight text-white">
                  LinkedIn Influencer Marketing
                </h2>
              </div>

              {/* Subheading */}
              <p className="text-[15px] sm:text-[17px] text-gray-200 font-normal leading-relaxed">
                Influence leading professionals on Linkedin through our services
              </p>

              {/* Hire Button */}
              <div>
                <a
                  href="#contact"
                  className="inline-block bg-white text-[#0d5bbb] font-display text-[15px] font-bold px-8 py-3.5 rounded-xl hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md"
                >
                  Hire Linkedin Influencers
                </a>
              </div>

              {/* Bullets grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-white/10">
                {[
                  'Brand Awareness',
                  'Sign-Up Driven Launches',
                  'TVC Amplification',
                  'Targeted Talent Acquisition',
                  'Linkedin Page Growth',
                  'Visibility Boost',
                  'Hiring Campaigns',
                  'Credibility Boost',
                ].map((bullet, idx) => (
                  <div key={idx} className="flex items-center gap-3.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white flex-shrink-0" />
                    <span className="text-[14px] sm:text-[15px] text-gray-300 font-medium">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Media Column - Interactive 3D LinkedIn Phone Fan */}
            <div className="lg:col-span-6 flex justify-center items-center h-[360px] sm:h-[430px] lg:h-[460px] relative">
              <PhoneFan3D phones={liPhones} />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default PlatformMarketing;
