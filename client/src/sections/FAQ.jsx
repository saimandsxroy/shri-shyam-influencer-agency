import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import faqs from '../data/faqs.json';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-[#FFF3E2] py-20 lg:py-28 text-[#240A03] relative overflow-hidden">
      <div className="max-w-[920px] mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0.95 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            className="font-label text-[12px] text-[#D92B04] tracking-[0.15em] mb-4 block font-bold"
          >
            FREQUENTLY ASKED QUESTIONS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0.95, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-[32px] sm:text-[42px] font-semibold tracking-tight leading-[1.15] text-[#240A03]"
          >
            Quick Answers About Influencer Campaigns
          </motion.h2>
        </div>

        <div className="space-y-4 perspective-1000">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-answer-${idx}`;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border bg-white transition-all duration-300 preserve-3d ${
                  isOpen
                    ? 'border-[#FF6A00]/45 shadow-[0_18px_40px_rgba(255,106,0,0.12)] -translate-y-0.5'
                    : 'border-[rgba(36,10,3,0.08)] shadow-[0_6px_20px_rgba(36,10,3,0.04)] hover:border-[rgba(36,10,3,0.2)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#240A03] leading-snug">
                    {item.q}
                  </h3>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-gradient-to-r from-[#FF6A00] to-[#D92B04] text-white rotate-180' : 'bg-[#FFF3E2] text-[#240A03]'
                    }`}
                  >
                    <FiChevronDown size={18} />
                  </span>
                </button>

                <motion.div
                  id={panelId}
                  initial={false}
                  animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden={!isOpen}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-[14px] sm:text-[15px] text-[#5A2C1B] leading-[1.7] border-t border-[rgba(36,10,3,0.06)] pt-4">
                    {item.a}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
