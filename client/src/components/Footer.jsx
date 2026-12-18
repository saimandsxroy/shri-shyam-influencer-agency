import { FiInstagram, FiYoutube, FiLinkedin, FiTwitter } from 'react-icons/fi';

const serviceLinks = ['Instagram Campaigns', 'YouTube Integrations', 'Reels & Shorts', 'Celebrity Deals', 'Campaign Analytics', 'Smart Matchmaking'];
const companyLinks = [
  { label: 'About', href: '#about' },
  { label: 'Influencers', href: '#influencers' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'ROI Calculator', href: '#roi-calculator' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: FiInstagram, href: '#campaigns', label: 'Instagram' },
  { icon: FiYoutube, href: '#campaigns', label: 'YouTube' },
  { icon: FiLinkedin, href: '#services', label: 'LinkedIn' },
  { icon: FiTwitter, href: '#contact', label: 'Twitter' },
];

const Footer = () => {
  return (
    <footer className="bg-[#091337] text-[#a1a5b1] border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14">

          {/* Col 1: Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <img src="/image%20copy.png" alt="The Hidden Fox Co. Logo" className="w-10 h-10 flex-shrink-0" />
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-display text-[22px] font-bold text-white leading-none">The Hidden Fox Co.</span>
                  <div className="relative flex-shrink-0">
                    <img 
                      src="/ceo.jpg" 
                      alt="CEO / Owner" 
                      className="w-7 h-7 rounded-full object-cover border-2 border-[#ffc201]" 
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#091337] rounded-full"></span>
                  </div>
                </div>
                <p className="font-label text-[9px] text-[#ffc201] tracking-[0.15em] mt-1.5">
                  Influencer Marketing Agency
                </p>
              </div>
            </div>
            <p className="font-body text-[13px] text-gray-400 leading-[1.7] mb-5">
              India&apos;s premier influencer marketing agency connecting brands with creators who move audiences.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-[rgba(255,255,255,0.12)] flex items-center justify-center text-gray-400 hover:border-[#de0d40] hover:text-[#de0d40] transition-all duration-300"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="font-label text-[11px] text-white tracking-[0.12em] mb-5">SERVICES</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a href="#services" className="font-body text-[13px] text-gray-400 hover:text-white transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h4 className="font-label text-[11px] text-white tracking-[0.12em] mb-5">COMPANY</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="font-body text-[13px] text-gray-400 hover:text-white transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Connect */}
          <div>
            <h4 className="font-label text-[11px] text-white tracking-[0.12em] mb-5">CONNECT</h4>
            <div className="space-y-3 mb-6">
              <p className="font-body text-[13px] text-gray-400">Patna, Bihar, India</p>
              <p className="font-body text-[13px] text-gray-400">
                <a href="mailto:partnerships@thehiddenfoxco.com" className="hover:text-white transition-colors duration-300">
                  partnerships@thehiddenfoxco.com
                </a>
              </p>
              <p className="font-body text-[13px] text-gray-400">
                <a href="tel:+919060293631" className="hover:text-white transition-colors duration-300">
                  +91 90602 93631
                </a>
              </p>
            </div>
            <a
              href="#contact"
              className="inline-block font-body text-[12px] font-semibold text-white bg-gradient-to-r from-[#de0d40] to-[#ff2a5f] px-5 py-2.5 rounded-md hover:shadow-lg transition-colors duration-300"
            >
              Book a Strategy Call
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[rgba(255,255,255,0.06)] pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-label text-[11px] text-gray-500">
            © 2026 The Hidden Fox Co. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#faq" className="font-label text-[11px] text-gray-500 hover:text-gray-300 transition-colors">FAQ</a>
            <a href="/llms.txt" className="font-label text-[11px] text-gray-500 hover:text-gray-300 transition-colors">AI Info (llms.txt)</a>
            <a href="/sitemap.xml" className="font-label text-[11px] text-gray-500 hover:text-gray-300 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
