import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSite } from '../context/SiteContext';
import { GraceLogo } from './GraceLogo';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { companyInfo } = useSite();
  const year = new Date().getFullYear();

  const socialLinks = [
    { label: 'LinkedIn', url: companyInfo.linkedin_url },
    { label: 'Facebook', url: companyInfo.facebook_url },
    { label: 'Telegram', url: companyInfo.telegram_url },
    { label: 'Instagram', url: companyInfo.instagram_url },
    { label: 'YouTube', url: companyInfo.youtube_url },
  ].filter((s) => Boolean(s.url));

  return (
    <footer className="bg-[#0B192C] text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-5">
            <GraceLogo variant="light" showSubtext />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="space-y-2.5 text-sm text-slate-400">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>{companyInfo.address || 'Arba Minch & Addis Ababa, Ethiopia'}</span>
              </div>
              {companyInfo.email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <a href={`mailto:${companyInfo.email}`} className="hover:text-[#38BDF8] transition-colors">
                    {companyInfo.email}
                  </a>
                </div>
              )}
              {companyInfo.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <a href={`tel:${companyInfo.phone}`} className="hover:text-[#38BDF8] transition-colors">
                    {companyInfo.phone}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-bold text-[#38BDF8] uppercase tracking-widest mb-4">
              {t.footer.company}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/about" className="hover:text-[#38BDF8] transition-colors">
                  About Grace
                </Link>
              </li>
              <li>
                <Link to="/about#vacancies" className="hover:text-[#38BDF8] transition-colors">
                  Vacancies &amp; Careers
                </Link>
              </li>
              <li>
                <Link to="/about#leadership" className="hover:text-[#38BDF8] transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#38BDF8] transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#38BDF8] transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#38BDF8] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-bold text-[#38BDF8] uppercase tracking-widest mb-4">
              {t.footer.services}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/services#software-development" className="hover:text-[#38BDF8] transition-colors">
                  Software Development
                </Link>
              </li>
              <li>
                <Link to="/services#ai-data-intelligence" className="hover:text-[#38BDF8] transition-colors">
                  AI &amp; Data Intelligence
                </Link>
              </li>
              <li>
                <Link to="/services#it-infrastructure-solutions" className="hover:text-[#38BDF8] transition-colors">
                  IT Solutions
                </Link>
              </li>
              <li>
                <Link to="/services#creative-digital-marketing" className="hover:text-[#38BDF8] transition-colors">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link to="/services#delivery-logistics" className="hover:text-[#38BDF8] transition-colors">
                  Logistics
                </Link>
              </li>
            </ul>
          </div>

          {/* Training */}
          <div>
            <h3 className="text-xs font-bold text-[#38BDF8] uppercase tracking-widest mb-4">
              {t.footer.training}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/skill-center" className="hover:text-[#38BDF8] transition-colors">
                  Programming
                </Link>
              </li>
              <li>
                <Link to="/skill-center" className="hover:text-[#38BDF8] transition-colors">
                  Data Mining &amp; AI
                </Link>
              </li>
              <li>
                <Link to="/skill-center" className="hover:text-[#38BDF8] transition-colors">
                  Video Editing
                </Link>
              </li>
              <li>
                <Link to="/skill-center" className="hover:text-[#38BDF8] transition-colors">
                  English Language
                </Link>
              </li>
              <li>
                <Link to="/skill-center" className="hover:text-[#38BDF8] transition-colors">
                  Professional Training
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Sub-bar */}
      <div className="bg-slate-950/40 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {year} {t.footer.rights}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-[#38BDF8] transition-colors">
              {t.footer.privacy}
            </Link>
            <Link to="/terms" className="hover:text-[#38BDF8] transition-colors">
              {t.footer.terms}
            </Link>
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#38BDF8] transition-colors"
              >
                {s.label}
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
            <Link to="/admin" className="text-slate-500 hover:text-[#38BDF8] transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
