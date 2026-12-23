import { FiInstagram, FiYoutube, FiLinkedin, FiTwitter } from 'react-icons/fi';

const serviceLinks = [
  'Product Advertising',
  'Influencer Hiring',
  'Movie & Short Film Ads',
  'OTT Brand Integration',
  'Brand Collaborations',
  'Business Partnerships',
];
const companyLinks = [
  { label: 'About', href: '#about' },
  { label: 'Movie & OTT', href: '#movie-ott' },
  { label: 'Influencers', href: '#influencers' },
  { label: 'ROI Calculator', href: '#roi-calculator' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  {
    icon: FiInstagram,
    href: 'https://www.instagram.com/thehiddenfox.co/',
    label: 'The Hidden Fox Co. Instagram',
    external: true,
  },
  { icon: FiYoutube, href: '#campaigns', label: 'YouTube' },
  {
    icon: FiLinkedin,
    href: 'https://www.linkedin.com/company/thehiddenfoxco/',
    label: 'The Hidden Fox Co. LinkedIn',
    external: true,
  },
  { icon: FiTwitter, href: '#contact', label: 'Twitter' },
];

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#FFE6C6] to-[#FAD8AD] text-[#5A2C1B] border-t border-[#240A03]/10">
      <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14">

          {/* Col 1: Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-white p-1 shadow-sm border border-[#240A03]/10 flex-shrink-0">
                <picture>
                  <source srcSet="/fox-logo.webp" type="image/webp" />
                  <img
                    src="/fox-logo.png"
                    alt="The Hidden Fox Co. Logo"
                    width="32"
                    height="32"
                    loading="lazy"
                    decoding="async"
                    className="w-8 h-8 object-contain"
                  />
                </picture>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-display text-[22px] font-bold text-[#240A03] leading-none">The Hidden Fox Co.</span>
                  <div className="relative flex-shrink-0">
                    <img
                      src="/ceo.jpg"
                      alt="Vivek Mehta, Founder of The Hidden Fox Co."
                      width="28"
                      height="28"
                      loading="lazy"
                      decoding="async"
                      className="w-7 h-7 rounded-full object-cover border-2 border-[#FF6A00]"
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#FFE6C6] rounded-full"></span>
                  </div>
                </div>
                <p className="font-label text-[9px] text-[#D92B04] font-bold tracking-[0.15em] mt-1.5">
                  Influencer Marketing Agency
                </p>
              </div>
            </div>
            <p className="font-body text-[13px] text-[#5A2C1B] leading-[1.7] mb-5">
              Patna, Bihar headquartered influencer marketing &amp; brand collaboration agency serving India across Instagram, YouTube, LinkedIn, meme &amp; OTT campaigns.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={s.external ? '_blank' : undefined}
                  rel={s.external ? 'noopener noreferrer' : undefined}
                  className="w-9 h-9 rounded-full bg-white/60 border border-[#240A03]/15 flex items-center justify-center text-[#5A2C1B] hover:border-[#FF6A00] hover:text-[#D92B04] hover:bg-white transition-all duration-300"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h2 className="font-label text-[11px] font-bold text-[#240A03] tracking-[0.12em] mb-5">SERVICES</h2>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a href="#services" className="font-body text-[13px] text-[#5A2C1B] hover:text-[#D92B04] transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h2 className="font-label text-[11px] font-bold text-[#240A03] tracking-[0.12em] mb-5">COMPANY</h2>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="font-body text-[13px] text-[#5A2C1B] hover:text-[#D92B04] transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Connect */}
          <div>
            <h2 className="font-label text-[11px] font-bold text-[#240A03] tracking-[0.12em] mb-5">CONNECT</h2>
            <div className="space-y-3 mb-6">
              <p className="font-body text-[13px] text-[#5A2C1B]">Patna, Bihar, India</p>
              <p className="font-body text-[13px] text-[#5A2C1B]">
                <a href="mailto:partnerships@thehiddenfoxco.com" className="hover:text-[#D92B04] transition-colors duration-300">
                  partnerships@thehiddenfoxco.com
                </a>
              </p>
              <p className="font-body text-[13px] text-[#5A2C1B]">
                <a href="tel:+919060293631" className="hover:text-[#D92B04] transition-colors duration-300">
                  +91 90602 93631
                </a>
              </p>
            </div>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSc9317o3ZpQz6hJL_X4JqXTrUVo4i2CVmXO3HLh066cxiu-QA/viewform?usp=send_form"
              className="inline-block font-body text-[12px] font-semibold text-white bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] px-5 py-2.5 rounded-md hover:shadow-[0_8px_22px_rgba(217,43,4,0.35)] transition-all duration-300"
            >
              Book a Strategy Call
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#240A03]/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-label text-[11px] text-[#7A3E24]">
            © 2026 The Hidden Fox Co. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#faq" className="font-label text-[11px] text-[#7A3E24] hover:text-[#240A03] transition-colors">FAQ</a>
            <a href="/llms.txt" className="font-label text-[11px] text-[#7A3E24] hover:text-[#240A03] transition-colors">AI Info (llms.txt)</a>
            <a href="/sitemap.xml" className="font-label text-[11px] text-[#7A3E24] hover:text-[#240A03] transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
