import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { GraceLogo } from './GraceLogo';

interface DropdownItem {
  to: string;
  label: string;
  desc?: string;
}

interface NavGroup {
  key: string;
  label: string;
  to?: string;
  items?: DropdownItem[];
}

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { pathname } = useLocation();
  const { t } = useLanguage();

  const navGroups: NavGroup[] = [
    { key: 'home', label: t.nav.home, to: '/' },
    {
      key: 'about',
      label: t.nav.about,
      to: '/about',
      items: [
        { to: '/about', label: 'Our Story & Vision', desc: 'Initiating tech from Arba Minch' },
        { to: '/about#vacancies', label: 'Vacancies & Careers', desc: 'Open roles in Arba Minch' },
        { to: '/about#leadership', label: 'Leadership & Values', desc: 'Team and principles' },
      ],
    },
    {
      key: 'services',
      label: t.nav.services,
      to: '/services',
      items: [
        { to: '/services', label: t.nav.services, desc: 'Software, AI, Cloud & Digital' },
        { to: '/solutions', label: t.nav.solutions, desc: 'Tailored by organization type' },
        { to: '/skill-center', label: t.nav.skillCenter, desc: 'Practical tech & career training' },
      ],
    },
    {
      key: 'portfolio',
      label: 'Explore',
      items: [
        { to: '/projects', label: t.nav.projects, desc: 'Featured systems & case studies' },
        { to: '/products', label: t.nav.products, desc: 'IT hardware & software products' },
      ],
    },
    { key: 'contact', label: t.nav.contact, to: '/contact' },
  ];

  const isGroupActive = (group: NavGroup) => {
    if (group.to === '/') return pathname === '/';
    if (group.to && pathname.startsWith(group.to)) return true;
    return group.items?.some((item) => pathname.startsWith(item.to.split('#')[0])) ?? false;
  };

  return (
    <header className="sticky top-0 z-40 h-20 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full gap-4">
          {/* Left: Brand Logo */}
          <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
            <GraceLogo variant="dark" showSubtext />
          </Link>

          {/* Center: Desktop Clean Line Navigation with Dropdowns (lg+) */}
          <nav
            aria-label="Main navigation"
            onMouseLeave={() => {
              setHoveredKey(null);
              setOpenDropdown(null);
            }}
            className="hidden lg:flex items-center gap-2 xl:gap-4"
          >
            {navGroups.map((group) => {
              const active = isGroupActive(group);
              const hovered = hoveredKey === group.key && !active;
              const isOpen = openDropdown === group.key;

              return (
                <div
                  key={group.key}
                  className="relative"
                  onMouseEnter={() => {
                    setHoveredKey(group.key);
                    setOpenDropdown(group.items ? group.key : null);
                  }}
                >
                  {group.to && !group.items ? (
                    <NavLink to={group.to} end={group.to === '/'} className="relative block">
                      <motion.div
                        whileHover={!active ? { scale: 1.03 } : undefined}
                        whileTap={!active ? { scale: 0.97 } : undefined}
                        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                        className={`relative z-10 flex items-center text-xs uppercase tracking-wider font-bold px-3 py-2 whitespace-nowrap transition-colors duration-200 ${
                          active ? 'text-[#0087CD]' : hovered ? 'text-[#1E3A5F]' : 'text-slate-600'
                        }`}
                      >
                        <span>{group.label}</span>
                        {active && (
                          <motion.span
                            layoutId="navActiveLine"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            className="absolute left-3 right-3 bottom-0 h-[2.5px] rounded-full bg-[#0087CD]"
                          />
                        )}
                        {hovered && (
                          <motion.span
                            layoutId="navHoverLine"
                            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                            className="absolute left-3 right-3 bottom-0 h-[2px] rounded-full bg-[#1E3A5F]/45"
                          />
                        )}
                      </motion.div>
                    </NavLink>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(isOpen ? null : group.key)}
                      className="relative block cursor-pointer"
                    >
                      <motion.div
                        whileHover={!active ? { scale: 1.03 } : undefined}
                        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                        className={`relative z-10 flex items-center gap-1 text-xs uppercase tracking-wider font-bold px-3 py-2 whitespace-nowrap transition-colors duration-200 ${
                          active ? 'text-[#0087CD]' : hovered ? 'text-[#1E3A5F]' : 'text-slate-600'
                        }`}
                      >
                        <span>{group.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                        {active && (
                          <motion.span
                            layoutId="navActiveLine"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            className="absolute left-3 right-3 bottom-0 h-[2.5px] rounded-full bg-[#0087CD]"
                          />
                        )}
                        {hovered && (
                          <motion.span
                            layoutId="navHoverLine"
                            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                            className="absolute left-3 right-3 bottom-0 h-[2px] rounded-full bg-[#1E3A5F]/45"
                          />
                        )}
                      </motion.div>
                    </button>
                  )}

                  {/* Dropdown Panel */}
                  <AnimatePresence>
                    {group.items && isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full pt-2 z-50"
                      >
                        <div className="w-64 rounded-2xl bg-white/98 backdrop-blur-md border border-slate-200/80 shadow-xl p-2 space-y-1">
                          {group.items.map((item) => {
                            const itemPath = item.to.split('#')[0];
                            const itemActive = pathname === itemPath;
                            return (
                              <Link
                                key={item.to}
                                to={item.to}
                                onClick={() => setOpenDropdown(null)}
                                className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                                  itemActive
                                    ? 'bg-[#F0F6FC] text-[#0087CD]'
                                    : 'text-[#0B192C] hover:bg-[#1E3A5F]/8 hover:text-[#0087CD]'
                                }`}
                              >
                                <p className="text-xs font-bold uppercase tracking-wider">
                                  {item.label}
                                </p>
                                {item.desc && (
                                  <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Tablet Compact Line Bar (md - lg) */}
          <nav
            aria-label="Tablet navigation"
            className="hidden md:flex lg:hidden items-center gap-2 overflow-x-auto max-w-md"
          >
            {navGroups.map((group) => {
              const active = isGroupActive(group);
              const target = group.to || group.items?.[0]?.to || '/';
              return (
                <NavLink
                  key={group.key}
                  to={target}
                  end={target === '/'}
                  className={`px-2.5 py-1.5 text-[11px] uppercase tracking-wider font-bold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#0087CD] border-b-2 border-[#0087CD]'
                      : 'text-slate-600 hover:text-[#1E3A5F]'
                  }`}
                >
                  {group.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Utility Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact?category=Software+Development"
                className="inline-block px-4 py-2 rounded-full border border-slate-200 text-xs font-bold uppercase tracking-wider text-[#0B192C] hover:border-[#0087CD] hover:text-[#0087CD] transition-colors"
              >
                {t.nav.getQuote}
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/skill-center#enroll"
                className="inline-block px-4 py-2 rounded-full bg-[#0087CD] hover:bg-[#006CA6] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-colors"
              >
                {t.nav.enrollNow}
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-xl text-[#0B192C] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-slate-100 bg-white/98 backdrop-blur-md px-4 py-4 space-y-2 shadow-xl max-h-[80vh] overflow-y-auto"
          >
            {navGroups.map((group) => (
              <div key={group.key} className="space-y-1">
                {group.to && !group.items ? (
                  <NavLink
                    to={group.to}
                    end={group.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block px-3.5 py-2.5 text-xs uppercase tracking-wider font-bold transition-colors ${
                        isActive
                          ? 'text-[#0087CD] border-l-2 border-[#0087CD]'
                          : 'text-slate-700 hover:text-[#1E3A5F]'
                      }`
                    }
                  >
                    {group.label}
                  </NavLink>
                ) : (
                  <div>
                    <p className="px-3.5 pt-2 pb-1 text-[11px] font-bold uppercase tracking-widest text-[#0087CD]">
                      {group.label}
                    </p>
                    <div className="pl-3 space-y-0.5 border-l border-slate-200 ml-3.5">
                      {group.items?.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-[#0087CD]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3 mt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
              <Link
                to="/contact?category=Software+Development"
                onClick={() => setMobileOpen(false)}
                className="text-center px-4 py-2.5 rounded-full border border-slate-200 text-xs font-bold uppercase tracking-wider text-[#0B192C]"
              >
                {t.nav.getQuote}
              </Link>
              <Link
                to="/skill-center#enroll"
                onClick={() => setMobileOpen(false)}
                className="text-center px-4 py-2.5 rounded-full bg-[#0087CD] text-white text-xs font-bold uppercase tracking-wider"
              >
                {t.nav.enrollNow}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
