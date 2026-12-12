import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { designerProfile } from '../data/portfolioData';
import './Footer.css';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Process', href: '#process' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <div className="footer-brand">
            <span className="footer-brand__mark">SE</span>
            <div>
              <strong>{designerProfile.name}</strong>
              <p>{designerProfile.title} · {designerProfile.location}</p>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {QUICK_LINKS.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={15} />
          </button>
        </div>

        <div className="site-footer__bottom">
          <p className="footer-copyright">
            &copy; {currentYear} {designerProfile.name}. All rights reserved.
          </p>

          <div className="footer-socials">
            {designerProfile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
              >
                <span>{social.label}</span>
                <ArrowUpRight size={14} />
              </a>
            ))}
            <a href={`mailto:${designerProfile.email}`}>
              <span>Email</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
