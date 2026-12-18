import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

const faqs = [
  {
    q: 'What influencer marketing services does The Hidden Fox Co. offer?',
    a: 'The Hidden Fox Co. executes Instagram Campaigns & Reels (3.8x avg engagement lift), YouTube Creator Integrations (100M+ campaign reach), LinkedIn Thought Leadership for B2B & fintech SaaS, Meme Marketing & Amplification (3x average virality rate), Celebrity Endorsements (200+ deals closed), and AI Dashboard & Matchmaking with 100% transparent logs.',
  },
  {
    q: 'What campaign budgets and creator tiers are available?',
    a: 'Campaigns scale across budgets from ₹50K to ₹50L+ using Micro (10K–100K), Mid-Tier (100K–500K), and Mega (500K+) creators across niches including Beauty & Fashion, Tech & Gadgets, Finance & Fintech, Gaming & Esports, and Food & Travel.',
  },
  {
    q: 'How does The Hidden Fox Co. vet creators and track campaign ROI?',
    a: 'Backed by 8+ years of campaign experience, every creator profile is audited for zero fake followers and matched using audience demographics, age, location, and interests. Brand partners get a real-time tracking dashboard reporting total views, CTR, sales conversions, budget executed, and ROAS.',
  },
  {
    q: 'Which brands has The Hidden Fox Co. scaled?',
    a: 'We have scaled 500+ brands with ₹25Cr+ in campaign budget executed across 30,000+ verified creators—including boAt Lifestyle (12M+ reach, 340% sales lift), Nykaa (28M+ reach, ₹4.2Cr revenue), Mamaearth (45M+ reach, 18,000+ new customers), Flipkart, OnePlus, Groww, Paytm, Kurkure, and Google Gemini.',
  },
  {
    q: 'Where is The Hidden Fox Co. located and how can brands or creators connect?',
    a: 'The Hidden Fox Co. is headquartered in Patna, Bihar, India and collaborates with brands across India and creators worldwide. Connect via +91 90602 93631, partnerships@thehiddenfoxco.com, WhatsApp, or the dedicated Brand Campaign, Creator Collaboration, and Work With Us forms in the Contact section.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-[#f6faff] py-20 lg:py-28 text-[#091337] relative overflow-hidden">
      <div className="max-w-[920px] mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-label text-[12px] text-[#504ed8] tracking-[0.15em] mb-4 block font-bold"
          >
            FREQUENTLY ASKED QUESTIONS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-[32px] sm:text-[42px] font-semibold tracking-tight leading-[1.15] text-[#091337]"
          >
            Quick Answers About Influencer Campaigns
          </motion.h2>
        </div>

        <div className="space-y-4 perspective-1000">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border bg-white transition-all duration-300 preserve-3d ${
                  isOpen
                    ? 'border-[#504ed8]/30 shadow-[0_18px_40px_rgba(80,78,216,0.10)] -translate-y-0.5'
                    : 'border-[rgba(9,19,55,0.08)] shadow-[0_6px_20px_rgba(9,19,55,0.03)] hover:border-[rgba(9,19,55,0.18)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#091337] leading-snug">
                    {item.q}
                  </h3>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-[#504ed8] text-white rotate-180' : 'bg-[#f6faff] text-[#091337]'
                    }`}
                  >
                    <FiChevronDown size={18} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-[14px] sm:text-[15px] text-gray-600 leading-[1.7] border-t border-[rgba(9,19,55,0.06)] pt-4">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
